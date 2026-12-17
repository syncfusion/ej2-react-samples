import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowApiRequest, WorkflowBeforeRequestSendEventArgs, WorkflowExecutionStepStartedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { requestShapingWorkflow } from './data-source';
import { SampleBase } from '../common/sample-base';
import './workflow-sample-layout.css';

/** Parses the AI result for the Formatter. The AI step's output arrives as the string '{"response":"<JSON text>"}', so it is parsed twice (the wrapper, then the JSON text inside) to give the Formatter an object instead of a string with escaped line breaks. */
function parseAiResponse(args: WorkflowExecutionStepStartedEventArgs): void {
    const previous = args.previousStepResult;
    if (!args.step || args.step.stepType !== 'Formatter' || !previous || previous.stepType !== 'AI') {
        return;
    }
    try {
        previous.response = JSON.parse(JSON.parse(previous.response as unknown as string).response);
    } catch (e) {
        // The AI did not return JSON; the Formatter shows the original text.
    }
}

/** Adds the Wikipedia query parameters to the request just before it is sent (beforeRequestSend). */
function addWikipediaQuery(args: WorkflowBeforeRequestSendEventArgs): void {
    if (args.requestType !== 'ApiRequest' || !args.step || args.step.id !== 'ApiRequest') {
        return;
    }
    // Inside a Loop, the previous step's response is the current topic.
    const topic: string = String(args.previousStepResult && args.previousStepResult.response !== undefined ? args.previousStepResult.response : '');
    const request = args.request as WorkflowApiRequest;
    request.queryParams = [
        { key: 'action', value: 'query' },
        { key: 'list', value: 'search' },
        { key: 'srsearch', value: topic },
        { key: 'srlimit', value: '1' },
        { key: 'format', value: 'json' },
        { key: 'origin', value: '*' }
    ];
}

/**
 * API and AI Request Handling workflow designer sample
 */
export class ApiAndAiRequestHandling extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(requestShapingWorkflow());
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <WorkflowDesignerComponent
                        style={{ border: "1px solid #e5e7eb" }}
                        ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                        id='workflow'
                        height='600px'
                        beforeRequestSend={addWikipediaQuery}
                        executionStepStarted={parseAiResponse}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to inspect and change outgoing requests with the <code>beforeRequestSend</code> event in the React Workflow Designer. A learning-notes workflow searches Wikipedia for each topic and writes notes with an AI step.</p>
                </div>
                <div id="description">
                    <p>The <code>beforeRequestSend</code> event is triggered before an API Request step, an AI step, or AI Assist sends a request. The event handler can modify the request using <code>args.request</code>, provide a response using <code>args.response</code>, or cancel the request using <code>args.cancel</code>. Use this event to add authentication, restrict requests to trusted hosts, or route AI requests through a custom service.</p>
                    <p>Select <strong>Execute</strong>, choose one or more topics, and submit the form. For each topic, the <code>beforeRequestSend</code> event adds the query parameter to the <strong>Search Wikipedia</strong> request, allowing the API to retrieve the relevant results. The <strong>Write Learning Notes</strong> step converts the results into short notes. The event also routes AI requests through the sample AI service and records each action in the <strong>Request Log</strong>. To test request blocking, change the <strong>Search Wikipedia</strong> URL to another host and run the workflow again.</p>
                </div>
            </div>
        );
    }
}
