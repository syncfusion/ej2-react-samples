import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Page, Filter, Inject, Sort, Selection, StatusBar, FilterSettingsModel, SelectionSettingsModel, StatusBarSettingsModel
} from '@syncfusion/ej2-react-grids';
import { bookingData } from './data';
import { SampleBase } from '../common/sample-base';

export class StatusBarSample extends SampleBase<{}, {}> {
    public filterSettings: FilterSettingsModel = {
        type: 'Excel',
        columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
    };
    public selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Row', checkboxOnly: true };
    public statusBarSettings: StatusBarSettingsModel = {
        items: [
            { key: 'totalRows', type: 'TotalRowCount' },
            { key: 'filteredRows', type: 'FilteredRowCount', position: 'Right' },
            { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
        ]
    };
    private isInitial: boolean = true;
    private grid: GridComponent | null = null;

    public dataBound(): void {
        if (this.isInitial && this.grid) {
            this.grid.selectRows([0, 2, 5]);
            this.isInitial = false;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent dataSource={bookingData} ref={grid => this.grid = grid} dataBound={this.dataBound.bind(this)}
                        allowFiltering={true} filterSettings={this.filterSettings}
                        allowSorting={true} allowSelection={true} selectionSettings={this.selectionSettings}
                        enableStatusBar={true} statusBarSettings={this.statusBarSettings} height='400px' clipMode='EllipsisWithTooltip' pageSettings={{ pageSize: 50 }}>
                        <ColumnsDirective>
                            <ColumnDirective type='checkbox' width='50'></ColumnDirective>
                            <ColumnDirective field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='160'></ColumnDirective>
                            <ColumnDirective field='PropertyArea' headerText='Property Area' width='140' clipMode='EllipsisWithTooltip'></ColumnDirective>
                            <ColumnDirective field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Location' headerText='Location' width='140'></ColumnDirective>
                            <ColumnDirective field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='PaymentStatus' headerText='Payment Status' width='140'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Filter, Selection, Page, Sort, StatusBar]} />
                    </GridComponent>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Data Grid Status Bar feature. The Status Bar displays live summary information such as total records, filtered records, selected rows, aggregate values, and custom messages, helping users quickly understand the current state of the Data Grid.</p>
                </div>
                <div id='description'>
                    <p>Status Bar information is automatically updated as data is filtered, selected, or modified. Enable the feature using the <code>enableStatusBar</code> property and configure status bar panels through <code>statusBarSettings.items</code>.</p>
                    <p><strong>Injecting Module:</strong></p>
                    <p>
                        Data Grid features are segregated into individual feature-wise modules. To use the status bar feature, inject the <code>StatusBar</code> module into the <code>services</code>.
                    </p>
                    <p>More information on the status bar can be found in the <a target='_blank' href='https://help.syncfusion.com/react/documentation/grid/status-bar'>documentation section</a>.</p>
                    <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                        <a target='_blank' href='https://www.syncfusion.com/react-components/react-data-grid'> React Data Grid component</a> page.</p>
                </div>
            </div>
        );
    }
}