import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { scheduleWorkflow } from './data-source';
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
 * Scheduled Trigger workflow designer sample
 */
export class ScheduledTrigger extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(scheduleWorkflow());
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <WorkflowDesignerComponent
                        style={{ border: "1px solid #e5e7eb" }}
                        ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                        id='workflow'
                        height='520px'
                        notificationRequested={simulatedNotify}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Scheduled trigger in the React Workflow Designer. A stand-up reminder runs every minute, waits on a Delay step and then posts the meeting link.</p>
                </div>
                <div id="description">
                    <p>The <strong>Scheduled</strong> trigger starts a workflow at a specific time, at recurring intervals, or based on a cron expression, allowing routine tasks to run automatically. Schedules run only while the page is open. To run them unattended, export the workflow and host it on your server. The <strong>Delay</strong> step pauses execution for a fixed duration, until a specific date, or while a condition remains true.</p>
                    <p><strong>Run Workflow</strong> to start the schedule. The workflow runs five seconds after the page loads and repeats every minute. Each run posts a reminder, waits five seconds, and then posts the meeting link. Select <strong>Stop</strong> to end the schedule.</p>
                </div>
            </div>
        );
    }
}
