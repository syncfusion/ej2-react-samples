import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowWebhookTriggerMessage } from '@syncfusion/ej2-workflow-designer';
import { webhookWorkflow } from './data-source';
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

/** Reads the JSON payload and builds the message that stands in for the backend. */
function buildWebhookMessage(body: Object): WorkflowWebhookTriggerMessage {
    return {
        workflowId: 'order-webhook', triggerId: 'OrderCreated', payload: body, authenticated: true
    };
}

const WEBHOOK_PAYLOAD: string = '{\n  "orderId": "ORD-1042",\n  "region": "EU",\n  "total": 129.5\n}';

/**
 * Webhook Trigger workflow designer sample
 */
export class WebhookTrigger extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;
    private payloadBox!: TextBoxComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(webhookWorkflow());
    };
    public sendWebhook = (): void => {
        let body: Object;
        const group: HTMLElement | null = this.payloadBox.element ? this.payloadBox.element.parentElement : null;
        try {
            body = JSON.parse(String(this.payloadBox.value || ''));
        } catch (error) {
            if (group) {
                group.classList.add('e-error');
            }
            return;
        }
        if (group) {
            group.classList.remove('e-error');
        }
        const message: WorkflowWebhookTriggerMessage = buildWebhookMessage(body);
        this.WorkflowDesignerModel.triggerWebhook(message).catch(() => undefined);
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <div className='wf-layout'>
                        <div className='wf-designer'>
                            <WorkflowDesignerComponent
                                style={{ border: "1px solid #e5e7eb" }}
                                ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                                id='workflow'
                                height='640px'
                                notificationRequested={simulatedNotify}
                                created={this.onCreated}
                            />
                        </div>
                        <aside className='wf-panel' aria-label='Webhook request'>
                            <div className='wf-section'>
                                <label className='wf-label' htmlFor='wf-webhook-payload'>Request Payload (JSON)</label>
                                <TextBoxComponent id='wf-webhook-payload' multiline={true} value={WEBHOOK_PAYLOAD} ref={(c: TextBoxComponent) => (this.payloadBox = c)} />
                            </div>
                            <div className='wf-row wf-row-1'>
                                <ButtonComponent isPrimary={true} onClick={this.sendWebhook}>Send Webhook</ButtonComponent>
                            </div>
                        </aside>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Webhook trigger in the React Workflow Designer. An order sent by an online shop is routed by region to the Europe, Americas or operations team.</p>
                </div>
                <div id="description">
                    <p>The <strong>Webhook</strong> trigger starts a workflow when an external system, such as a shop, payment provider, or code repository, sends an event. Because a browser cannot receive HTTP requests directly, your backend receives and verifies the request before forwarding it to the page, for example, through SignalR. The page passes a message containing the workflow ID, trigger ID, payload, and authentication status to <code>triggerWebhook</code>. HTTP method and path validation belong to the backend; <code>triggerWebhook</code> does not validate them.</p>
                    <p>The <strong>Webhook Request</strong> panel simulates the backend. Use <strong>Send Webhook</strong> to start the workflow with the sample payload. Change the <code>region</code> value in <strong>Request Payload (JSON)</strong> to <code>EU</code>, <code>US</code>, or another value, and send the webhook again. The <strong>Route by Region</strong> step notifies the appropriate team based on the region.</p>
                </div>
            </div>
        );
    }
}
