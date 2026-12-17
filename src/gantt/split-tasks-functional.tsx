import * as React from 'react';
import { useEffect, useState } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Toolbar, Edit, ColumnDirective, ColumnsDirective, ContextMenu, EditSettingsModel, LabelSettingsModel, ToolbarItem, SplitterSettingsModel, TooltipSettingsModel } from '@syncfusion/ej2-react-gantt';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { splitTasksData } from './data';
import { updateSampleSection } from '../common/sample-base';

const SplitTasks = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const [showSegmentTooltip, setShowSegmentTooltip] = useState<boolean>(true);
  const tooltipSettings: TooltipSettingsModel = {
    showTooltip: true,
    showSegmentTooltip: showSegmentTooltip
  };
  const onSegmentTooltipChange = (args: any): void => {
    setShowSegmentTooltip(args.checked);
  };
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks',
    segments: 'Segments'
  };
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  const toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
    taskLabel: '${Progress}%'
  };
  const projectStartDate: Date = new Date('01/29/2025');
  const projectEndDate: Date = new Date('04/20/2025');
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <div style={{ display: 'flex', marginBottom: '10px' }}>
          <label htmlFor='segmentTooltip' style={{ fontSize: '15px', marginRight: '5px' }}>Show Segment Tooltip</label>
          <SwitchComponent id='segmentTooltip' checked={true} change={onSegmentTooltipChange}></SwitchComponent>
        </div>
        <GanttComponent id='SplitTasks' tooltipSettings={tooltipSettings} dataSource={splitTasksData} treeColumnIndex={1} labelSettings={labelSettings}
          allowSelection={true} highlightWeekends={true} enableContextMenu={true} toolbar={toolbar} editSettings={editSettings}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}
          taskFields={taskFields} splitterSettings={splitterSettings} height='650px' taskbarHeight={25} rowHeight={46}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width='80' />
            <ColumnDirective field='TaskName' headerText='Task Name' />
            <ColumnDirective field='StartDate' />
            <ColumnDirective field='EndDate' />
            <ColumnDirective field='Duration' />
            <ColumnDirective field='Progress' />
            <ColumnDirective field='Predecessor' />
          </ColumnsDirective>
          <Inject services={[Selection, Toolbar, Edit, ContextMenu]} />
        </GanttComponent>
      </div>
      <div id="action-description">
        <p>This sample demonstrates the split tasks support in the Gantt Chart. This support allows an interruption in
          the task due to circumstances such as the occurrence of an unplanned event or reprioritization of already planned events.
          When a task is interrupted due to unexpected situations, the pending work can be split into segments
          and resumed at a different date.</p>
      </div>
      <div id="description">
        <p>The split tasks can be called the segments of a task. A task can be split into any number of segments with a minimum of one time unit cell. Segments
          can be defined in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/gantt/taskFieldsModel/#segments">taskFields.segments</a> property. Segments can be created or merged by two ways: Using Edit Dialog and Context Menu.
        </p>
        <p>To improve segment tracking and visualization, tooltips can be displayed for individual task segments when hovering over a segment. Additionally, hovering over the split lines between segments displays the overall task information, including the task's start and end dates and progress. This behavior can be enabled using the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/gantt/tooltipSettings/#showsegmenttooltip"><code>tooltipSettings.showSegmentTooltip</code></a> property.</p>
        <p>A task must have a duration of minimum two time unit cells in order to be split. Similarly, milestone tasks or parent tasks cannot be split into segments.</p>
        <p>
        Gantt component features are segregated into individual feature-wise modules. To use selection, edit, toolbar, and context menu features, we need to inject the <code>Selection</code>, <code>Edit</code>, <code>Toolbar</code> and <code>ContextMenu</code> into the <code>Inject Services</code> section.
        </p>
        <br/>
        <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/managing-tasks/splitting-and-merging-tasks">split tasks</a> documentation section.</p>
        <br/>
        <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
      </div>
    </div>
  )
}
export default SplitTasks;
