import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject,
    Highlight, Edit, Page, Toolbar, EditSettingsModel, PageSettingsModel
} from '@syncfusion/ej2-react-grids';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { sensorData, SensorRecord } from './data';
import { SampleBase } from '../common/sample-base';
import './flash-cell.css';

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

    cells.slice(0, 8).forEach((cell) => {
        const record = currentRows[cell.rowIndex];
        const currentValue = record[cell.field];
        const direction = getRandomIndex(2) === 0 ? -1 : 1;
        let updatedValue: number;
        if (cell.field === 'Humidity') {
            updatedValue = Math.max(0, Math.min(100, currentValue + (3 * direction)));
        } else if (cell.field === 'SignalStrength') {
            updatedValue = currentValue + (5 * direction);
        } else {
            const delta = parseFloat((((getRandomIndex(150) + 1) / 100) * direction).toFixed(2));
            updatedValue = parseFloat((currentValue + delta).toFixed(2));
        }
        grid.setCellValue(record.SensorID, cell.field, updatedValue);
    });
}

export class FlashCell extends SampleBase<{}, { isEditing: boolean }> {
    public state = { isEditing: false };
    public grid: GridComponent | null = null;
    private randomSeed = { current: 2026 };
    public pageSettings: PageSettingsModel = { pageSize: 20, pageCount: 7 };
    public highlightSettings = { flashDuration: 300, fadeDuration: 800 };
    public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' };
    public toolbar: string[] = ['Add', 'Delete', 'Update', 'Cancel'];

    public flashSingleCell(): void {
        this.grid?.flashCells({
            rowNodes: [1],
            columns: ['Pressure'],
            highlightSettings: { flashDuration: 400, fadeDuration: 900 }
        });
    }

    public flashMultipleRows(): void {
        this.grid?.flashCells({
            rowNodes: [1, 4],
            highlightSettings: { flashDuration: 500, fadeDuration: 1000 }
        });
    }

    public flashMultipleColumns(): void {
        this.grid?.flashCells({
            columns: ['Voltage', 'Current'],
            highlightSettings: { flashDuration: 500, fadeDuration: 1000 }
        });
    }

    public flashRandomCells(): void {
        if (this.grid) {
            updateRandomCells(this.grid, this.randomSeed);
        }
    }

    private onActionComplete(args: { requestType?: string }): void {
        if (args.requestType === 'beginEdit' || args.requestType === 'add') {
            this.setState({ isEditing: true });
        } else if (args.requestType === 'save' || args.requestType === 'cancel') {
            this.setState({ isEditing: false });
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='flash-cell-sample__buttons'>
                        <ButtonComponent cssClass='e-primary' onClick={this.flashSingleCell.bind(this)} disabled={this.state.isEditing}>Flash Cell (SEN-1002)</ButtonComponent>
                        <ButtonComponent cssClass='e-primary' onClick={this.flashMultipleRows.bind(this)} disabled={this.state.isEditing}>Flash Rows (SEN-1002 &amp; SEN-1005)</ButtonComponent>
                        <ButtonComponent cssClass='e-primary' onClick={this.flashMultipleColumns.bind(this)} disabled={this.state.isEditing}>Flash Columns (Voltage &amp; Current)</ButtonComponent>
                        <ButtonComponent cssClass='e-primary' onClick={this.flashRandomCells.bind(this)} disabled={this.state.isEditing}>Update Random Values</ButtonComponent>
                    </div>
                    <GridComponent
                        id='FlashCell'
                        ref={(grid) => { this.grid = grid; }}
                        dataSource={sensorData}
                        enableHighlightOnDataChange={true}
                        highlightSettings={this.highlightSettings}
                        editSettings={this.editSettings}
                        toolbar={this.toolbar}
                        allowPaging={true}
                        pageSettings={this.pageSettings}
                        actionComplete={this.onActionComplete.bind(this)}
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
                        <Inject services={[Highlight, Edit, Page, Toolbar]} />
                    </GridComponent>
                </div>
                <div id='action-description'>
                    <p>This sample demonstrates the Flash cell feature in the grid, which helps users quickly identify data changes through visual highlighting effects. It supports both automatic flashing for cell value updates and programmatic flashing of specific cells, rows, or columns.</p>
                </div>
                <div id='description'>
                    <p>
                        Flash cell is enabled by setting the <code><a target="_blank" className="code"
                            href="https://ej2.syncfusion.com/react/documentation/api/grid/#enablehighlightondatachange">enableHighlightOnDataChange</a></code>  property to <code>true</code>. The flash animation can be customized using the 
                        <code><a target="_blank" className="code"
                            href="https://ej2.syncfusion.com/react/documentation/api/grid/#highlightsettings">highlightSettings</a></code> property, which allows you to configure the flash and fade durations applied to highlighted cells.
                    </p>

                    <p>
                        The "Flash Cell", "Flash Rows", and
                        "Flash Columns" buttons demonstrate programmatic flashing using the <code><a target="_blank" className="code"
                            href="https://ej2.syncfusion.com/react/documentation/api/grid/#flashcells">flashCells</a></code> method. These actions can be used to draw attention to specific cells, rows, or columns without modifying the underlying data.
                    </p>

                    <p>
                        The "Update Random Values" button updates multiple values using the <code>setCellValue</code> method. When a value changes, the Data Grid automatically highlights the affected cells, making it easy to identify updates and track changing data within the current view.
                        Cell editing is also enabled, allowing users to update values directly in the Data Grid and observe the highlighting behavior.
                    </p>
                    <p><strong>Injecting Module:</strong></p>
                    <p>
                        Features of the Data Grid component are organized into individual, feature-specific modules. To enable cell highlighting, editing, paging, and toolbar actions, inject the <code>Highlight</code>, <code>Edit</code>, <code>Page</code>, and <code>Toolbar</code> modules into the Data Grid component.
                    </p>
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

export default FlashCell;
