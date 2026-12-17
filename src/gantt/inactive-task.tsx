import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, TaskFieldsModel, EditSettingsModel, SplitterSettingsModel, LabelSettingsModel, Edit, Selection, InactiveTask } from '@syncfusion/ej2-react-gantt';
import { inActiveTaskData } from './data';
import { SampleBase } from '../common/sample-base';

export class InactiveTaskSample extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentId',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    inactiveState: 'inActive'
  };
  public editSettings: EditSettingsModel = {
    allowEditing: true,
    allowAdding: true
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public labelSettings: LabelSettingsModel = {
    rightLabel: 'TaskName'
  };
  public projectStartDate: Date = new Date('03/30/2025');
  public projectEndDate: Date = new Date('05/04/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='InactiveTask' dataSource={inActiveTaskData}
            height='650px' rowHeight={46} taskbarHeight={25} treeColumnIndex={1} taskFields={this.taskFields}
            editSettings={this.editSettings} splitterSettings={this.splitterSettings} labelSettings={this.labelSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' visible={false} />
              <ColumnDirective field='TaskName' headerText='Name' width='250' />
              <ColumnDirective field='inActive' headerText='Inactive Tasks' width='110' />
              <ColumnDirective field='StartDate' />
              <ColumnDirective field='EndDate' />
              <ColumnDirective field='Duration' />
              <ColumnDirective field='Predecessor' />
              <ColumnDirective field='Progress' />
            </ColumnsDirective>
            <Inject services={[Edit, Selection, InactiveTask]} />
          </GanttComponent>
        </div>
        <div id="action-description">
          <p>This sample demonstrates the Inactive Task feature in the Gantt Chart, showing how tasks can be retained in the project hierarchy while being excluded from scheduling calculations and project execution.</p>
        </div>
        <div id="description">
          <p>The Inactive Task feature enables tasks to remain in the project plan without participating in scheduling operations. To mark a task as inactive, map the <code>taskFields.inactiveState</code> property. Inactive tasks are visually distinguished from active tasks, making it easy to identify work items that are temporarily excluded from project execution while remaining visible in the project hierarchy.</p>
          <p>Gantt component features are segregated into individual feature-wise modules. To use editing feature, we need to inject the <code>Edit</code> into the <code>Inject Services</code> section.</p>
          <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
          <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
        </div>
      </div>
    );
  }
}
