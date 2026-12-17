/**
 * Sample for Empty Points with null X values (xValueMode, xValueText) and null Y values (mode)
 */
import * as React from "react";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, LineSeries, SplineSeries, BarSeries, AreaSeries, ColumnSeries, ChartSeriesType, EmptyPointMode, Category, Legend, DataLabel, Tooltip, ILoadedEventArgs, Inject } from '@syncfusion/ej2-react-charts';
import { PropertyPane } from '../common/property-pane';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { TextBoxComponent, ChangedEventArgs } from '@syncfusion/ej2-react-inputs';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from '../common/sample-base';
import { loadChartTheme } from './theme-color';

/**
 * Theme-aware colours for the sample. Resolved from the active chart theme inside the chart's load event,
 * so the series, labels, tooltip and axes follow every theme switch (light, dark and high contrast).
 */
let emptyPointAccent: any = '#D81B60';

const getEmptyPointPalette = (theme: string): { series: string, empty: string, accent: string, text: string, muted: string, grid: string, tipFill: string, tipText: string } => {
    const name: string = (theme || '').toLowerCase();
    const contrast: boolean = name.indexOf('contrast') > -1;
    const dark: boolean = contrast || name.indexOf('dark') > -1;
    // [series light, series dark, empty-point light, empty-point dark, missing label light, missing label dark]
    const accents: { [key: string]: string[] } = {
        material3: ['#6200EE', '#BB86FC', '#FF9800', '#FFB74D', '#D81B60', '#FF5C8D'],
        tailwind: ['#4F46E5', '#818CF8', '#F59E0B', '#FCD34D', '#E11D48', '#FB7185'],
        fluent2: ['#7C3AED', '#A78BFA', '#0EA5A4', '#2DD4BF', '#D13438', '#FF6B6B'],
        bootstrap5: ['#FD7E14', '#FFA94D', '#6F42C1', '#B197FC', '#DC3545', '#FF6B7A'],
        highcontrast: ['#00E5FF', '#00E5FF', '#FFEA00', '#FFEA00', '#FF4081', '#FF4081']
    };
    const key: string = contrast ? 'highcontrast' : ['tailwind', 'fluent2', 'bootstrap5'].filter((k: string) => name.indexOf(k) === 0)[0] || 'material3';
    const c: string[] = accents[key];
    const i: number = dark ? 1 : 0;
    return {
        series: c[i], empty: c[2 + i], accent: c[4 + i],
        text: contrast ? '#FFFFFF' : dark ? '#F3F4F6' : '#1F2937', muted: contrast ? '#FFFFFF' : dark ? '#9CA3AF' : '#6B7280',
        grid: contrast ? '#6B7280' : dark ? '#374151' : '#E5E7EB',
        tipFill: contrast ? '#FFFFFF' : dark ? '#F9FAFB' : '#111827', tipText: contrast || dark ? '#111827' : '#FFFFFF'
    };
};

const applyEmptyPointTheme = (chart: any): void => {
    const p: any = getEmptyPointPalette(chart.theme);
    const label: any = { color: p.muted, fontFamily: 'inherit', size: '12px' };
    emptyPointAccent = p.accent;
    chart.background = 'transparent';
    chart.titleStyle = { color: p.text, fontWeight: '600', size: '16px', fontFamily: 'inherit', textAlignment: 'Center' };
    chart.subTitleStyle = { color: p.muted, size: '12px', fontFamily: 'inherit' };
    chart.chartArea.border.width = 0;
    chart.primaryXAxis.labelStyle = label;
    chart.primaryXAxis.lineStyle = { width: 1, color: p.grid };
    chart.primaryYAxis.labelStyle = label;
    chart.primaryYAxis.titleStyle = { color: p.muted, fontWeight: '500', size: '12px', fontFamily: 'inherit' };
    chart.primaryYAxis.majorGridLines = { width: 1, color: p.grid, dashArray: '3,3' };
    chart.tooltip.fill = p.tipFill;
    chart.tooltip.border = { width: 0 };
    chart.tooltip.textStyle = { color: p.tipText, size: '12px', fontFamily: 'inherit' };
    chart.tooltip.headerTextStyle = { color: p.tipText, fontWeight: '600', size: '12px', fontFamily: 'inherit' };
    const series: any = chart.series[0];
    series.fill = p.series;
    series.emptyPointSettings.fill = p.empty;
    series.emptyPointSettings.border = { width: 2, color: p.empty };
};

// Adds the original record values to the tooltip and flags the missing X or Y field.
const describeValue = (value: any): string => value === null ? 'null' : value === undefined ? 'undefined' : value === '' ? '"" (empty string)' : String(value);
const describeMissingPoint = (args: any): void => {
    const raw: any = args.data && args.data.rawData;
    if (!raw) { return; }
    const missingX: boolean = raw.x === null || raw.x === undefined || raw.x === '';
    const missingY: boolean = raw.y === null || raw.y === undefined;
    if (missingX) { args.headerText = args.headerText + ' (X = ' + describeValue(raw.x) + ')'; }
    args.text = 'Total medals: <b>' + describeValue(raw.y) + '</b>' + (missingY ? ' (missing Y)' : '');
};

// Highlights only the label of the record whose X value is missing (the xValueText replacement) on the category axis.
const highlightMissingXLabel = (args: any): void => {
    const settings: any = args.axis.series[0].emptyPointSettings;
    if (args.axis.name === 'primaryXAxis' && settings.xValueMode === 'Show' && settings.xValueText && args.text === settings.xValueText) {
        args.labelStyle.color = emptyPointAccent;
        args.labelStyle.fontWeight = '700';
    }
};

const defaultText: string = 'Unknown country';
export let data1: { x: string, y: number }[] = [
        { x: 'United States', y: 113 },
        { x: 'China', y: 89 },
        { x: 'Japan', y: 58 },
        { x: null, y: 64 },
        { x: 'ROC', y: 71 },
        { x: 'Australia', y: 46 },
        { x: 'Netherlands', y: null },
        { x: 'France', y: 33 },
        { x: 'Germany', y: 37 },
        { x: 'Italy', y: 40 }
    ];
const typelist: { [key: string]: Object }[] = [{ value: 'Column' }, { value: 'Bar' }, { value: 'Area' }, { value: 'Line' }, { value: 'Spline' }];
const modelist: { [key: string]: Object }[] = [{ value: 'Gap' }, { value: 'Drop' }, { value: 'Average' }, { value: 'Zero' }];
const xmodelist: { [key: string]: Object }[] = [{ value: 'Gap' }, { value: 'Drop' }, { value: 'Show' }];
const SAMPLE_CSS = `
    .ep-callout { margin: 8px 24px 20px; padding-top: 14px; border-top: 1px solid var(--ep-line, #e5e7eb); }
    .ep-callout-title { font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ep-muted, #6b7280); margin-bottom: 10px; }
    .ep-pills { display: flex; flex-wrap: wrap; gap: 10px; }
    .ep-pill { display: inline-flex; align-items: center; gap: 10px; padding: 6px 14px; border-radius: 12px; font-size: 13px; background: var(--ep-tint, #fdecef); color: var(--ep-accent, #d81b60); }
    .ep-pill code { font-family: ui-monospace, Consolas, monospace; color: inherit; background: transparent; padding: 0; }
    .ep-pill b { color: var(--ep-text, #111827); }
    .control-fluid {
        padding: 0px !important;
    }`;
export class EmptyPoint extends SampleBase<{}, {}> {
    private chartInstance: ChartComponent;
    private typeElement: DropDownListComponent;
    private modeElement: DropDownListComponent;
    private xModeElement: DropDownListComponent;
    private chartType: ChartSeriesType = 'Column';
    private emptyPointMode: EmptyPointMode = 'Gap';
    private xTextElement: TextBoxComponent;
    private xValueMode: string = 'Show';
    private xValueText: string = defaultText;

    private typeChange(): void {
        this.chartType = this.typeElement.value as ChartSeriesType;
        this.chartInstance.series[0].type = this.chartType;
        this.chartInstance.series[0].opacity = this.chartType === 'Area' ? 0.6 : 1;
        this.chartInstance.series[0].marker.visible = this.chartType !== 'Column' && this.chartType !== 'Bar';
        this.chartInstance.refresh();
    };
    private modeChange(): void {
        this.emptyPointMode = this.modeElement.value as EmptyPointMode;
        this.chartInstance.series[0].emptyPointSettings.mode = this.emptyPointMode;
        this.chartInstance.refresh();
    };
    private xModeChange(): void {
        this.xValueMode = this.xModeElement.value as string;
        this.chartInstance.series[0].emptyPointSettings.xValueMode = this.xValueMode as any;
        this.xTextElement.enabled = this.xValueMode === 'Show';
        this.chartInstance.refresh();
    };
    private textChange(args: ChangedEventArgs): void {
        this.xValueText = args.value ? args.value.trim() : '';
        this.chartInstance.series[0].emptyPointSettings.xValueText = this.xValueText;
        this.chartInstance.refresh();
    };
    private load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
        applyEmptyPointTheme(args.chart);
    };
    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section row'>
                    <div className='col-md-8'>
                        <ChartComponent id='charts' ref={chart => this.chartInstance = chart} primaryXAxis={{ valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 }, labelIntersectAction: Browser.isDevice ? 'Rotate45WithTrim' : 'Trim', edgeLabelPlacement: 'Shift' }} chartArea={{ border: { width: 0 } }} primaryYAxis={{ title: 'Total medals', minimum: 0, maximum: 120, interval: 20, lineStyle: { width: 0 }, majorTickLines: { width: 0 } }} load={this.load.bind(this)} axisLabelRender={highlightMissingXLabel} tooltipRender={describeMissingPoint} legendSettings={{ visible: false }} title="Tokyo 2020 Olympic medal table" subTitle="Total medals won by leading nations, including records with a missing country name or medal count." tooltip={{ enable: true, header: '${point.x}', format: 'Total medals: <b>${point.y}</b>' }} width='100%'>
                        <Inject services={[LineSeries, SplineSeries, BarSeries, AreaSeries, ColumnSeries, Category, Legend, DataLabel, Tooltip]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective dataSource={data1} xName='x' yName='y' width={2.5} name='Total medals' type={this.chartType} opacity={this.chartType === 'Area' ? 0.6 : 1} marker={{ visible: this.chartType !== 'Column' && this.chartType !== 'Bar', width: 7, height: 7, isFilled: true, dataLabel: { visible: true, position: 'Outer' } }} emptyPointSettings={{ mode: this.emptyPointMode, xValueMode: this.xValueMode as any, xValueText: this.xValueText, fill: '#EF4444', border: { width: 2, color: '#EF4444' } }} />
                        </SeriesCollectionDirective>
                    </ChartComponent>
                    </div>
                    <div className='col-md-4 property-section'>
                        <PropertyPane title='Properties'>
                            <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                                <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '60%' }}>
                                        <div>Series Type</div>
                                    </td>
                                    <td style={{ width: '40%' }}>
                                        <div>
                                            <DropDownListComponent width="100%" id="selchange" change={this.typeChange.bind(this)} ref={d => this.typeElement = d} dataSource={typelist} fields={{ text: 'value', value: 'value' }} value={this.chartType} index={0} />
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '60%' }}>
                                        <div>Missing Y Values</div>
                                    </td>
                                    <td style={{ width: '40%' }}>
                                        <div>
                                            <DropDownListComponent width="100%" id="selmode" change={this.modeChange.bind(this)} ref={d => this.modeElement = d} dataSource={modelist} fields={{ text: 'value', value: 'value' }} value={this.emptyPointMode} index={0} />
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '60%' }}>
                                        <div>Missing X Values</div>
                                    </td>
                                    <td style={{ width: '40%' }}>
                                        <div>
                                            <DropDownListComponent width="100%" id="selxmode" change={this.xModeChange.bind(this)} ref={d => this.xModeElement = d} dataSource={xmodelist} fields={{ text: 'value', value: 'value' }} value={this.xValueMode} index={2} />
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '60%' }}>
                                        <div>Replacement X Value Text</div>
                                    </td>
                                    <td style={{ width: '40%' }}>
                                        <div>
                                            <TextBoxComponent width="100%" id="xvaluetext" ref={t => this.xTextElement = t} value={this.xValueText} placeholder="Enter label text" change={this.textChange.bind(this)} aria-label="Text shown for records without an X value" />
                                        </div>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </PropertyPane>
                    </div>
                </div>
            <div id="action-description">
<p>This sample shows how a Chart with a category axis handles missing values. Records whose X value is <code>null</code>, <code>undefined</code> or an empty string, and records whose Y value is <code>null</code> or <code>undefined</code>, are rendered as empty points according to <code>emptyPointSettings</code>.</p>
</div>
<div id="description">
<p>In this example, the medals won by leading nations at the Tokyo 2020 Olympic Games are plotted on a category axis. One record has no country name (X is <code>null</code>) and another has no medal count (Y is <code>null</code>). Use the property panel to choose how each kind of missing value is handled. The default empty point <code>mode</code> is Gap, and the default <code>xValueMode</code> is Gap.</p>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://ej2.syncfusion.com/react/documentation/api/chart/emptypointsettings/#mode" aria-label="emptyPointSettings mode API reference"><code>mode</code></a> controls points with a missing Y value: <code>Gap</code>, <code>Drop</code>, <code>Average</code> or <code>Zero</code>.</li>
<li><code>xValueMode</code> controls points with a missing X value: <code>Gap</code> keeps a blank category slot and breaks the series, <code>Drop</code> removes the point and its slot, and <code>Show</code> plots the point under the label given in <code>xValueText</code>.</li>
<li><code>xValueText</code> is the text shown in the axis label, tooltip and data label when <code>xValueMode</code> is <code>Show</code>. Only this label is highlighted on the axis.</li>
</ul>
<p><code>xValueMode</code> and <code>xValueText</code> apply only to the Category axis. On Numeric, DateTime and Logarithmic axes, points with a missing X value are always dropped.</p>
<p><code>Tooltip</code> is enabled in this example. Hover a point, or tap it on touch enabled devices, to see its original values. A missing X or Y field is flagged in the tooltip.</p>
<p><b>Injecting Module</b></p>
<p>Chart component features are segregated into individual feature-wise modules. To use the series types in this sample, inject <code>ColumnSeries</code>, <code>BarSeries</code>, <code>AreaSeries</code>, <code>LineSeries</code>, <code>SplineSeries</code>, <code>Category</code>, <code>DataLabel</code>, <code>Legend</code> and <code>Tooltip</code> using the <code>Inject</code> directive.</p>

                <p>
                    More information on the empty points can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/chart/working-with-data/#empty-points" aria-label="Navigate to the documentation for Empty points in React Chart component">documentation section</a>.
                </p>
            </div>
            </div>
        )
    }
}
