import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { apiBranchingWorkflow } from './data-source';
import { SampleBase } from '../common/sample-base';
import './workflow-sample-layout.css';

/** Notify steps: delivery is simulated. The step completes with what it would have sent. */
function simulatedNotify(args: WorkflowNotificationRequestedEventArgs): void {
    const notification: Partial<WorkflowNotification> = args.notification || {};
    args.complete({
        status: 'processed', simulated: true, channel: notification.channel || 'Email',
        recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
        message: notification.message || '', completedAtUtc: new Date().toISOString()
    });
}

/**
 * API Request and Branching workflow designer sample
 */
export class ApiRequestAndBranching extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(apiBranchingWorkflow());
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <WorkflowDesignerComponent
                        style={{ border: "1px solid #e5e7eb" }}
                        ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                        id='workflow'
                        height='640px'
                        notificationRequested={simulatedNotify}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to combine the API Request step with Condition and Switch steps in the React Workflow Designer. Customer feedback is stored through an API and routed to the right team by its rating and topic.</p>
                </div>
                <div id="description">
                    <p>The <strong>API Request</strong> step calls an HTTP endpoint and provides the response status, headers, and body to later steps. The <strong>Condition</strong> step evaluates a rule and continues through either the <code>true</code> or <code>false</code> branch. The <strong>Switch</strong> step evaluates multiple rules and continues through the first matching branch or the default branch when no rules match. Together, these steps allow the workflow to retrieve external data and route the execution based on that data.</p>
                    <p>Select <strong>Execute</strong> and submit the feedback form. The feedback is stored through a test API and checked for a low rating or refund request. Unhappy feedback is routed to the logistics, billing, or support team based on the selected topic, while satisfied customers receive a thank-you response. Test different topics with a rating of 2 or lower and compare the executed branches in the log.</p>
                </div>
            </div>
        );
    }
}
