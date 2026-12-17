import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject, Sort, Filter, Group, Reorder, Edit,
    Aggregate, Toolbar, ColumnChooser, SideBar, FilterSettingsModel, EditSettingsModel, ToolbarItems
} from '@syncfusion/ej2-react-grids';
import { SalesOrder, salesOrderData, salesOrderRegions } from './data';
import { SampleBase } from '../common/sample-base';
import './sidebar-toolpanel.css';

export class SidebarToolpanel extends SampleBase<{}, {}> {
    public data: SalesOrder[] = salesOrderData.map((order: SalesOrder) => ({ ...order }));
    public filterSettings: FilterSettingsModel = { type: 'CheckBox' };
    public editSettings: EditSettingsModel = { allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Normal' };
    public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];

    public summaryTemplate = (): string => {
        const data: SalesOrder[] = this.data;
        const revenue: number = data.reduce((sum: number, order: SalesOrder) => sum + order.Amount, 0);
        const rows: string = salesOrderRegions.map((region: string) => {
            const total: number = data.filter((order: SalesOrder) => order.Region === region)
                .reduce((sum: number, order: SalesOrder) => sum + order.Amount, 0);
            return '<li><span>' + region + '</span><b>$' + total.toFixed(2) + '</b></li>';
        }).join('');
        return '<div class="toolpanel-summary">' +
            '<h4>Sales summary</h4>' +
            '<div class="summary-card"><span>Total orders</span><b>' + data.length + '</b></div>' +
            '<div class="summary-card"><span>Total revenue</span><b>$' + revenue.toFixed(2) + '</b></div>' +
            '<h4>Revenue by region</h4>' +
            '<ul>' + rows + '</ul></div>';
    };
    public toolPanelSettings: Object = {
        toolPanels: [
            'Columns', 'Filters', 'Edit',
            { id: 'summary', type: 'Custom', headerText: 'Summary', tooltip: 'Sales summary', template: this.summaryTemplate }
        ]
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='content-wrapper'>
                        <GridComponent id='SidebarToolpanelGrid' dataSource={this.data} height={400} enableToolPanel={true} toolPanelSettings={this.toolPanelSettings} allowSorting={true} allowFiltering={true}
                            filterSettings={this.filterSettings} allowGrouping={true} allowReordering={true} showColumnChooser={true} columnChooserSettings={{ mode: 'Immediate', allowReordering: true }} editSettings={this.editSettings} toolbar={this.toolbar}>
                            <ColumnsDirective>
                                <ColumnDirective field='OrderID' headerText='Order ID' width={120} textAlign='Right' isPrimaryKey={true} showInColumnChooser={false} editType='numericedit' validationRules={{ required: true }} />
                                <ColumnDirective field='CustomerName' headerText='Customer' width={150} validationRules={{ required: true }} />
                                <ColumnDirective field='Region' headerText='Region' width={150} editType='dropdownedit' validationRules={{ required: true }} />
                                <ColumnDirective field='Category' headerText='Category' width={160} editType='dropdownedit' validationRules={{ required: true }} />
                                <ColumnDirective field='OrderDate' headerText='Order Date' width={150} type='date' format='yMd' textAlign='Right' editType='datepickeredit' />
                                <ColumnDirective field='Quantity' headerText='Quantity' width={110} textAlign='Right' editType='numericedit' validationRules={{ required: true, min: 1 }} />
                                <ColumnDirective field='Amount' headerText='Amount' width={130} format='C2' textAlign='Right' editType='numericedit' validationRules={{ required: true, min: 0 }} />
                                <ColumnDirective field='Status' headerText='Status' width={130} editType='dropdownedit' />
                                <ColumnDirective field='PaymentMethod' headerText='Payment Method' width={150} editType='dropdownedit' />
                            </ColumnsDirective>
                            <Inject services={[Sort, Filter, Group, Reorder, Edit, Aggregate, Toolbar, ColumnChooser, SideBar]} />
                        </GridComponent>
                    </div>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates the Data Grid sidebar tool panel feature. It provides a collapsible side panel along the right edge of the Data Grid to manage columns, apply filters, edit records, and view a custom summary without leaving the view.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The Data Grid includes a built-in Sidebar Tool Panel for configuring and interacting with Data Grid records directly from a side panel. To enable it, set 
                        <code><a target='_blank' className='code' href='https://ej2.syncfusion.com/react/documentation/api/grid/#enabletoolpanel'>enableToolPanel</a></code> 
                        to <code>true</code>, and define the available panels using 
                        <code><a target='_blank' className='code' href='https://ej2.syncfusion.com/react/documentation/api/grid/#toolpanelsettings'>toolPanelSettings</a></code>.
                    </p>
                    <p>
                        This demo showcases the built-in <code>Columns</code>, <code>Filters</code>, and <code>Edit</code> panels alongside a custom <code>Summary</code> panel rendered through a template callback.
                    </p>
                    <p style={{ fontWeight: 500 }}><strong>Injecting Module:</strong></p>
                    <p>
                        Data Grid component features are segregated into individual feature-wise modules. To enable the Sidebar Tool Panel, inject the <code>SideBar</code> module into the Data Grid component.
                    </p>
                    <p>
                        Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our <a target='_blank' href='https://www.syncfusion.com/react-components/react-data-grid'>React Data Grid component</a> page.
                    </p>
                </div>
            </div>
        );
    }
}
