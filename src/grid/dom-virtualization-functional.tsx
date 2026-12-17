import * as React from 'react';
import {
  GridComponent, ColumnsDirective, ColumnDirective,
  Inject, Sort, Filter, Selection, VirtualScroll, DomVirtualization
} from '@syncfusion/ej2-react-grids';

import { DataManager, Query, UrlAdaptor } from '@syncfusion/ej2-data';
import { updateSampleSection } from '../common/sample-base';
import './dom-virtualization.css';

const avatarColors = [
  'avatar-red', 'avatar-blue', 'avatar-green', 'avatar-orange', 'avatar-purple'
];

function getInitials(name: string) {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

function getAvatarClass(name: string) {
  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum += name.charCodeAt(i);
  }
  return avatarColors[sum % avatarColors.length];
}

const empAvatarTemplate = (props: any) => {
  return (
    <div className="customer-details">
      <div className={`customer-avatar ${getAvatarClass(props.Employees)}`}>
        {getInitials(props.Employees)}
      </div>

      <div className="customer-info">
        <p className="customer-name">{props.Employees}</p>
        <p className="customer-email">{props.Mail}</p>
      </div>
    </div>
  );
};

const statusTemplate = (props: any) => {
  const active = props.Status === 'Active';

  return (
    <div className={`statustemp ${active ? 'e-activecolor' : 'e-inactivecolor'}`}>
      <span className={`statustxt ${active ? 'e-activecolor' : 'e-inactivecolor'}`}>
        {props.Status}
      </span>
    </div>
  );
};


const data = new DataManager({
  url: "https://services.syncfusion.com/react/production/api/UrlDataSource",
  adaptor: new UrlAdaptor()
});

const query = new Query().addParams('dataCount', '100000');

function DOMVirtualGrid() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GridComponent
          id="DOMVirtualGrid"
          dataSource={data}
          query={query}
          height={400}
          rowHeight={50}
          enableVirtualization={true}
          enableDomVirtualization={true}
          pageSettings={{ pageSize: 100 }}
          domVirtualizationSettings={{ rowBuffer: 10, columnBuffer: 5, virtualDomType: 'Both' }}
          clipMode='EllipsisWithTooltip'
          allowSorting={true}
          allowFiltering={true}
          allowSelection={true}
          filterSettings={{ type: 'CheckBox' }}
        >
          <ColumnsDirective>
            <ColumnDirective field='EmployeeID' headerText='Employee ID' width='150' isPrimaryKey={true} textAlign='Right'></ColumnDirective>
            <ColumnDirective field='Employees' headerText='Employee Name' width='260' template={empAvatarTemplate}></ColumnDirective>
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

          <Inject services={[Sort, Filter, Selection, VirtualScroll, DomVirtualization]} />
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
export default DOMVirtualGrid;