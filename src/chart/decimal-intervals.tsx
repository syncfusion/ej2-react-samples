/**
 * Sample for allowDecimals axis property
 */
import * as React from "react";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ColumnSeries, Category, DataLabel, Legend, ILoadedEventArgs, IAxisLabelRenderEventArgs, Axis, VisibleLabels } from '@syncfusion/ej2-react-charts';
import { SwitchComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { Browser } from '@syncfusion/ej2-base';
import { PropertyPane } from '../common/property-pane';
import { SampleBase } from '../common/sample-base';
import { loadChartTheme } from './theme-color';

const medalTable: Object[] = [
    { country: 'Australia', gold: 3, silver: 2, bronze: 1 },
    { country: 'Great Britain', gold: 3, silver: 1, bronze: 1 },
    { country: 'Czechia', gold: 2, silver: 2, bronze: 1 },
    { country: 'Slovenia', gold: 2, silver: 1, bronze: 1 }
];
const dataLabel: Object = { visible: true, position: 'Outer', font: { size: '13px', fontWeight: '600' } };
const SAMPLE_CSS = `
    .control-fluid { padding: 0px !important; }
    .ad-labels-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; padding: 10px 0 14px; font-size: 13px; }
    .ad-labels { display: inline-flex; flex-wrap: wrap; gap: 6px; }
    .ad-chip { display: inline-block; min-width: 28px; text-align: center; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; font-weight: 600; padding: 3px 8px; border-radius: 6px; background: rgba(99, 102, 241, .14); color: #6366f1; }
    .ad-chip-decimal { background: rgba(220, 38, 38, .12); color: #dc2626; text-decoration: line-through; }
    .ad-legend { font-size: 12px; margin: 8px 0; opacity: .85; }`;

const axisLabelRender = (args: IAxisLabelRenderEventArgs): void => {
    if (args.axis.name === 'primaryYAxis' && args.value % 1 !== 0) {
        args.labelStyle.color = '#DC2626';
        args.labelStyle.fontWeight = '600';
    }
};
const load = (args: ILoadedEventArgs): void => {
    loadChartTheme(args);
};

export class DecimalIntervals extends SampleBase<{}, { labels: { text: string, isDecimal: boolean }[], allowDecimalsValue: boolean }> {
    private chartInstance: ChartComponent;
    constructor(props: {}) {
        super(props);
        this.state = { labels: [], allowDecimalsValue: false };
    }
    private onLoaded = (args: ILoadedEventArgs): void => {
        const axis: Axis = args.chart.primaryYAxis as Axis;
        this.setState({ labels: axis.visibleLabels.map((l: VisibleLabels) => ({ text: l.text as string, isDecimal: l.value % 1 !== 0 })), allowDecimalsValue: axis.allowDecimals });
    };
    private onChange = (args: ChangeEventArgs): void => {
        this.chartInstance.primaryYAxis.allowDecimals = args.checked;
        this.chartInstance.refresh();
    };
    render() {
        const { labels, allowDecimalsValue } = this.state;
        return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section row'>
                <div className='col-lg-9'>
                    <ChartComponent id='charts' ref={chart => this.chartInstance = chart} style={{ textAlign: "center" }} primaryXAxis={{ valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 } }} primaryYAxis={{ title: 'Number of medals', allowDecimals: false, lineStyle: { width: 0 }, majorTickLines: { width: 0 }, majorGridLines: { dashArray: '4,4' } }} chartArea={{ border: { width: 0 } }} title='Milano Cortina 2026 Winter Olympics – Medals Won, Ranks 14 to 17' subTitle='Source: Milano Cortina 2026 final medal table, olympics.com' legendSettings={{ visible: true, position: 'Top' }} width={Browser.isDevice ? '100%' : '85%'} axisLabelRender={axisLabelRender} load={load} loaded={this.onLoaded}>
                        <Inject services={[ColumnSeries, Category, DataLabel, Legend]} />
                        <SeriesCollectionDirective>
                            <SeriesDirective type='Column' dataSource={medalTable} xName='country' yName='gold' name='Gold' fill='#D4A017' columnWidth={0.7} columnSpacing={0.08} cornerRadius={{ topLeft: 6, topRight: 6 }} marker={{ dataLabel: dataLabel }} />
                            <SeriesDirective type='Column' dataSource={medalTable} xName='country' yName='silver' name='Silver' fill='#9CA3AF' columnWidth={0.7} columnSpacing={0.08} cornerRadius={{ topLeft: 6, topRight: 6 }} marker={{ dataLabel: dataLabel }} />
                            <SeriesDirective type='Column' dataSource={medalTable} xName='country' yName='bronze' name='Bronze' fill='#B87333' columnWidth={0.7} columnSpacing={0.08} cornerRadius={{ topLeft: 6, topRight: 6 }} marker={{ dataLabel: dataLabel }} />
                        </SeriesCollectionDirective>
                    </ChartComponent>
                    <div className='ad-labels-row'>
                        <span>Y-axis labels with <code>allowDecimals: {String(allowDecimalsValue)}</code></span>
                        <span className='ad-labels' aria-live='polite'>
                            {labels.map((l) => (
                                <span key={l.text} className={'ad-chip' + (l.isDecimal ? ' ad-chip-decimal' : '')} title={l.isDecimal ? 'No country can win ' + l.text + ' medals' : l.text + ' medals'}>{l.text}</span>
                            ))}
                        </span>
                    </div>
                </div>
                <div className='col-lg-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '60%' }}><div>Allow Decimals:</div></td>
                                    <td style={{ width: '40%' }}><div><SwitchComponent checked={false} change={this.onChange} aria-label='Allow decimals in the Y-axis labels' /></div></td>
                                </tr>
                                <tr>
                                    <td colSpan={2}>
                                        <div className='ad-legend'><span className='ad-chip'>1</span> Whole-number axis label</div>
                                        <div className='ad-legend'><span className='ad-chip ad-chip-decimal'>0.5</span> Decimal axis label, not applicable to medal counts</div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
            <div id="action-description">
                <p>
                    This React Chart example shows the gold, silver and bronze medals won by the countries ranked 14th to 17th at the Milano Cortina 2026 Winter Olympics. A medal count is always a whole number, so the Y axis uses <a target="_blank" rel="noopener noreferrer" href="https://ej2.syncfusion.com/react/documentation/api/chart/axis#allowdecimals" aria-label="Navigate to the allowDecimals property reference for React Chart component"><code>allowDecimals</code></a> set to <code>false</code> and shows only the labels 0, 1, 2, 3 and 4. Turn on <code>allowDecimals</code> to see the default labels. The decimal labels 0.5, 1.5, 2.5 and 3.5 are drawn in red, because no country can win half a medal.
                </p>
            </div>
            <div id="description">
                <p>The <a target="_blank" rel="noopener noreferrer" href="https://ej2.syncfusion.com/react/documentation/api/chart/axis#allowdecimals" aria-label="Navigate to the allowDecimals property reference for React Chart component"><code>allowDecimals</code></a> property of an axis controls whether the automatically calculated interval can be a decimal number. It is <code>true</code> by default.</p>
                <p>The <a target="_blank" rel="noopener noreferrer" href="https://ej2.syncfusion.com/react/documentation/api/chart/axis#allowdecimals" aria-label="Navigate to the allowDecimals property reference for React Chart component"><code>allowDecimals</code></a> property is applicable only to the numeric axis. It has no effect on other axis types, such as the category axis.</p>
                <ul>
                    <li><code>true</code> – when the data range is small, as it is here (0 to 3 medals), the axis can use an interval such as 0.5.</li>
                    <li><code>false</code> – the interval is rounded up to a whole number, so every label is a whole number. Use this for values that can only be counted, such as medals, people, orders or tickets.</li>
                </ul>
                <p>You do not need to set <code>interval</code> or <code>maximum</code> yourself. The axis still chooses its range automatically, it just never chooses a decimal interval. The row below the chart lists the labels the axis currently shows.</p>
                <p style={{ fontWeight: 500 }}><b>Injecting Module</b></p>
                <p>Chart component features are segregated into individual feature-wise modules. This sample injects the <code>ColumnSeries</code>, <code>Category</code>, <code>DataLabel</code> and <code>Legend</code> modules using the <code>Inject</code> service.</p>
                <p>More information on the allowDecimals can be found in this <a target="_blank" href="https://help.syncfusion.com/chart-sdk/react/charts/axis/axis-types/numeric-axis#allow-decimals" aria-label="Navigate to the documentation for AllowDecimals in React Chart component">documentation section</a>.</p>
            </div>
        </div>
        );
    }
}
