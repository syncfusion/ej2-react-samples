/**
 * Sample for Stock Chart data grouping with interval and range selection
 */
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
    StockChartComponent, StockChartSeriesCollectionDirective, StockChartSeriesDirective, Inject,
    DateTime, CandleSeries, Tooltip, Crosshair, Zoom, DataGrouping, IStockChartEventArgs
} from '@syncfusion/ej2-react-charts';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { loadStockChartTheme } from './theme-color';
import { SampleBase } from '../common/sample-base';

const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }
    .property-section {
        display: flex;
        justify-content: flex-end;
    }
    .dg-chart-wrap { display: flex; flex-direction: column; }
    #dg-container { min-height: 420px; }
    .dg-info {
        margin: 8px 0 0; padding: 10px 16px; border-left: 4px solid #4f46e5; border-radius: 6px;
        background: rgba(79, 70, 229, 0.08); font-size: 14px; line-height: 1.9;
    }
    .dg-chip {
        display: inline-block; padding: 1px 10px; margin-right: 4px; border-radius: 10px; background: #4f46e5;
        color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;
    }
    .dg-sidebar {
        width: 100%; max-width: 220px; display: flex; flex-direction: column; gap: 16px; padding: 16px;
        border: 1px solid rgba(128, 128, 128, 0.3); border-radius: 10px;
        background: linear-gradient(180deg, rgba(79, 70, 229, 0.08), rgba(79, 70, 229, 0.02));
    }
    .dg-heading { display: flex; flex-direction: column; gap: 2px; padding-bottom: 10px; border-bottom: 1px solid rgba(128, 128, 128, 0.2); }
    .dg-heading strong { font-size: 15px; }
    .dg-heading span { font-size: 12px; opacity: 0.7; }
    .dg-field { display: flex; flex-direction: column; gap: 6px; }
    .dg-field label { font-size: 12px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; opacity: 0.75; margin: 0; }`;

type IntervalType = 'Hours' | 'Days' | 'Weeks' | 'Months';

interface IntervalOption { text: string; label: string; type: IntervalType; multiple: number; }
interface RangeOption { text: string; label: string; days: number; }
interface HourlyBar { x: Date; open: number; high: number; low: number; close: number; }

const HOUR_MS: number = 3600000;
const DAY_MS: number = 24 * HOUR_MS;
const TOTAL_POINTS: number = 26280; // 3 years x 365 days x 24 hours

const intervals: IntervalOption[] = [
    { text: '1H', label: '1 Hour', type: 'Hours', multiple: 1 },
    { text: '4H', label: '4 Hours', type: 'Hours', multiple: 4 },
    { text: '12H', label: '12 Hours', type: 'Hours', multiple: 12 },
    { text: '1D', label: '1 Day', type: 'Days', multiple: 1 },
    { text: '1W', label: '1 Week', type: 'Weeks', multiple: 1 },
    { text: '1M', label: '1 Month', type: 'Months', multiple: 1 }
];

// 'days' is the length of the window that ends at the last data point. 0 means the whole data set.
const ranges: RangeOption[] = [
    { text: '5D', label: '5 Days', days: 5 },
    { text: '1M', label: '1 Month', days: 30 },
    { text: '3M', label: '3 Months', days: 91 },
    { text: '6M', label: '6 Months', days: 182 },
    { text: '1Y', label: '1 Year', days: 365 },
    { text: 'All', label: 'All', days: 0 }
];

function round(value: number): number {
    return Math.round(value * 100) / 100;
}

/**
 * Generates deterministic hourly OHLC data (no random values between page loads).
 * The first bar is 2022-01-02 00:00 and the last bar is 2024-12-31 23:00 .
 */
function generateHourlyData(): HourlyBar[] {
    const data: HourlyBar[] = [];
    const start: number = new Date(2022, 0, 2).getTime();
    let seed: number = 20220102;
    const random: () => number = (): number => {
        seed = (seed + 0x6D2B79F5) | 0;
        let t: number = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // Smooth market cycles plus a mean-reverting random walk keep the price in a realistic band.
    const target: (i: number) => number = (i: number): number =>
        150 + 35 * Math.sin(i / 3600) + 15 * Math.sin(i / 640) + i * 0.0009;
    let deviation: number = 0;
    let price: number = target(0);
    for (let i: number = 0; i < TOTAL_POINTS; i++) {
        const open: number = price;
        deviation = deviation * 0.985 + (random() - 0.5) * 2.4;
        const close: number = Math.max(5, target(i + 1) + deviation);
        const high: number = Math.max(open, close) * (1 + random() * 0.004);
        const low: number = Math.min(open, close) * (1 - random() * 0.004);
        data.push({ x: new Date(start + i * HOUR_MS), open: round(open), high: round(high), low: round(low), close: round(close) });
        price = close;
    }
    return data;
}

/** Start of the data-grouping bucket (browser local time, weeks start on Sunday) the date belongs to. */
function bucketStart(date: Date, interval: IntervalOption): number {
    const y: number = date.getFullYear();
    const m: number = date.getMonth();
    const d: number = date.getDate();
    switch (interval.type) {
        case 'Hours':
            return new Date(y, m, d, Math.floor(date.getHours() / interval.multiple) * interval.multiple).getTime();
        case 'Days':
            return new Date(y, m, d).getTime();
        case 'Weeks':
            return new Date(y, m, d - date.getDay()).getTime();
        default:
            return new Date(y, m, 1).getTime();
    }
}

function countBars(data: HourlyBar[], interval: IntervalOption): number {
    let count: number = 0;
    let last: number = NaN;
    for (const bar of data) {
        const key: number = bucketStart(bar.x, interval);
        if (key !== last) {
            count++;
            last = key;
        }
    }
    return count;
}

function formatDate(date: Date): string {
    const pad: (n: number) => string = (n: number): string => (n < 10 ? '0' : '') + n;
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

const hourlyData: HourlyBar[] = generateHourlyData();
const dataStart: Date = hourlyData[0].x;
// Exclusive end of the data (the instant after the last hourly bar).
const dataEnd: Date = new Date(hourlyData[hourlyData.length - 1].x.getTime() + HOUR_MS);
const totalBarsCache: { [key: string]: number } = {};

/** Returns the [from, to) window of the range, `to` being exclusive. */
function getWindow(range: RangeOption): { from: Date, to: Date } {
    if (range.days === 0) {
        return { from: dataStart, to: dataEnd };
    }
    return { from: new Date(dataEnd.getTime() - range.days * DAY_MS), to: dataEnd };
}

function visibleData(range: RangeOption): HourlyBar[] {
    const win: { from: Date, to: Date } = getWindow(range);
    const from: number = win.from.getTime();
    const to: number = win.to.getTime();
    return hourlyData.filter((bar: HourlyBar) => bar.x.getTime() >= from && bar.x.getTime() < to);
}

function groupingSettings(interval: IntervalOption): object {
    return {
        enabled: true,
        // Always group, using exactly the selected interval instead of a size picked from the plot width.
        forced: true,
        // A tiny pixel width keeps the plot-width capacity larger than any bar count, so the single unit below is always used.
        groupPixelWidth: 0.001,
        approximation: 'Ohlc',
        units: [{ intervalType: interval.type, intervals: [interval.multiple] }]
    };
}

const intervalSource: { [key: string]: Object; }[] = intervals.map((i: IntervalOption) => ({ text: i.text, label: i.label }));
const rangeSource: { [key: string]: Object; }[] = ranges.map((r: RangeOption) => ({ text: r.text, label: r.label }));
const initialData: HourlyBar[] = visibleData(ranges[1]);
const initialGrouping: object = groupingSettings(intervals[3]);
const dropDownFields: object = { text: 'label', value: 'text' };

interface DataGroupingState { interval: IntervalOption; range: RangeOption; }

export class DataGroupingSample extends SampleBase<{}, DataGroupingState> {
    private chartRef: StockChartComponent;

    public state: DataGroupingState = { interval: intervals[3], range: ranges[1] };

    private apply(interval: IntervalOption, range: RangeOption): void {
        this.chartRef.series[0].dataSource = visibleData(range);
        this.chartRef.series[0].dataGrouping = groupingSettings(interval) as any;
        this.chartRef.refresh();
    }

    private load = (args: IStockChartEventArgs): void => {
        loadStockChartTheme(args);
    };

    render() {
        const { interval, range } = this.state;
        if (totalBarsCache[interval.text] === undefined) {
            totalBarsCache[interval.text] = countBars(hourlyData, interval);
        }
        const win: { from: Date, to: Date } = getWindow(range);
        const viewBars: number = countBars(visibleData(range), interval);
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div>
                    <div className='control-section col-md-9'>
                        <div className='dg-chart-wrap'>
                            <StockChartComponent
                                id='dg-container'
                                ref={(chart: StockChartComponent) => { this.chartRef = chart; }}
                                title='NOVA/USD Price History'
                                border={{ width: 0 }}
                                chartArea={{ border: { width: 0 } }}
                                primaryXAxis={{ valueType: 'DateTime', majorGridLines: { width: 0 }, crosshairTooltip: { enable: true }, edgeLabelPlacement: 'Shift' }}
                                primaryYAxis={{
                                    title: 'Price (USD)', labelFormat: '${value}', opposedPosition: false, labelPosition: 'Outside', tickPosition: 'Outside',
                                    lineStyle: { width: 0 }, majorTickLines: { height: 0 }, crosshairTooltip: { enable: true }
                                }}
                                enablePeriodSelector={false}
                                enableSelector={false}
                                tooltip={{ enable: true }}
                                crosshair={{ enable: true, lineType: 'Both' }}
                                zoomSettings={{ enableSelectionZooming: true, enableMouseWheelZooming: true, enablePinchZooming: true, enablePan: true, mode: 'X' }}
                                load={this.load}>
                                <Inject services={[DateTime, CandleSeries, Tooltip, Crosshair, Zoom, DataGrouping]} />
                                <StockChartSeriesCollectionDirective>
                                    <StockChartSeriesDirective
                                        dataSource={initialData} enableSolidCandles={true} xName='x' open='open' high='high' low='low' close='close' yName='close'
                                        type='Candle' dataGrouping={initialGrouping as any} />
                                </StockChartSeriesCollectionDirective>
                            </StockChartComponent>
                            <div className='dg-info' aria-live='polite'>
                                <span className='dg-chip'>{'Interval ' + interval.text.toLowerCase()}</span>
                                <span>
                                    {totalBarsCache[interval.text].toLocaleString('en-US') + ' bars aggregated from ' +
                                        hourlyData.length.toLocaleString('en-US') + ' hourly points'}
                                </span>
                                <span aria-hidden='true'>{'  '}</span>
                                <span className='dg-chip'>{'Range ' + range.text}</span>
                                <span>
                                    {formatDate(win.from) + ' to ' + formatDate(win.to) + ', ' + viewBars.toLocaleString('en-US') + ' bars in view'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-3 property-section'>
                        <div className='dg-sidebar'>
                            <div className='dg-heading'>
                                <strong>NOVA/USD market data</strong>
                                <span>26,280 hourly candles, grouped on the fly</span>
                            </div>
                            <div className='dg-field'>
                                <label htmlFor='dg-range'>Range</label>
                                <DropDownListComponent
                                    id='dg-range' dataSource={rangeSource} fields={dropDownFields} value={range.text}
                                    width='100%' popupHeight='260px'
                                    change={(args: ChangeEventArgs) => {
                                        const newRange: RangeOption = ranges.filter((r: RangeOption) => r.text === args.value)[0];
                                        this.setState({ range: newRange });
                                        this.apply(interval, newRange);
                                    }} />
                            </div>
                            <div className='dg-field'>
                                <label htmlFor='dg-interval'>Interval</label>
                                <DropDownListComponent
                                    id='dg-interval' dataSource={intervalSource} fields={dropDownFields} value={interval.text}
                                    width='100%' popupHeight='260px'
                                    change={(args: ChangeEventArgs) => {
                                        const newInterval: IntervalOption = intervals.filter((i: IntervalOption) => i.text === args.value)[0];
                                        this.setState({ interval: newInterval });
                                        this.apply(newInterval, range);
                                    }} />
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample groups 26,280 hourly OHLC points (three years) into candles. Choose an interval and a range
                        independently; the chart always shows the selected range with the selected candle interval.
                    </p>
                </div>
                <div id="description">
                    <p>
                        The stock chart uses the series <code>dataGrouping</code> settings to aggregate the raw hourly data into 1H, 4H, 12H, 1D, 1W or 1M
                        candles. Each group takes the first open, highest high, lowest low and last close of its hourly points. The
                        <code>units</code> option restricts grouping to the selected interval, and <code>forced</code> applies it even
                        when the points would fit in the plot area.
                    </p>
                    <p>
                        The <b>Range</b> drop-down limits the data to 5D, 1M, 3M, 6M, 1Y or All.
                        The period selector is disabled with <code>enablePeriodSelector</code>, so the drop-downs are the only range controls.
                        Tooltip, crosshair and zooming (selection, mouse wheel, pinch and pan) are enabled.
                    </p>
                    <br />
                    <p style={{ fontWeight: 500 }}><b>Injecting Module</b></p>
                    <p>
                        Inject <code>DateTime</code>, <code>CandleSeries</code>, <code>Tooltip</code>, <code>Crosshair</code>, <code>Zoom</code> and
                        <code>DataGrouping</code> using the <code>Inject</code> directive.
                    </p>
                </div>
            </div>
        );
    }
}
