import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, TaskFieldsModel, EditSettingsModel, ProgressLineSettingsModel, LabelSettingsModel, SplitterSettingsModel, Edit, Selection, ProgressLine } from '@syncfusion/ej2-react-gantt';
import { progressLineData } from './data';
import { SampleBase } from '../common/sample-base';

export class ProgressLineChart extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentID',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    milestone: 'Milestone',
    dependency: 'Predecessor'
  };
  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  public progressLine: ProgressLineSettingsModel = {
    statusDate: new Date('06/16/2026')
  };
  public labelSettings: LabelSettingsModel = {
    taskLabel: '${Progress}%'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public projectStartDate: Date = new Date('05/31/2026');
  public projectEndDate: Date = new Date('08/01/2026');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='ProgressLine' dataSource={progressLineData}
            height='650px' rowHeight={46} taskbarHeight={25} treeColumnIndex={1} taskFields={this.taskFields}
            editSettings={this.editSettings} progressLine={this.progressLine} labelSettings={this.labelSettings}
            splitterSettings={this.splitterSettings} projectStartDate={this.projectStartDate}
            projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' />
              <ColumnDirective field='TaskName' headerText='Name' width='260' />
              <ColumnDirective field='StartDate' />
              <ColumnDirective field='Duration' />
              <ColumnDirective field='Predecessor' />
              <ColumnDirective field='Progress' />
            </ColumnsDirective>
            <Inject services={[Edit, Selection, ProgressLine]} />
          </GanttComponent>
        </div>
        <div id="action-description">
          <p>This sample demonstrates the progress line feature to visualize project progress against the scheduled timeline in a Gantt Chart.</p>
        </div>
        <div id="description">
          <p>The Progress Line feature provides a graphical representation of project execution status by displaying a continuous line based on task progress across the Gantt chart. It helps project managers compare planned schedules with actual progress and quickly identify tasks that are completed, delayed, or in progress. The feature supports visual tracking of project status, enabling better monitoring and decision-making throughout the project lifecycle.</p>
          <p>In this sample, the progressLine property is used to configure the progress line visualization. The <code>progressLine.statusDate</code> property defines the reference date from which the progress line is rendered, helping evaluate project status at a specific point in time.</p>
          <p>The appearance of the progress line can be customized using the <code>progressLine.lineColor</code> and <code>progressLine.lineWidth</code> properties, which control the color and thickness of the line respectively.</p>
          <p>Gantt component features are segregated into individual feature-wise modules. To use editing, selection, and progress line features, we need to inject the <code>Edit</code>, <code>Selection</code>, and <code>ProgressLine</code> into the <code>Inject Services</code> section.</p>
          <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
          <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
        </div>
      </div>
    );
  }
}
