/**
 * Sample for WebGL Boost
 */
import * as React from "react";
import { DropDownListComponent, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { ChartSeriesType } from '@syncfusion/ej2-react-charts';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';
import { createWebGLBoost, WebGLBoostController } from './webgl-rendering-core';
import { loadChartTheme } from './theme-color';

const pointsList: { text: string, value: number }[] = [
    { text: '100K', value: 100000 }, { text: '500K', value: 500000 }, { text: '1M', value: 1000000 }, { text: '5M', value: 5000000 }
];
const typeList: string[] = ['Scatter', 'Line', 'Area'];
const countList: number[] = [1, 2, 3, 5];
const SAMPLE_CSS = `

        .wgl-shell {
            width: 100%;
            padding: 4px 8px 0;
            box-sizing: border-box;
        }

        .wgl-kpis {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
            width: 100%;
            margin: 0 0 12px;
            box-sizing: border-box;
        }

        .wgl-kpi {
            margin: 0;
            padding: 12px 14px;
            border-radius: 10px;
            border: 1px solid rgba(128, 128, 128, .22);
            background: rgba(128, 128, 128, .06);
            min-width: 0;
        }

        .wgl-kpi-accent {
            background: rgba(99, 102, 241, .10);
            border-color: rgba(99, 102, 241, .35);
        }

        .wgl-kpi dt {
            font-size: 11px;
            letter-spacing: .06em;
            text-transform: uppercase;
            opacity: .7;
        }

        .wgl-kpi dd {
            margin: 4px 0 0;
            font-size: 26px;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .wgl-note {
            margin: 2px 0 0;
            font-size: 12px;
            opacity: .75;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .wgl-meta {
            margin: 12px 0 0;
            font-size: 13px;
            line-height: 1.5;
        }

        .wgl-tag {
            display: inline-block;
            padding: 1px 8px;
            margin-right: 6px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
            border: 1px solid rgba(217, 119, 6, .5);
            color: inherit;
        }

        .wgl-progress {
            display: block;
            font-weight: 500;
            min-height: 1.5em;
        }

        #wgl-chart {
            min-height: 480px;
            transition: opacity .2s;
        }

        .wgl-busy #wgl-chart {
            opacity: .55;
        }

        @media (prefers-reduced-motion: reduce) {
            #wgl-chart {
                transition: none;
            }
        }

        @media (max-width: 640px) {
            .wgl-kpis {
                grid-template-columns: 1fr;
            }

            .wgl-kpi-accent {
                grid-column: auto;
            }

            .wgl-kpi dd {
                font-size: 20px;
            }

            #wgl-chart {
                min-height: 420px;
            }
        }

        .control-fluid {
            padding: 0px !important;
        }
`;

export class WebGLBoost extends SampleBase<{}, {}> {
    private container: HTMLElement;
    private controller: WebGLBoostController;

    componentDidMount(): void {
        this.controller = createWebGLBoost(this.container, loadChartTheme);
    }

    componentWillUnmount(): void {
        if (this.controller) { this.controller.destroy(); this.controller = null; }
    }

    private pointsChange = (args: DropDownChangeEventArgs): void => { this.controller.setPoints(+args.value); };
    private typeChange = (args: DropDownChangeEventArgs): void => { this.controller.setType(args.value as ChartSeriesType); };
    private countChange = (args: DropDownChangeEventArgs): void => { this.controller.setCount(+args.value); };

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section row'>
                    <div className='col-md-8'>
                        <div id="wgl-shell" className="wgl-shell">
                            <dl className="wgl-kpis">
                                <div className="wgl-kpi wgl-kpi-accent">
                                    <dt>Render time</dt>
                                    <dd id="wgl-time">…</dd>
                                    <p id="wgl-renderer" className="wgl-note" role="status" aria-live="polite">Waiting for chart</p>
                                </div>
                                <div className="wgl-kpi">
                                    <dt>Points</dt>
                                    <dd id="wgl-points">–</dd>
                                    <p id="wgl-points-note" className="wgl-note"></p>
                                </div>
                            </dl>
                            <p className="wgl-meta">
                                <span id="wgl-progress" className="wgl-progress"></span>
                            </p>
                            <div id="wgl-chart" ref={el => { this.container = el; }}></div>
                        </div>
                    </div>
                    <div className='col-md-4 property-section'>
                        <PropertyPane title='Properties'>
                    <table id="property" title="Properties" style={{ width: '100%' }}>
                        <tbody>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '50%' }}><div id="wgl-points-label">Points Per Series:</div></td>
                                <td style={{ width: '50%' }}><DropDownListComponent id="wgl-points-select" dataSource={pointsList} fields={{ text: 'text', value: 'value' }} index={2} width="100%" change={this.pointsChange} aria-labelledby="wgl-points-label" /></td>
                            </tr>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '50%' }}><div id="wgl-type-label">Series Type:</div></td>
                                <td style={{ width: '50%' }}><DropDownListComponent id="wgl-type-select" dataSource={typeList} index={0} width="100%" change={this.typeChange} aria-labelledby="wgl-type-label" /></td>
                            </tr>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '50%' }}><div id="wgl-count-label">Series Count:</div></td>
                                <td style={{ width: '50%' }}><DropDownListComponent id="wgl-count-select" dataSource={countList} index={3} width="100%" change={this.countChange} aria-labelledby="wgl-count-label" /></td>
                            </tr>
                        </tbody>
                    </table>
                        </PropertyPane>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This React Chart example uses WebGL boosted rendering to draw up to 25 million points: five drivetrain accelerometer channels of up to 5 million samples each.
                    </p>
                </div>
                <div id="description">
                    <p>
                        Set <code>boostSettings.enable</code> to <code>true</code> and the series above <code>boostThreshold</code> are drawn on the GPU from typed arrays. Use <b>Points per series</b>, <b>Series type</b> and <b>Series count</b> to compare Line, Area and Scatter at different data sizes. The counters show the render time, the total points and the time spent generating the data.
                    </p>
                    <p style={{ fontWeight: 500 }}><b>Injecting Module</b></p>
                    <p>
                        Chart component features are segregated into individual feature-wise modules. To use WebGL rendering, inject the <code>Boost</code> module using the <code>Chart.Inject(Boost)</code> method.
                    </p>
                    <p>
                        More information on rendering large data can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/chart/performance-optimization" aria-label="Navigate to the documentation for performance optimization in React Chart component">documentation section</a>.
                    </p>
                </div>
            </div>
        );
    }
}

export default WebGLBoost;
