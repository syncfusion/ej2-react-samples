import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { L10n } from '@syncfusion/ej2-base';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { localizationWorkflow } from './data-source';
import { localizationData } from './localization-data';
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

L10n.load(localizationData);

/**
 * Localization workflow designer sample
 */
export class Localization extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(localizationWorkflow());
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <WorkflowDesignerComponent
                        style={{ border: "1px solid #e5e7eb" }}
                        ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                        id='workflow'
                        height='620px'
                        locale='fr'
                        notificationRequested={simulatedNotify}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the localization support of the React Workflow Designer. The whole designer interface is shown in French.</p>
                </div>
                <div id="description">
                    <p>The Workflow Designer reads captions, tooltips, help text, messages, and accessible names from the <code>workflow-designer</code> locale module. Register the translations using <code>L10n.load</code>, and set the <code>locale</code> property to the required culture name, such as <code>fr</code> for French. Untranslated keys fall back to English.</p>
                    <p>Select a step, open the step collection, or select <strong>Execute</strong> to view the translated text in the Properties panel, dialogs, and execution log. Step names, form labels, and sticky notes are part of the workflow data and must be translated separately.</p>
                </div>
            </div>
        );
    }
}
