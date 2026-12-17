import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Sort, Filter, Inject, FilterType } from '@syncfusion/ej2-react-grids';
import { updateSampleSection } from '../common/sample-base';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { Query, DataManager, UrlAdaptor } from '@syncfusion/ej2-data';

function FilterMenu() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const SAMPLE_CSS = `
    span.e-input-group.e-ddl[aria-controls="ddlelement_popups"],
    span.e-input-group.e-ddl[aria-controls="ddlelement"] {
        margin-right: 15px;
    }`;
    let checkBoxInstance: CheckBoxComponent;
    let immediateCheckBoxInstance: CheckBoxComponent;
    const hostUrl: string = 'https://services.syncfusion.com/react/production/';
    const data: DataManager = new DataManager({ url: hostUrl + 'api/UrlDataSource', adaptor: new UrlAdaptor  });
    const query: Query = new Query().addParams('dataCount', '10000');
    let gridInstance: GridComponent;
    const filterType: { [key: string]: Object }[] = [
        { text: 'Menu', value: 'Menu' },
        { text: 'Checkbox', value: 'CheckBox' },
        { text: 'Excel', value: 'Excel' },
    ];
    const filterSettings: any = { type: 'Menu' }
    const fields: Object = { text: 'text', value: 'value' };
    function onChange(sel: { itemData: { text: string, value: string } }): void {
        checkBoxInstance.checked = false;
        immediateCheckBoxInstance.checked = false;
        gridInstance.filterSettings.enableInfiniteScrolling = false;
        gridInstance.filterSettings.mode = 'Default';
        gridInstance.filterSettings.type = sel.itemData.value as FilterType;
        gridInstance.clearFiltering();
        if (gridInstance.filterSettings.type === 'Excel' || gridInstance.filterSettings.type === 'CheckBox') {
            checkBoxInstance.disabled = false;
            immediateCheckBoxInstance.disabled = false;
        } else {
            checkBoxInstance.disabled = true;
            immediateCheckBoxInstance.disabled = true;
        }
    }
    function checkboxOnChange(args: ChangeEventArgs): void {
        gridInstance.filterSettings.enableInfiniteScrolling = args.checked;
    }
    function immediateCheckboxOnChange(args: ChangeEventArgs): void {
        gridInstance.filterSettings.mode = args.checked ? 'Immediate' : 'Default';
    }
    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ padding: '14px', display: 'inline-block' }}>
                        <DropDownListComponent id="ddlelement" dataSource={filterType} fields={fields} change={onChange.bind(this)} index={0} popupHeight="150px" width="200px" />
                    </div>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <CheckBoxComponent ref={checkBox => checkBoxInstance = checkBox} label='Enable OnDemand ' labelPosition='Before' disabled={true} change={checkboxOnChange.bind(this)}></CheckBoxComponent> 
                        <CheckBoxComponent ref={checkBox => immediateCheckBoxInstance = checkBox} label='Enable Immediate Filter ' labelPosition='Before' disabled={true} change={immediateCheckboxOnChange.bind(this)}></CheckBoxComponent>
                    </div>
                    </div>
                </div>
                <GridComponent  dataSource={data} query={query} allowSorting={true} allowPaging={true} ref={grid => gridInstance = grid} pageSettings={{ pageSize: 10, pageCount: 5 }} allowFiltering={true} filterSettings={filterSettings} clipMode='EllipsisWithTooltip'>
                    <ColumnsDirective>
                        <ColumnDirective field='EmployeeID' headerText='Employee ID' width='120' textAlign='Right'></ColumnDirective>
                        <ColumnDirective field='Employees' headerText='Employee Name' width='150'></ColumnDirective>
                        <ColumnDirective field='Designation' headerText='Designation' width='130' textAlign='Right' />
                        <ColumnDirective field="JoinedDate" headerText="Joined Date" width="130" textAlign="Right" format="yMd" filter={{ dateRanges: { enablePresets: true } }} />
                        <ColumnDirective field="ContractDate" headerText="Contract Date" width="130" textAlign="Right" format="yMd" filter={{ dateRanges: { enablePresets: true } }} />
                        <ColumnDirective field='CurrentSalary' headerText='CurrentSalary' width='120' format='C2' textAlign='Right'/>
                    </ColumnsDirective>
                    <Inject services={[Filter, Page, Sort]} />
                </GridComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates the filtering capabilities of the Data Grid using multiple filter types. It shows how users can interact with different filtering options to refine and view data efficiently.
                </p>
            </div>

            <div id='description'>
                The filtering feature allows users to display only the matching records based on filter criteria. To enable filtering, set the <code><a target="_blank" className="code"
                    href="https://ej2.syncfusion.com/react/documentation/api/grid#allowfiltering">allowFiltering</a></code> property to <code>true</code>.
                The Data Grid supports the following filter types:
                <ul>
                    <li><code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/grid/filtering/filter-menu">Menu</a></code></li>
                    <li><code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/grid/filtering/excel-like-filter">CheckBox</a></code></li>
                    <li><code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/grid/filtering/excel-like-filter">Excel</a></code></li>
                </ul>
                <p>
                    These can be configured using the <code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/api/grid/filterSettings/#type">filterSettings.type</a></code> property. In this sample, the Menu filter is enabled by default, and you can switch to "CheckBox" or "Excel" filters using the dropdown.
                    When using "CheckBox" or "Excel" filters, the Data Grid provides two enhancements:
                </p>
                <ul>
                    <li><strong>On-demand loading (Performance)</strong> loads data only when needed, improving speed and efficiency with large datasets. This can be enabled by setting <code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/api/grid/filtersettings#enableinfinitescrolling">filterSettings.enableInfiniteScrolling</a></code> property to <code>true</code>.</li>
                    <li><strong>Immediate filtering (UI Experience)</strong> applies filters instantly as soon as you check or uncheck items, giving smoother interaction. This can be enabled by setting <code><a target="_blank" className="code"
                        href="https://ej2.syncfusion.com/react/documentation/api/grid/filterSettings/#mode">filterSettings.mode</a></code> property to <code>Immediate</code>.</li>
                </ul>
                <p>
                    The "Joined Date" and "Contract Date" columns are configured with date range filtering and
                    support the <code>Between</code> operator. Preset date ranges are enabled to help users quickly filter records using
                    commonly used date selections. The date range filter supports different <code>presetMode</code> options:
                </p>

                <ul>
                    <li><strong>Default</strong> - Displays the built-in preset date ranges.</li>
                    <li><strong>Custom</strong> - Displays custom preset date ranges.</li>
                    <li><strong>Both</strong> - Displays both built-in and custom preset date ranges.</li>
                </ul>

                <p>
                    In this sample, the <code>Default</code> preset mode is used for the "Joined Date" and "Contract Date" columns,
                    allowing users to quickly filter records using predefined date ranges.
                </p>
                <p>
                    <strong>Injecting Module:</strong>
                </p>
                <p>
                    Features of the Data Grid component are organized into individual, feature-specific modules. To use filtering functionality, inject the required modules <code>Filter</code> into the <code>services</code>.
                </p>
                <p>
                    More information on the filter configuration can be found in the
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/grid/#filtersettings"> documentation section</a>.
                </p>
                <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                    <a target="_blank"
                        href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
            </div>
        </div>
    )
}
export default FilterMenu;
