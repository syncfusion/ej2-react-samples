/**
 * Sample for Smart Data Labels
 */
import * as React from "react";
import { DropDownListComponent, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { SwitchComponent, ChangeEventArgs as SwitchChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { SliderComponent, SliderChangeEventArgs } from '@syncfusion/ej2-react-inputs';
import { SeriesOverlapAction, RelocatePointerShape } from '@syncfusion/ej2-react-charts';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';
import { createSmartDataLabels, SmartDataLabelsController } from './smart-data-labels-core';
import { loadChartTheme } from './theme-color';

const overlapList: string[] = ['Hide', 'None'];
const pointerList: string[] = ['Arrow', 'None'];
const SAMPLE_CSS = `

        .csl-shell {
            padding: 4px 8px 0;
        }

        .csl-meta {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 4px 16px;
            align-items: baseline;
        }

        .csl-meta p {
            margin: 0;
            font-size: 12px;
        }

        .csl-source {
            opacity: .75;
        }

        .csl-source a {
            color: inherit;
            text-decoration: underline;
        }

        .csl-status {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-weight: 500;
        }

        .csl-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #9ca3af;
            flex: none;
        }

        .csl-insight {
            margin: 8px 0 0;
            font-size: 13px;
            line-height: 1.5;
            max-width: 72ch;
            min-height: 1.5em;
        }

        .csl-count {
            margin: 4px 0 8px;
            font-size: 12px;
            opacity: .75;
            min-height: 1.5em;
        }

        #csl-chart {
            min-height: 540px;
        }

        @media (max-width: 640px) {
            #csl-chart {
                min-height: 460px;
            }
        }

        .control-fluid {
            padding: 0px !important;
        }
`;

export class SmartDataLabels extends SampleBase<{}, {}> {
    private container: HTMLElement;
    private controller: SmartDataLabelsController;

    componentDidMount(): void {
        this.controller = createSmartDataLabels(this.container, loadChartTheme);
    }

    componentWillUnmount(): void {
        if (this.controller) { this.controller.destroy(); this.controller = null; }
    }

    private smartChange = (args: SwitchChangeEventArgs): void => { this.controller.setSmartLabels(args.checked as boolean); };
    private overlapChange = (args: DropDownChangeEventArgs): void => { this.controller.setOverlap(args.value as SeriesOverlapAction); };
    private pointerChange = (args: DropDownChangeEventArgs): void => { this.controller.setPointer(args.value as RelocatePointerShape); };
    private duplicatesChange = (args: SwitchChangeEventArgs): void => { this.controller.setDuplicates(args.checked as boolean); };
    private opacityChange = (args: SliderChangeEventArgs): void => { this.controller.setOpacity(args.value as number); };

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section row'>
                    <div className='col-md-8'>
                        <div className="csl-shell">
                            <div id="csl-chart" ref={el => { this.container = el; }}></div>
                            <p id="csl-count" className="csl-count"></p>
                        </div>
                    </div>
                    <div className='col-md-4 property-section'>
                        <PropertyPane title='Properties'>
                        <table id="property" title="Properties" style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id="csl-smart-label">Smart Labels:</div></td>
                                    <td style={{ width: '45%' }}><SwitchComponent id="csl-smart" checked={true} change={this.smartChange} aria-labelledby="csl-smart-label" /></td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id="csl-overlap-label">Series Overlap:</div></td>
                                    <td style={{ width: '45%' }}><DropDownListComponent id="csl-overlap" dataSource={overlapList} index={1} width="100%" change={this.overlapChange} aria-labelledby="csl-overlap-label" /></td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id="csl-pointer-label">Pointer Shape:</div></td>
                                    <td style={{ width: '45%' }}><DropDownListComponent id="csl-pointer" dataSource={pointerList} index={0} width="100%" change={this.pointerChange} aria-labelledby="csl-pointer-label" /></td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id="csl-duplicates-label">Show Duplicate Labels:</div></td>
                                    <td style={{ width: '45%' }}><SwitchComponent id="csl-duplicates" checked={false} change={this.duplicatesChange} aria-labelledby="csl-duplicates-label" /></td>
                                </tr>
                                <tr style={{ height: '60px' }}>
                                    <td style={{ width: '55%' }}><div id="csl-opacity-label">Connector Opacity:</div></td>
                                    <td style={{ width: '45%' }}><SliderComponent id="csl-opacity" min={0.1} max={1} step={0.1} value={0.5} tooltip={{ isVisible: true, placement: 'Before' }} changed={this.opacityChange} /></td>
                                </tr>
                            </tbody>
                        </table>
                        </PropertyPane>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample tracks solar's share of electricity generation with Our World in Data figures. It demonstrates smart data labels, which keep labels readable where several countries' lines converge.
                    </p>
                </div>
                <div id="description">
                    <p>
                        China, India, Japan, Brazil and the United Kingdom are shown. As their values converge, their labels compete for the same space. Setting <code>enableSmartLabels</code> on the chart checks every label against the other labels, markers, series shapes and chart bounds, and moves an overlapping label to free space with a connector line back to its point. Turn <b>Smart labels</b> off to compare.
                    </p>
                    <p>
                        Each series sets <code>marker.dataLabel.smartLabelSettings</code>. <code>seriesOverlapAction</code> set to <code>Hide</code> hides a label only when no free position avoids the series elements. <code>pointerShape</code> and <code>connectorLineStyle.opacity</code> style the connector. <code>showDuplicateLabels</code> set to <code>false</code> keeps one label when two series share a point and the label text.
                    </p>
                    <p>
                        Figures are embedded from Our World in Data, based on Ember and the Energy Institute (CC BY 4.0).
                    </p>
                    <p style={{ fontWeight: 500 }}><b>Injecting Module</b></p>
                    <p>
                        Chart component features are segregated into individual feature-wise modules. To use data labels, inject the <code>DataLabel</code> module using the <code>Chart.Inject(DataLabel)</code> method.
                    </p>
                    <p>
                        More information on data labels can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/chart/data-labels" aria-label="Navigate to the documentation for Data Labels in React Chart component">documentation section</a>.
                    </p>
                </div>
            </div>
        );
    }
}

export default SmartDataLabels;
