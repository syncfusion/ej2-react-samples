import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, Selection, Toolbar, Filter, Sort, PdfExport, Aggregate, TaskFieldsModel, SplitterSettingsModel, LabelSettingsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { defaultAggregateData } from './data';
import { SampleBase } from '../common/sample-base';

export class AggregateColumn extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentID',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor'
  };
  public toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'];
  public aggregates: any[] = [{
    showChildSummary: true,
    columns: [{
      type: 'Max',
      field: 'Cost',
      columnName: 'Cost',
      format: 'C0',
      footerTemplate: 'Maximum Cost: ${Max}'
    }]
  }];
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  public labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress',
    rightLabel: 'TaskName'
  };
  public projectStartDate: Date = new Date('12/30/2025');
  public projectEndDate: Date = new Date('05/30/2026');
  public toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.id === 'AggregateColumn_pdfexport') {
      this.ganttInstance.pdfExport();
    }
  };
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='AggregateColumn' dataSource={defaultAggregateData} ref={g => this.ganttInstance = g}
            height='640px' aggregates={this.aggregates} taskFields={this.taskFields} allowPdfExport={true}
            toolbar={this.toolbar} toolbarClick={this.toolbarClick.bind(this)} allowFiltering={true} allowSorting={true}
            treeColumnIndex={1} splitterSettings={this.splitterSettings} labelSettings={this.labelSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' />
              <ColumnDirective field='TaskName' headerText='Name' width='240' />
              <ColumnDirective field='Cost' type='number' width='170' />
              <ColumnDirective field='StartDate' />
              <ColumnDirective field='Duration' />
              <ColumnDirective field='Progress' />
              <ColumnDirective field='Predecessor' />
            </ColumnsDirective>
            <Inject services={[Selection, Toolbar, Filter, Sort, PdfExport, Aggregate]} />
          </GanttComponent>
        </div>
        <div id="action-description">
          <p>This sample demonstrates the Aggregate Column feature in the Gantt Chart. The Cost column is configured with a Max aggregate to display summarized cost values for parent tasks based on their child task records.</p>
        </div>
        <div id="description">
          <p>The Aggregate Column feature enables users to view summarized values directly within the Gantt hierarchy. In this example, the <code>Cost</code> column uses the <code>Max</code> aggregate type to identify the highest cost value among child tasks and display the result in summary task rows.</p>
          <p>The aggregate configuration is defined using the <code>aggregates</code> property. The <code>showChildSummary</code> option is enabled to display aggregate values for both parent and child summary records, providing better visibility into project costs across different hierarchy levels.</p>
          <p>Gantt component features are segregated into individual feature-wise modules. To use selection, toolbar, filtering, sorting, PDF export, and aggregate features, we need to inject the <code>Selection</code>, <code>Toolbar</code>, <code>Filter</code>, <code>Sort</code>, <code>PdfExport</code>, and <code>Aggregate</code> into the <code>Inject Services</code> section.</p>
          <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
          <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
        </div>
      </div>
    );
  }
}
