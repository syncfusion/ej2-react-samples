/**
 * Sample for Axis Break
 */
import * as React from "react";
import {
    ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ColumnSeries, AxisBreak, AxisBreakLineType,
    Category, DataLabel, Tooltip, ILoadedEventArgs
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { CheckBoxComponent, ChangeEventArgs as CheckBoxChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { DropDownListComponent, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import {
    NumericTextBoxComponent, ChangeEventArgs as NumericChangeEventArgs, SliderComponent, SliderChangeEventArgs,
    ColorPickerComponent, ColorPickerEventArgs
} from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';
import { loadChartTheme } from './theme-color';

interface ElectricityData {
    country: string;
    generation: number;
}

const data: ElectricityData[] = [
    { country: 'China', generation: 10583.36 },
    { country: 'United States', generation: 4519.79 },
    { country: 'India', generation: 2081.60 },
    { country: 'Russia', generation: 1192.79 },
    { country: 'Japan', generation: 1029.86 },
    { country: 'Brazil', generation: 750.53 },
    { country: 'Canada', generation: 652.44 },
    { country: 'South Korea', generation: 624.66 },
    { country: 'France', generation: 569.98 },
    { country: 'Germany', generation: 500.47 }
];
const lineTypes: AxisBreakLineType[] = ['Wave', 'ZigZag', 'Curve', 'Straight', 'None'];
const SAMPLE_CSS = `
    .control-fluid {
        padding: 0px !important;
    }
`;

export class AxisBreaks extends SampleBase<{}, {}> {
    private chart: ChartComponent;
    private enableChange = (args: CheckBoxChangeEventArgs): void => {
        this.chart.primaryYAxis.breaks[0].enable = args.checked;
        this.chart.dataBind();
    };
    private startChange = (args: NumericChangeEventArgs): void => {
        this.chart.primaryYAxis.breaks[0].start = args.value;
        this.chart.dataBind();
    };
    private endChange = (args: NumericChangeEventArgs): void => {
        this.chart.primaryYAxis.breaks[0].end = args.value;
        this.chart.dataBind();
    };
    private lineTypeChange = (args: DropDownChangeEventArgs): void => {
        this.chart.primaryYAxis.breaks[0].lineType = args.value as AxisBreakLineType;
        this.chart.dataBind();
    };
    private gapChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.chart.primaryYAxis.breaks[0].gap = +e.target.value;
        this.chart.dataBind();
    };
    private fillChange = (args: ColorPickerEventArgs): void => {
        this.chart.primaryYAxis.breaks[0].fill = args.currentValue.hex;
        this.chart.dataBind();
    };
    private opacityChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.chart.primaryYAxis.breaks[0].opacity = +e.target.value;
        this.chart.dataBind();
    };
    private load = (args: ILoadedEventArgs): void => {
        loadChartTheme(args);
    };

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section'>
                    <div className='col-md-8'>
                        <ChartComponent id='axis-break-chart' ref={chart => this.chart = chart}
                            primaryXAxis={{ valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 }, labelIntersectAction: Browser.isDevice ? 'Rotate45' : 'Wrap' }}
                            primaryYAxis={{
                                title: 'Electricity generation (TWh)', labelFormat: 'n0', lineStyle: { width: 0 },
                                majorTickLines: { width: 0 }, majorGridLines: { dashArray: '3,3' },
                                breaks: [{ enable: true, start: 5000, end: 10000, gap: 14, lineType: 'Wave', fill: '#CBD5E1', opacity: 1, border: { color: '#64748B', width: 1 }, amplitude: 4, frequency: 6 }]
                            }}
                            chartArea={{ border: { width: 0 } }}
                            title='Top 10 Electricity Producers, 2025'
                            subTitle='Source: Ember and Energy Institute – Statistical Review of World Energy, via Our World in Data'
                            legendSettings={{ visible: false }}
                            tooltip={{ enable: true, header: '', format: '<b>${point.x}</b><br/>${point.y} TWh' }}
                            width='100%'
                            height={Browser.isDevice ? '340px' : '380px'}
                            load={this.load}>
                            <Inject services={[ColumnSeries, AxisBreak, Category, DataLabel, Tooltip]} />
                            <SeriesCollectionDirective>
                                <SeriesDirective dataSource={data} xName='country' yName='generation' name='Electricity generation' type='Column' columnWidth={0.62} cornerRadius={{ topLeft: 6, topRight: 6 }}
                                    marker={{ dataLabel: { visible: true, position: 'Outer', format: 'n0', font: { size: '11px', fontWeight: '600' } } }} />
                            </SeriesCollectionDirective>
                        </ChartComponent>
                    </div>
                    <div className='col-md-4 property-section'>
                        <PropertyPane title='Properties'>
                            <table id="property" title="Properties" style={{ width: '100%' }}>
                                <tbody>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>Enable</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <CheckBoxComponent id="breakEnable" checked={true} change={this.enableChange} aria-label="Enable axis break" />
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>Start</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <NumericTextBoxComponent id="breakStart" value={5000} min={0} max={10500} step={500} format="n0" width="100%" change={this.startChange} />
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>End</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <NumericTextBoxComponent id="breakEnd" value={10000} min={0} max={10500} step={500} format="n0" width="100%" change={this.endChange} />
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>Line Type</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <DropDownListComponent id="breakLineType" dataSource={lineTypes} value="Wave" width="100%" change={this.lineTypeChange} />
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>Gap</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <input type="range" id="breakGap" min="4" max="40" step="2" defaultValue="14" onChange={this.gapChange} style={{ width: '100%' }} aria-label="Gap" />
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>Fill</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <ColorPickerComponent id="breakFill" value="#CBD5E1" mode="Palette" showButtons={false} change={this.fillChange} />
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td style={{ width: '40%' }}>
                                            <div>Opacity</div>
                                        </td>
                                        <td style={{ width: '60%' }}>
                                            <input type="range" id="breakOpacity" min="0" max="1" step="0.1" defaultValue="1" onChange={this.opacityChange} style={{ width: '100%' }} aria-label="Opacity" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </PropertyPane>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the axis break feature in a chart, which hides a range of axis values that contains no data points.
                    </p>
                </div>
                <div id="description">
                    <p>
                        In this example, a break on the Y-axis hides the empty range between the United States (4,520 TWh of electricity in 2025) and China (10,583 TWh), preventing the nine smaller producers from being compressed at the bottom of the chart. An axis break only changes the visual representation of the axis and does not modify the underlying data. The China column crosses the break, while its data label continues to display the actual value. Use the properties panel to customize the axis break and observe the changes in the chart.
                    </p>
                    <p>
                        Axis breaks are configured using the <code>breaks</code> collection of an axis. The <code>enable</code> property shows or hides the axis break, while the <code>start</code> and <code>end</code> properties define the range of axis values to hide. The <code>gap</code> property specifies the space, in pixels, between the two sections of the axis. The <code>lineType</code> property specifies the style of the break indicator and supports <code>Wave</code>, <code>ZigZag</code>, <code>Curve</code>, <code>Straight</code>, and <code>None</code>. The <code>fill</code> and <code>opacity</code> properties customize the color and transparency of the break region. The properties panel provides the <code>enable</code>, <code>start</code>, <code>end</code>, <code>lineType</code>, <code>gap</code>, <code>fill</code>, and <code>opacity</code> options.
                    </p>
                    <p><code>Tooltip</code> is enabled in this example. To view the tooltip, hover over a data point or tap a data point on a touch-enabled device.</p>
                    <p style={{ fontWeight: 500 }}><b>Injecting Module</b></p>
                    <p>
                        Chart component features are segregated into individual feature-wise modules. To use the axis break feature, inject the <code>AxisBreak</code> module into the <code>services</code>. This sample also injects the <code>ColumnSeries</code>, <code>Category</code>, <code>DataLabel</code>, and <code>Tooltip</code> modules.
                    </p>
                    <p>
                        More information about axis customization can be found in this <a target="_blank" href="https://help.syncfusion.com/chart-sdk/react/charts/axis/axis-customization" aria-label="Navigate to the documentation for axis customization in React Chart component">documentation section</a>.
                    </p>
                </div>
            </div>
        );
    }
}

export default AxisBreaks;
