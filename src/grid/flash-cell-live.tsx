import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject,
    Highlight, Page, PageSettingsModel
} from '@syncfusion/ej2-react-grids';
import { ChangeEventArgs, SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { sensorData, SensorRecord } from './data';
import { SampleBase } from '../common/sample-base';
import './flash-cell-live.css';

type SensorNumericField = 'Temperature' | 'Pressure' | 'Humidity' | 'Voltage' | 'Current' | 'SignalStrength';

interface CellHighlightTarget {
    rowIndex: number;
    field: SensorNumericField;
}

function updateRandomCells(grid: GridComponent, seed: { current: number }): void {
    const numericFields: SensorNumericField[] = [
        'Temperature', 'Pressure', 'Humidity', 'Voltage', 'Current', 'SignalStrength'
    ];
    const currentRows = grid.currentViewData as SensorRecord[];
    if (!currentRows.length) {
        return;
    }

    const cells: CellHighlightTarget[] = [];
    for (let rowIndex = 0; rowIndex < currentRows.length; rowIndex++) {
        for (let fieldIndex = 0; fieldIndex < numericFields.length; fieldIndex++) {
            cells.push({ rowIndex, field: numericFields[fieldIndex] });
        }
    }

    const getRandomIndex = (length: number): number => {
        seed.current = (seed.current * 48271) % 2147483647;
        return seed.current % length;
    };
    for (let index = cells.length - 1; index > 0; index--) {
        const swapIndex = getRandomIndex(index + 1);
        const temp = cells[index];
        cells[index] = cells[swapIndex];
        cells[swapIndex] = temp;
    }

    cells.slice(0, 1).forEach((cell) => {
        const record = currentRows[cell.rowIndex];
        const currentValue = record[cell.field];
        const direction = getRandomIndex(2) === 0 ? -1 : 1;
        let updatedValue: number;
        if (cell.field === 'Humidity') {
            updatedValue = Math.max(0, Math.min(100, Math.round(currentValue + (3 * direction))));
        } else if (cell.field === 'SignalStrength') {
            updatedValue = Math.round(currentValue + (5 * direction));
        } else {
            const delta = getRandomIndex(10) + 1;
            updatedValue = Math.round(currentValue + (delta * direction));
        }
        grid.setCellValue(record.SensorID, cell.field, updatedValue);
    });
}

export class FlashCellLive extends SampleBase<{}, { liveUpdatesEnabled: boolean }> {
    public state: { liveUpdatesEnabled: boolean } = { liveUpdatesEnabled: true };
    public grid: GridComponent | null = null;
    private randomSeed = { current: 2026 };
    private liveUpdateTimer: number | undefined;
    public pageSettings: PageSettingsModel = { pageSize: 20, pageCount: 7 };
    public highlightSettings = { flashDuration: 1000, fadeDuration: 1500 };

    private startLiveUpdates(): void {
        if (this.liveUpdateTimer === undefined) {
            this.liveUpdateTimer = window.setInterval(() => {
                const grid = this.grid;
                if (!grid) {
                    return;
                }
                if (grid.isDestroyed) {
                    this.stopLiveUpdates();
                    return;
                }
                if (!grid.getContentTable()) {
                    return;
                }
                updateRandomCells(grid, this.randomSeed);
            }, 70);
        }
    }

    private stopLiveUpdates(): void {
        if (this.liveUpdateTimer !== undefined) {
            window.clearInterval(this.liveUpdateTimer);
            this.liveUpdateTimer = undefined;
        }
    }

    public onLiveUpdateChange(args: ChangeEventArgs): void {
        this.setState({ liveUpdatesEnabled: args.checked });
        if (args.checked) {
            this.startLiveUpdates();
        } else {
            this.stopLiveUpdates();
        }
    }

    componentDidMount(): void {
        this.startLiveUpdates();
    }

    componentWillUnmount(): void {
        this.stopLiveUpdates();
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='flash-cell-live__switch'>
                        <label htmlFor='liveUpdateSwitch'>Enable Live Updates</label>
                        <SwitchComponent id='liveUpdateSwitch' checked={this.state.liveUpdatesEnabled} change={this.onLiveUpdateChange.bind(this)} />
                    </div>
                    <GridComponent
                        id='FlashCellLive'
                        ref={(grid) => { this.grid = grid; }}
                        dataSource={sensorData}
                        enableHighlightOnDataChange={true}
                        highlightSettings={this.highlightSettings}
                        allowPaging={true}
                        pageSettings={this.pageSettings}
                        height={400}
                        clipMode='EllipsisWithTooltip'
                    >
                        <ColumnsDirective>
                            <ColumnDirective field='SensorID' headerText='Sensor ID' width='100' textAlign='Right' isPrimaryKey={true} enableHighlightOnDataChange={false} validationRules={{ required: true }} />
                            <ColumnDirective field='Location' headerText='Location' width='110' clipMode='EllipsisWithTooltip' />
                            <ColumnDirective field='Temperature' headerText='Temperature (°C)' width='140' textAlign='Right' format='N2' clipMode='EllipsisWithTooltip' />
                            <ColumnDirective field='Pressure' headerText='Pressure' width='100' textAlign='Right' format='N2' clipMode='EllipsisWithTooltip' />
                            <ColumnDirective field='Humidity' headerText='Humidity (%)' width='100' textAlign='Right' format='N0' clipMode='EllipsisWithTooltip' />
                            <ColumnDirective field='Voltage' headerText='Voltage (V)' width='90' textAlign='Right' format='N2' clipMode='EllipsisWithTooltip' />
                            <ColumnDirective field='Current' headerText='Current (A)' width='90' textAlign='Right' format='N2' clipMode='EllipsisWithTooltip' />
                            <ColumnDirective field='SignalStrength' headerText='Signal Strength' width='120' textAlign='Right' format='N0' clipMode='EllipsisWithTooltip' />
                        </ColumnsDirective>
                        <Inject services={[Highlight, Page]} />
                    </GridComponent>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates automatic cell flashing in the grid, allowing updated values to be identified easily as data changes in real time.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        Flash cell is enabled by setting the <code><a target="_blank" className="code"
                            href="https://ej2.syncfusion.com/react/documentation/api/grid/#enablehighlightondatachange">enableHighlightOnDataChange</a></code> property to <code>true</code>. The highlight animation can be 
                            customized using the <code><a target="_blank" className="code"
                            href="https://ej2.syncfusion.com/react/documentation/api/grid/#highlightsettings">highlightSettings</a></code> property, which allows you to configure the flash and fade durations applied to highlighted cells.
                    </p>

                    <p>
                        The "Enable Live Updates" switch simulates a real-time data scenario by periodically updating Data Grid values through the <code>setCellValue</code> method. 
                        As values change, the Data Grid automatically highlights the modified cells, helping users quickly identify and track updates.
                    </p>
                    <p><strong>Injecting Module:</strong></p>
                    <p>Inject <code>Highlight</code> and <code>Page</code> to enable highlighting and paging.</p>
                    <p>
                        More information on cell highlighting can be found in the
                        <a target='_blank' rel='noreferrer' href='https://help.syncfusion.com/grid-sdk/typescript/data-grid/highlight-changes'> documentation section</a>.
                    </p>
                    <p>
                        Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                        <a target='_blank' rel='noreferrer' href='https://www.syncfusion.com/react-components/react-data-grid'> React Data Grid component</a> page.
                    </p>
                </div>
            </div>
        );
    }
}

export default FlashCellLive;
