import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { manualWorkflow } from './data-source';
import { SampleBase } from '../common/sample-base';
import './workflow-sample-layout.css';

/**
 * Manual Trigger workflow designer sample
 */
export class ManualTrigger extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(manualWorkflow());
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <WorkflowDesignerComponent
                        style={{ border: "1px solid #e5e7eb" }}
                        ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                        id='workflow'
                        height='560px'
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Manual trigger in the React Workflow Designer. One click fetches a random quote, formats it as a table and composes the closing message.</p>
                </div>
                <div id="description">
                    <p>The <strong>Manual</strong> trigger starts a workflow on demand through the <strong>Execute</strong> command or from code using <code>runWorkflow</code>, which can also pass input data. Use it for tasks such as generating reports, refreshing data, or performing one-time operations.</p>
                    <p><strong>Run Workflow</strong> to begin. The <strong>Get a Random Quote</strong> step calls a public quotes API, <strong>Format the Quote</strong> displays the response in a table, and <strong>Quote Ready</strong> combines the quote and author in the final message. Open the <strong>Execution Log</strong> to view the output of each step.</p>
                </div>
            </div>
        );
    }
}
