import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, Selection, Resize, TaskFieldsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { DropDownButtonComponent, ItemModel, MenuEventArgs } from '@syncfusion/ej2-react-splitbuttons';
import { MultiSelectComponent, CheckBoxSelection } from '@syncfusion/ej2-react-dropdowns';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { multipleBaselineData } from './data';
import './multiple-baseline.css';
import { updateSampleSection } from '../common/sample-base';

const MultipleBaseline = () => {
  useEffect(() => {
    updateSampleSection();
  }, []);
  const ganttInstance = useRef<GanttComponent>(null);
  const [visibleBaselines, setVisibleBaselines] = useState<string[]>(['1', '2', '3']);
  const baselineItems: ItemModel[] = [
    { text: 'Set baseline 1', id: 'set-baseline-1' },
    { text: 'Set baseline 2', id: 'set-baseline-2' },
    { text: 'Set baseline 3', id: 'set-baseline-3' }
  ];
  const baselineOptions: { text: string; value: string }[] = [
    { text: 'Show baseline 1', value: '1' },
    { text: 'Show baseline 2', value: '2' },
    { text: 'Show baseline 3', value: '3' }
  ];
  const multiSelectFields: object = { text: 'text', value: 'value' };
  const baselineFields: string[] = ['1', '2', '3'];
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    baselineStartDate1: 'BaselineStartDate1',
    baselineEndDate1: 'BaselineEndDate1',
    baselineDuration1: 'BaselineDuration1',
    baselineStartDate2: 'BaselineStartDate2',
    baselineEndDate2: 'BaselineEndDate2',
    baselineDuration2: 'BaselineDuration2',
    baselineStartDate3: 'BaselineStartDate3',
    baselineEndDate3: 'BaselineEndDate3',
    baselineDuration3: 'BaselineDuration3',
    child: 'subtasks'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  const projectStartDate: Date = new Date('2026-03-01');
  const projectEndDate: Date = new Date('2026-04-15');
  const onSetBaseline = (args: MenuEventArgs): void => {
    ganttInstance.current.setBaseline(parseInt(args.item.id.replace('set-baseline-', ''), 10));
  };
  const onShowBaselineChange = (args: any): void => {
    const value: string[] = args.value || [];
    for (let index = 0; index < baselineFields.length; index++) {
      ganttInstance.current.showBaseline('baseline' + baselineFields[index], value.indexOf(baselineFields[index]) !== -1);
    }
    setVisibleBaselines(value);
  };
  const onRenderChange = (args: any): void => {
    for (let index = 0; index < baselineFields.length; index++) {
      ganttInstance.current.showBaseline('baseline' + baselineFields[index], args.checked);
    }
    setVisibleBaselines(args.checked ? baselineFields : []);
  };
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <div className='multiple-baseline-toolbar' aria-label='Baseline controls'>
          <DropDownButtonComponent id='setBaselineButton' content='Set Baseline' items={baselineItems} select={onSetBaseline}></DropDownButtonComponent>
          <label>Show Baseline</label>
          <MultiSelectComponent id='showBaselineButton' dataSource={baselineOptions} fields={multiSelectFields} value={visibleBaselines}
            mode='CheckBox' showDropDownIcon={true} showClearButton={false} placeholder='Show Baseline' width='185px' change={onShowBaselineChange}>
            <Inject services={[CheckBoxSelection]} />
          </MultiSelectComponent>
          <label htmlFor='renderBaselineSwitch'>Render Baselines</label>
          <SwitchComponent id='renderBaselineSwitch' checked={true} change={onRenderChange}></SwitchComponent>
        </div>
        <GanttComponent id='MultipleBaseline' dataSource={multipleBaselineData} ref={ganttInstance} renderBaseline={true}
          taskFields={taskFields} treeColumnIndex={1} splitterSettings={splitterSettings}
          allowSelection={true} allowResizing={true} includeWeekend={true} rowHeight={46} taskbarHeight={24} height='550px'
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' visible={false} width='80' />
            <ColumnDirective field='TaskName' headerText='Task Name' width='250' />
            
            <ColumnDirective
              headerText='Baseline 1'
              textAlign='Center'
              width='400'
              columns={[
                {
                  field: 'BaselineStartDate1',
                  headerText: 'Baseline1 Start Date',
                  width: 170
                },
                {
                  field: 'BaselineEndDate1',
                  headerText: 'Baseline1 End Date',
                  width: 170
                }
              ]}
            />
          
            <ColumnDirective
              headerText='Baseline 2'
              textAlign='Center'
              width='400'
              columns={[
                {
                  field: 'BaselineStartDate2',
                  headerText: 'Baseline2 Start Date',
                  width: 180
                },
                {
                  field: 'BaselineEndDate2',
                  headerText: 'Baseline2 End Date',
                  width: 180
                }
              ]}
            />
          
            <ColumnDirective
              headerText='Baseline 3'
              textAlign='Center'
              width='400'
              columns={[
                {
                  field: 'BaselineStartDate3',
                  headerText: 'Baseline3 Start Date',
                  width: 180
                },
                {
                  field: 'BaselineEndDate3',
                  headerText: 'Baseline3 End Date',
                  width: 180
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
        <p>This sample demonstrates how to compare three planned baselines with the current task schedule in a product launch project.</p>
      </div>
      <div id="description">
        <p>The Gantt Chart supports multiple baselines, enabling comparison of different planned schedules with the current task timeline. In this sample, Baseline 1, Baseline 2, and Baseline 3 are mapped using the <code>baselineStartDate1</code>, <code>baselineStartDate2</code>, and <code>baselineStartDate3</code> task fields, along with their corresponding baseline end-date fields. This helps track schedule changes and evaluate project progress against multiple planned timelines.</p>
        <p>The <code>Set Baseline</code> method captures the current task schedule and stores it as Baseline 1, Baseline 2, or Baseline 3 for schedule comparison and tracking purposes. The <code>Show Baseline</code> method allows you to display or hide individual baseline timelines in the Gantt Chart. The <code><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/gantt/#renderbaseline">renderBaseline</a></code> property enables or disables the rendering of all baselines in the Gantt Chart.</p>
        <p>Multiple baselines are useful for analyzing schedule deviations, comparing project revisions, and measuring actual progress against different planning stages throughout the project lifecycle.</p>
        <p>Gantt component features are segregated into individual feature-wise modules. To use selection and column resizing features, we need to inject the <code>Selection</code> and <code>Resize</code> into the <code>Inject Services</code> section. The <code>CheckBoxSelection</code> module is injected into the <code>MultiSelectComponent</code> to show the baseline options with check boxes.</p>
        <p>More information on the Essential<sup>®</sup> React Gantt Chart can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/gantt/baseline">baseline</a> documentation section.</p>
        <p>Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/react-components/react-gantt-chart">React Gantt Chart</a> page.</p>
      </div>
    </div>
  );
};
export default MultipleBaseline;
