import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, Selection, Toolbar, Filter, Sort, PdfExport, Aggregate, TaskFieldsModel, SplitterSettingsModel, LabelSettingsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { customAggregateData } from './data';
import { SampleBase } from '../common/sample-base';

export class CustomAggregateColumn extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  public budgetUtilizationAggregate = (data: any): string => {
  const records: any[] = data.result || data;
  let plannedBudget = 0;
  let actualCost = 0;
  for (let i = 0; i < records.length; i++) {
    if (records[i].isSummaryRow) {
      continue;
    }
    plannedBudget += records[i].PlannedBudget || 0;
    actualCost += records[i].ActualCost || 0;
  }
  return plannedBudget > 0 ? ((actualCost / plannedBudget) * 100).toFixed(1) : '0.0';
};
  public aggregates: any[] = [
    {
      showChildSummary: true,
      columns: [
        {
          field: 'PlannedBudget',
          columnName: 'PlannedBudget',
          type: 'Sum',
          format: 'C0',
          footerTemplate: 'Planned: $${Sum}'
        },
        {
          field: 'ActualCost',
          columnName: 'ActualCost',
          type: 'Sum',
          format: 'C0',
          footerTemplate: 'Actual: $${Sum}'
        }
      ]
    },
    {
      showChildSummary: true,
      columns: [
        {
          field: 'ActualCost',
          columnName: 'ActualCost',
          type: 'Custom',
          customAggregate: this.budgetUtilizationAggregate,
          footerTemplate: 'Utilization: ${Custom}%'
        }
      ]
    }
  ];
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
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 4
  };
  public labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress',
    rightLabel: 'TaskName'
  };
  public projectStartDate: Date = new Date('12/30/2025');
  public projectEndDate: Date = new Date('05/30/2026');
  public toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.id === 'CustomAggregateColumn_pdfexport') {
      this.ganttInstance.pdfExport();
    }
  };
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='CustomAggregateColumn' dataSource={customAggregateData} ref={g => this.ganttInstance = g}
            height='640px' aggregates={this.aggregates} taskFields={this.taskFields} allowPdfExport={true}
            toolbar={this.toolbar} toolbarClick={this.toolbarClick.bind(this)} allowFiltering={true} allowSorting={true}
            treeColumnIndex={1} splitterSettings={this.splitterSettings} labelSettings={this.labelSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' />
              <ColumnDirective field='TaskName' headerText='Name' width='240' />
              <ColumnDirective field='PlannedBudget' headerText='Planned Budget' format='C0' width='170' />
              <ColumnDirective field='ActualCost' headerText='Actual Cost' format='C0' width='170' />
              <ColumnDirective field='StartDate' />
              <ColumnDirective field='Duration' />
              <ColumnDirective field='Progress' />
              <ColumnDirective field='Predecessor' />
            </ColumnsDirective>
            <Inject services={[Selection, Toolbar, Filter, Sort, PdfExport, Aggregate]} />
          </GanttComponent>
        </div>
        <div id="action-description">
          <p>This example demonstrates how to use a custom aggregate column in the Gantt Chart to calculate Budget Utilization (%) based on the planned budget and actual cost of project tasks.</p>
        </div>
        <div id="description">
          <p>The Aggregate Column feature enables users to display summarized values directly within the Gantt hierarchy. In this example, a custom aggregate is used to calculate <code>Budget Utilization (%)</code> by evaluating the relationship between the <code>Actual Cost</code> and <code>Planned Budget</code> of child tasks within each project phase.</p>
          <p>The custom aggregate logic is defined using the <code>customAggregate</code> property within the <code>aggregates</code> configuration. This allows domain-specific calculations beyond the built-in aggregate types such as Sum, Average, Minimum, and Maximum.</p>
          <p>The <code>showChildSummary</code> property is enabled to display aggregate results for both parent and child summary rows. As project data changes, the custom aggregate values are automatically recalculated, providing an up-to-date view of budget performance throughout the project hierarchy.</p>
          <p>Gantt component features are segregated into individual feature-wise modules. To use selection, toolbar, filtering, sorting, PDF export, and aggregate features, we need to inject the <code>Selection</code>, <code>Toolbar</code>, <code>Filter</code>, <code>Sort</code>, <code>PdfExport</code>, and <code>Aggregate</code> into the <code>Inject Services</code> section.</p>
          <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
          <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
        </div>
      </div>
    );
  }
}
