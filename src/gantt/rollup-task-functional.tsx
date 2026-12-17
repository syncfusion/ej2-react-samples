import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, TaskFieldsModel, SplitterSettingsModel, LabelSettingsModel } from '@syncfusion/ej2-react-gantt';
import { rollupTaskData } from './data';
import { updateSampleSection } from '../common/sample-base';

const RollupTask = () => {
  useEffect(() => {
    updateSampleSection();
  }, []);
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentID',
    startDate: 'StartDate',
    duration: 'Duration',
    dependency: 'Predecessor',
    progress: 'Progress',
    milestone: 'Milestone',
    isRollup: 'isRollup',
    expandState: 'isExpanded'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  const labelSettings: LabelSettingsModel = {
    taskLabel: '${Progress}%',
    rightLabel: 'TaskName'
  };
  const projectStartDate: Date = new Date('03/01/2026');
  const projectEndDate: Date = new Date('03/31/2026');
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='RollupTask' dataSource={rollupTaskData}
          height='650px' rowHeight={50} taskbarHeight={25} showRollups={true} treeColumnIndex={1}
          taskFields={taskFields} splitterSettings={splitterSettings} labelSettings={labelSettings}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width='80' />
            <ColumnDirective field='TaskName' headerText='Name' width='250' />
            <ColumnDirective field='isRollup' headerText='Rollup' width='80' />
            <ColumnDirective field='StartDate' />
            <ColumnDirective field='Duration' />
          </ColumnsDirective>
        </GanttComponent>
      </div>
      <div id="action-description">
        <p>This sample demonstrates the Rollup Tasks feature in Gantt Chart, which displays child tasks and milestones on their parent task, whether the parent is expanded or collapsed. By providing a summarized view of underlying activities directly on the parent taskbar, users can efficiently review project schedules, track key milestones, and analyze task timelines without expanding the task hierarchy.</p>
      </div>
      <div id="description">
        <p>The Rollup Tasks feature provides a consolidated view of project schedules by displaying selected child tasks and milestones directly on their parent tasks. This enables users to quickly review important project activities and milestone timelines while reducing the need to expand and navigate through multiple hierarchy levels.</p>
        <p>In this sample, rollup rendering is enabled by setting the <code>showRollups</code> property to <code>true</code>. The <code>isRollup</code> task field is mapped to identify the child tasks and milestones that should be rendered on their respective parent tasks. The sample also demonstrates rollup rendering for both expanded and collapsed parent tasks, enabling users to visualize key child task schedules and milestone information while preserving the project hierarchy.</p>
        <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
        <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
      </div>
    </div>
  );
};
export default RollupTask;
