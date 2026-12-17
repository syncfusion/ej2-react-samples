import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Sort, Inject, FilterSettingsModel, Filter, SearchSettingsModel } from '@syncfusion/ej2-react-grids';
import { categoryData } from './data';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';
import { ChangeEventArgs, DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';

export class Searching extends SampleBase<{}, {}> {
    public grid: GridComponent;
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    public toolbarOptions: any = ['Search'];
    public searchModes: { Id: string; type: string }[] = [
        { Id: 'Default', type: 'Default' },
        { Id: 'Immediate', type: 'Immediate' }
    ];
    public searchModeFields: Object = { text: 'type', value: 'Id' };
    public onSearchModeChange(e: ChangeEventArgs): void {
        const mode = e.value as string;
        const searchSettings: SearchSettingsModel = mode === 'Immediate'
            ? { ...this.grid.searchSettings, mode: 'Immediate', immediateModeDelay: 1500 }
            : { ...this.grid.searchSettings, mode: 'Default' };
        this.grid.searchSettings = searchSettings;
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section row'>
                    <div style={{ display: 'flex', alignItems: 'center', padding: '16px 0' }}>
                        <label htmlFor='searchMode' style={{ marginRight: '12px', fontSize: '14px', fontWeight: 500 }}>Search Mode:</label>
                        <DropDownListComponent id='searchMode' dataSource={this.searchModes} value='Default' fields={this.searchModeFields} change={this.onSearchModeChange.bind(this)} width='200px' />
                    </div>
                    <GridComponent ref={g => this.grid = g} dataSource={categoryData} toolbar={this.toolbarOptions} allowSorting={true} allowFiltering={true} filterSettings={this.filterSettings} allowPaging={true} pageSettings={{ pageSize: 10, pageCount: 5 }} >
                        <ColumnsDirective>
                            <ColumnDirective field='CategoryName' headerText='Category Name' width='170'></ColumnDirective>
                            <ColumnDirective field='ProductName' headerText='Product Name' width='150'></ColumnDirective>
                            <ColumnDirective field='QuantityPerUnit' headerText='Quantity PerUnit' width='180' textAlign='Right' />
                            <ColumnDirective field='UnitsInStock' headerText='Units In Stock' width='150' textAlign='Right' />
                        </ColumnsDirective>
                        <Inject services={[Toolbar, Page, Sort, Filter]} />
                    </GridComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the Data Grid searching feature with different search modes. Use the dropdown to switch between "Default" and "Immediate" search modes while using the toolbar search box.
                    </p>
                </div>

                 <div id='description'>
                <p>
                    The Data Grid has an option to search its content using the <code><a target='_blank' className='code'
                        href='https://ej2.syncfusion.com/react/documentation/api/grid/#search'>
                        search</a></code> method with a search key as the parameter. It supports two search modes are:
                </p>
                <ul>
                    <li><strong>Default:</strong> Performs search when the search box loses focus or when you press "Enter".</li>
                    <li><strong>Immediate:</strong> Performs search on every keystroke in the toolbar search box with a delay of "1500ms".</li>
                </ul>
                    <p>In this demo, the Data Grid performs selection immediately or when the "Enter" key is pressed, based on the selected mode in the drop-down list.</p>
                    <p style={{ fontWeight: 500 }}><strong>Injecting Module:</strong></p>
                    <p>
                        Data Grid features are organized as individual modules to optimize application size and performance. To enable the toolbar search, inject the <code>Toolbar</code> module into the Data Grid component.
                    </p>
                    <p>
                        More information on the searching configuration can be found in this
                        <a target='_blank' href='https://ej2.syncfusion.com/react/documentation/api/grid/searchSettingsModel/'> documentation section</a>.
                    </p>
                    <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                        <a target="_blank"
                            href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
                </div>
            </div>
        )
    }
}