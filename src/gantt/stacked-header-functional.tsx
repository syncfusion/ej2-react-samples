import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, Selection, Resize, TaskFieldsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { stackedHeaderData } from './data';
import { updateSampleSection } from '../common/sample-base';

const StackedHeader = () => {
  useEffect(() => {
    updateSampleSection();
  }, []);
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    baselineStartDate: 'BaselineStartDate',
    baselineEndDate: 'BaselineEndDate',
    baselineDuration: 'BaselineDuration',
    child: 'subtasks'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 4
  };
  const projectStartDate: Date = new Date('01/04/2026');
  const projectEndDate: Date = new Date('03/15/2026');
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='StackedHeader' dataSource={stackedHeaderData} renderBaseline={true} taskFields={taskFields}
          treeColumnIndex={1} splitterSettings={splitterSettings} allowSelection={true} allowResizing={true}
          includeWeekend={true} rowHeight={46} taskbarHeight={24} height='550px'
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
              <ColumnDirective
                headerText='Task Information'
                textAlign='Center'
                width='450'
                columns={[
                  {
                    field: 'TaskID',
                    headerText: 'Task ID',
                    width: 80
                  },
                  {
                    field: 'TaskName',
                    headerText: 'Task Name',
                    width: 250
                  }
                ]}
              />
              <ColumnDirective
                headerText='Schedule Date'
                textAlign='Center'
                width='240'
                columns={[
                  {
                    field: 'StartDate',
                    headerText: 'Start Date',
                    width: 120
                  },
                  {
                    field: 'EndDate',
                    headerText: 'End Date',
                    width: 120
                  }
                ]}
              />
              <ColumnDirective
                headerText='Baseline'
                textAlign='Center'
                width='300'
                columns={[
                  {
                    field: 'BaselineStartDate',
                    headerText: 'Start Date',
                    width: 150
                  },
                  {
                    field: 'BaselineEndDate',
                    headerText: 'End Date',
                    width: 150
                  }
                ]}
              />
              <ColumnDirective
                field='Progress'
                headerText='Progress'
                width='110'
              />
            </ColumnsDirective>
          <Inject services={[Selection, Resize]} />
        </GanttComponent>
      </div>
      <div id="action-description">
        <p>This sample demonstrates how to organize Gantt Chart columns using stacked headers. Related columns are grouped under common parent headers to improve data presentation and readability.</p>
      </div>
      <div id="description">
        <p>This sample showcases the stacked header feature in the Gantt Chart. Stacked headers allow multiple related columns to be grouped under a common header, making large datasets easier to understand and navigate.</p>
        <p>In this example, task details, scheduling information, and baseline dates are organized into separate stacked header groups. This approach provides a clearer visual structure and helps users quickly identify related information within the Gantt Chart.</p>
        <p>Gantt component features are segregated into individual feature-wise modules. To use selection and column resizing features, we need to inject the <code>Selection</code> and <code>Resize</code> into the <code>Inject Services</code> section.</p>
        <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/columns">columns</a> documentation section.</p>
        <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
      </div>
    </div>
  );
};
export default StackedHeader;
