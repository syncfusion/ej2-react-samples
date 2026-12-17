import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Selection, Sort, Filter } from '@syncfusion/ej2-react-grids';
import { ticketdata } from './data';
import { SampleBase } from '../common/sample-base';

export class PreventDeselection extends SampleBase<{}, {}> {
    public selectionSettings: Object = { type: 'Multiple' };
    public gridInstance: GridComponent;
    private isInitialSelectionDone: boolean = false;
    private initialSelectedRows: number[] = ticketdata.reduce<number[]>((rowIndexes: number[], data: Object, index: number) => {
        if ((data as { Priority?: string }).Priority === 'Urgent') {
            rowIndexes.push(index);
        }
        return rowIndexes;
    }, []);

    public dataBound(): void {
        if (!this.isInitialSelectionDone) {
            this.isInitialSelectionDone = true;
            this.gridInstance.selectRows(this.initialSelectedRows);
        }
    }

    public isRowNonDeselectable(data: Object): boolean {
        const priority = (data as { Priority?: string }).Priority;
        return priority === 'Urgent';
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent id="PreventDeselectionGrid" dataSource={ticketdata} ref={grid => this.gridInstance = grid} dataBound={this.dataBound.bind(this)} height={350} allowSelection={true}
                        allowSorting={true} allowFiltering={true} filterSettings={{ type: 'Excel' }} selectionSettings={this.selectionSettings}
                        isRowNonDeselectable={this.isRowNonDeselectable.bind(this)}>
                        <ColumnsDirective>
                            <ColumnDirective type='checkbox' width='50'></ColumnDirective>
                            <ColumnDirective field='TicketID' headerText='Ticket ID' width='120' textAlign='Right' isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='Title' headerText='Title' width='220'></ColumnDirective>
                            <ColumnDirective field='Priority' headerText='Priority' width='120'></ColumnDirective>
                            <ColumnDirective field='Assignee' headerText='Assignee' width='150'></ColumnDirective>
                            <ColumnDirective field='Category' headerText='Category' width='130'></ColumnDirective>
                            <ColumnDirective field='Status' headerText='Status' width='130'></ColumnDirective>
                            <ColumnDirective field='TypeofRequest' headerText='Type of Request' width='160'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Selection, Sort, Filter]} />
                    </GridComponent>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to maintain selection for specific rows in the grid using checkbox selection. These rows are retained in the selected state and cannot be removed from the current selection.</p>
                </div>
                <div id="description">
                    <p>This demo uses the <code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/api/grid/#isrownondeselectable">isRowNonDeselectable</a></code> callback to control row deselection. The callback checks each selected row and determines whether deselection is allowed. In this example, rows with an "Urgent" priority remain selected to ensure that priority records are always included.</p>
                    <p>More information on preventing row deselection can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/grid/selection/row-selection"> documentation section</a>.</p>
                    <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                        <a target="_blank"
                            href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
                </div>
            </div>
        );
    }
}