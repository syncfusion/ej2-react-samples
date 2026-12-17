import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
    GridComponent, ColumnsDirective, ColumnDirective,
    Filter, Inject,
    VirtualScroll, DomVirtualization, Sort,
} from '@syncfusion/ej2-react-grids';

import { SampleBase } from '../common/sample-base';
import { Query, DataManager, UrlAdaptor } from '@syncfusion/ej2-data';
import './dom-virtualization.css';

function statusTemplate(props: any): any {
    return (
        <div>
            {props.Status === "Active" ?
                <div className="statustemp e-activecolor">
                    <span className="statustxt e-activecolor">{props.Status}</span>
                </div>
                :
                <div className="statustemp e-inactivecolor">
                    <span className="statustxt e-inactivecolor">{props.Status}</span>
                </div>}
        </div>
    );
}

function empTemplate(props: any): any {
    return (
        <div>
            <div className="empimg">
                <span className={`e-userimg ${props.EmployeeImg === 'usermale' ? 'sf-icon-Male' : 'sf-icon-FeMale'}`} />
            </div>
            <span id="Emptext">{props.Employees}</span>
        </div>
    );
}


export class DOMVirtualGrid extends SampleBase<{}, {}> {

    public gridInstance: GridComponent;
    public isDataChanged = true;
    public stTime: any;
    public hostUrl: string = 'https://services.syncfusion.com/react/production/';
    public data: DataManager = new DataManager({
        url: this.hostUrl + 'api/UrlDataSource',
        adaptor: new UrlAdaptor()
    });

    public query: Query = new Query().addParams('dataCount', '100000');

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent
                        id="DOMVirtualGrid"
                        dataSource={this.data}
                        query={this.query}
                        height="400"
                        rowHeight={40}
                        enableVirtualization={true}
                        enableDomVirtualization={true}
                        domVirtualizationSettings={{ rowBuffer: 10, columnBuffer: 5, virtualDomType: 'Both' }}
                        allowFiltering={true}
                        allowSorting={true}
                        allowSelection={true}
                        clipMode='EllipsisWithTooltip'
                        filterSettings={{ type: 'CheckBox' }}
                        ref={(g) => this.gridInstance = g}
                    >
                        <ColumnsDirective>
                            <ColumnDirective field='EmployeeID' headerText='Employee ID' width='150' isPrimaryKey={true} textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Employees' headerText='Employee Name' width='260' template={empTemplate}></ColumnDirective>
                            <ColumnDirective field='Designation' headerText='Designation' width='170'></ColumnDirective>
                            <ColumnDirective field='Status' headerText='Status' width='150' template={statusTemplate}></ColumnDirective>
                            <ColumnDirective field='CurrentSalary' headerText='Current Salary' width='160' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Location' headerText='Location' width='160'></ColumnDirective>
                            <ColumnDirective field='Address' headerText='Address' width='240'></ColumnDirective>
                            <ColumnDirective field='Department' headerText='Department' width='160'></ColumnDirective>
                            <ColumnDirective field='Phone' headerText='Phone' width='150'></ColumnDirective>
                            <ColumnDirective field='Experience' headerText='Experience' textAlign='Right' width='130'></ColumnDirective>
                            <ColumnDirective field='Project' headerText='Project' width='180'></ColumnDirective>
                            <ColumnDirective field='Manager' headerText='Manager' width='170'></ColumnDirective>
                            <ColumnDirective field='Team' headerText='Team' width='150'></ColumnDirective>
                            <ColumnDirective field='Shift' headerText='Shift' width='130'></ColumnDirective>
                            <ColumnDirective field='WorkMode' headerText='Work Mode' width='140'></ColumnDirective>
                            <ColumnDirective field='Bonus' headerText='Bonus' format='C2' textAlign='Right' width='140'></ColumnDirective>
                            <ColumnDirective field='PerformanceScore' headerText='Performance' textAlign='Right' width='170'></ColumnDirective>
                            <ColumnDirective field='Skills' headerText='Skills' width='200'></ColumnDirective>
                            <ColumnDirective field='Certification' headerText='Certification' width='180'></ColumnDirective>
                            <ColumnDirective field='Language' headerText='Language' width='140'></ColumnDirective>
                            <ColumnDirective field='CountryCode' headerText='Country Code' width='140'></ColumnDirective>
                            <ColumnDirective field='PostalCode' headerText='Postal Code' width='140'></ColumnDirective>
                            <ColumnDirective field='City' headerText='City' width='150'></ColumnDirective>
                            <ColumnDirective field='State' headerText='State' width='150'></ColumnDirective>
                            <ColumnDirective field='EmploymentType' headerText='Employee Type' width='160'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Filter, VirtualScroll, DomVirtualization, Sort]} />

                    </GridComponent>
                </div>
                <div id="action-description">
                    <p>This demo showcases the DOM Virtualization feature in the Data Grid, enabling efficient handling of large datasets with many columns. Instead of rendering all rows and columns at once, the Data Grid displays only the rows and columns visible within the viewport, ensuring smooth scrolling and responsive performance.</p>
                </div>
                <div id='description'>
                    <p>
                        DOM virtualization renders only visible rows and columns, adding or removing them during vertical or horizontal scrolling. The <code>rowBuffer</code> and <code>columnBuffer</code> settings control how many extra rows and columns are rendered beyond the viewport, reducing DOM size and improving performance for large datasets.
                    </p>
                    <p>
                        Enable DOM virtualization with <code>enableDomVirtualization</code> and choose rows, columns, or <code>Both</code> using <code>virtualDomType</code> in <code>domVirtualizationSettings</code>. This demo virtualizes both dimensions across 100,000 records and 25 columns, with row virtualization enabled through <code>enableVirtualization</code>.
                    </p>
                    <p>
                        <strong>Injecting Module:</strong>
                    </p>
                    <p>
                        Features of the Data Grid component are organized into individual, feature-specific modules. To use DOM virtualization, inject the required modules <code>DomVirtualization</code> into the <code>services</code>.
                    </p>
                    <p>
                        More information on DOM virtualization can be found in this
                        <a target="_blank" aria-label="API link for documentation"
                            href="https://ej2.syncfusion.com/react/documentation/grid/getting-started"> documentation section</a>.
                    </p>
                    <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                        <a target="_blank"
                            href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
                </div>
            </div>

        );
    }
}
