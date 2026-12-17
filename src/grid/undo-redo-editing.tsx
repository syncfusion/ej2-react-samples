import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  GridComponent, ColumnsDirective, ColumnDirective, Edit, Toolbar, Page, Inject, Sort, FilterSettingsModel, Filter, EditSettingsModel
} from '@syncfusion/ej2-react-grids';
import { shipmentDetails } from './data';
import { SampleBase } from '../common/sample-base';

export class UndoRedoEdit extends SampleBase<{}, {}> {
  public toolbarOptions: any = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Undo', 'Redo'];
  public filterSettings: FilterSettingsModel = { type: 'CheckBox' };
  public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell', enableUndoRedo: true };

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GridComponent id="UndoRedoEdit" dataSource={shipmentDetails} allowSorting={true} toolbar={this.toolbarOptions} allowPaging={true} editSettings={this.editSettings} allowFiltering={true}
            filterSettings={this.filterSettings}>
            <ColumnsDirective>
              <ColumnDirective field="ShipmentID" headerText="Shipment ID" width="130" isPrimaryKey={true} validationRules={{ required: true }} />
              <ColumnDirective field="ItemDescription" headerText="Item" width="120" />
              <ColumnDirective field="Quantity" headerText="Quantity" width="110" editType="numericedit" textAlign="Right" validationRules={{ required: true, min: 1 }} />
              <ColumnDirective field="Date" headerText="Shipped Date" width="130" type="date" editType="datepickeredit" format="yMd" textAlign="Right" />
              <ColumnDirective field="Status" headerText="Status" width="120" />
              <ColumnDirective field="WarehouseLocation" headerText="Location" width="140" />
            </ColumnsDirective>
            <Inject services={[Page, Toolbar, Edit, Sort, Filter]} />
          </GridComponent>

          <div id="action-description">
            <p>This sample demonstrates the Data Grid Undo and Redo Editing feature. It enables efficient data editing by allowing users to undo or redo edit, add, and delete operations, helping maintain data accuracy and consistency.</p>
          </div>
          <div id="description">
          <p>
            The Data Grid keeps a history of edit operations so that changes can be reverted or reapplied. To enable it, set the <code>
              <a target="_blank" className="code" href="https://ej2.syncfusion.com/react/documentation/api/grid/editSettings/#enableundoredo">editSettings.enableUndoRedo</a></code> property to <code>true</code> and add the <code>Undo</code> and <code>Redo</code> items 
              to the <code><a target="_blank" className="code" href="https://ej2.syncfusion.com/react/documentation/api/grid/#toolbar">toolbar</a></code>.
            Every cell change, added record and deleted record can then be undone and redone.
          </p>
          <p>The following keyboard shortcuts are supported:</p>
          <ul>
            <li><code>Ctrl + Z</code> - undo the last edit action.</li>
            <li><code>Ctrl + Y</code> - redo the last undone edit action.</li>
          </ul>
            <p>
              <strong>Injecting Module:</strong>
            </p>
            <p>
              Features of the Data Grid component are organized into individual, feature-specific modules. To use the editing and toolbar functionality, 
              inject the required modules <code>Edit</code> and <code>Toolbar</code> into the <code>services</code>.
            </p>
            <p>
              More information on the undo and redo feature configuration can be found in this 
              <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/grid/editing"> documentation section</a>.
            </p>
            <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
              <a target="_blank"
                href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
          </div>
        </div>
      </div>
    )
  }
}