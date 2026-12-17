import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { formsWorkflow } from './data-source';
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
 * Form Input Trigger workflow designer sample
 */
export class FormInputTrigger extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(formsWorkflow());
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
                    <p>This sample demonstrates the Form Input trigger in the React Workflow Designer. A conference registration form starts the workflow, and a Switch step sends each registrant the matching confirmation email.</p>
                </div>
                <div id="description">
                    <p>The <strong>Form Input</strong> trigger opens a form when the workflow runs and starts the workflow using the submitted values. Use it to collect information before work begins, such as registrations, requests, or orders. The form supports nine field types: <strong>TextBox</strong>, <strong>TextArea</strong>, <strong>Number</strong>, <strong>Date</strong>, <strong>Password</strong>, <strong>Email</strong>, <strong>DropDown</strong>, <strong>CheckBoxes</strong>, and <strong>RadioButton</strong>. Required fields must be completed before submission, and the <code>formTitle</code> property sets the form heading.</p>
                    <p>Run the workflow, complete the <strong>Annual Conference Registration</strong> form, and submit it. Later steps can access the submitted values using expressions such as <code>{'{{$.nodes["Register"].response}}'}</code>, where <code>Register</code> is the ID of the Registration Form step. For example, <code>{'{{$.nodes["Register"].response.email}}'}</code> returns the email address entered in the form.</p>
                    <p>The <strong>Route by Ticket</strong> step checks the selected ticket type and sends workshop attendees a confirmation with workshop details, while all other attendees receive the standard confirmation.</p>
                    <p>Open the <strong>Execution Log</strong> to view the submitted values and the path taken by the workflow.</p>
                </div>
            </div>
        );
    }
}
