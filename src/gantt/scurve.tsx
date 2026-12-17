import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, TaskFieldsModel, SCurveSettingsModel, SplitterSettingsModel, SCurve } from '@syncfusion/ej2-react-gantt';
import { sCurveData } from './data';
import { SampleBase } from '../common/sample-base';

export class SCurveChart extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  public sCurveSettings: SCurveSettingsModel = {
    visible: true,
    dataSet: [
      { field: 'Progress' },
      { field: 'Duration' }
    ]
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public projectStartDate: Date = new Date('10/04/2026');
  public projectEndDate: Date = new Date('01/09/2027');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='SCurve' dataSource={sCurveData}
            height='650px' rowHeight={46} taskbarHeight={25} treeColumnIndex={1} taskFields={this.taskFields}
            sCurveSettings={this.sCurveSettings} splitterSettings={this.splitterSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' />
              <ColumnDirective field='TaskName' headerText='Name' width='250' />
              <ColumnDirective field='StartDate' />
              <ColumnDirective field='Duration' />
              <ColumnDirective field='Predecessor' />
              <ColumnDirective field='Progress' />
            </ColumnsDirective>
            <Inject services={[SCurve]} />
          </GanttComponent>
        </div>
        <div id="action-description">
          <p>This sample demonstrates the S-Curve feature in the Gantt Chart, visualizing cumulative duration and cumulative progress throughout an office fit-out project.</p>
        </div>
        <div id="description">
          <p>The S-Curve feature in the Gantt Chart visualizes project performance by plotting cumulative values over time. It helps track project trends by comparing cumulative duration and cumulative completion progress across the project timeline.</p>
          <p>The <code>sCurveSettings.dataSet</code> property is configured with datasets that use the <code>field</code> property to visualize S-Curve metrics. The <code>Progress</code> field represents cumulative project completion, while the <code>Duration</code> field represents cumulative task duration. The <code>color</code> property is used to customize the appearance of each dataset in the S-Curve chart.</p>
          <p>Gantt component features are segregated into individual feature-wise modules. To use S-Curve feature, we need to inject the <code>SCurve</code> into the <code>Inject Services</code> section.</p>
          <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
          <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
        </div>
      </div>
    );
  }
}
