import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { readOnlyWorkflow } from './data-source';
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
 * Read-only Mode workflow designer sample
 */
export class ReadOnlyMode extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(readOnlyWorkflow());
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
                        notificationRequested={simulatedNotify}
                        canvasSettings={{ readOnly: true }}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the read-only mode of the React Workflow Designer. A leave-request approval is shared in a locked view that people can inspect and run but not change.</p>
                </div>
                <div id="description">
                    <p>When <code>canvasSettings.readOnly</code> is set to <code>true</code>, steps, connections, and sticky notes cannot be added, moved, or removed. Changes made to step properties are also not applied. You can still export and run the workflow. Use read-only mode to publish approved workflows or share workflows for review. Select <strong>Lock</strong> from the toolbar or press <strong>Ctrl + L</strong> to switch between editable and read-only modes.</p>
                </div>
            </div>
        );
    }
}
