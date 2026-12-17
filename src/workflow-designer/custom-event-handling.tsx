import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowCustomStepRequestedEventArgs, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { CUSTOM_STEP_COLLECTION, hostEventWorkflow } from './data-source';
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

/** The input the onboarding Custom steps receive. */
interface OnboardingInput { company?: string; plan?: string; accountId?: string; }

/** Host event handling */
let nextAccount: number = 5101;

function onboardingActions(args: WorkflowCustomStepRequestedEventArgs): void {
    const props = args.step.props || {};
    const input: OnboardingInput = (props.input || {}) as OnboardingInput;
    const actionType: string = String(props.actionType || '');
    // A real application would call its own services here.
    window.setTimeout(() => {
        if (actionType === 'accounts.create') {
            args.complete({ accountId: 'ACC-' + (nextAccount++), company: input.company, plan: input.plan });
        } else if (actionType === 'workspaces.create') {
            args.complete({ url: 'https://app.contoso.example/w/' + String(input.accountId).toLowerCase() });
        } else {
            args.fail(new Error('No host action named "' + actionType + '".'));
        }
    }, 400);
}

/**
 * Custom Event Handling workflow designer sample
 */
export class CustomEventHandling extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(hostEventWorkflow());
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
                        stepPaletteSettings={CUSTOM_STEP_COLLECTION}
                        customStepRequested={onboardingActions}
                        notificationRequested={simulatedNotify}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how a workflow hands work to the host application in the React Workflow Designer. A customer-onboarding workflow creates an account and a workspace through application code and emails the workspace link.</p>
                </div>
                <div id="description">
                    <p>A <strong>Custom</strong> step triggers the <code>customStepRequested</code> event. The values configured on the step, with expressions already resolved, are available through <code>args.step.props</code>. The application performs the custom action and calls <code>args.complete(result)</code> when it succeeds or <code>args.fail(error)</code> when it fails. The returned result becomes the step response. A <strong>Notify</strong> step works similarly through the <code>notificationRequested</code> event. Use these events to connect workflows to your application services.</p>
                    <p>Select <strong>Execute</strong> and submit the onboarding form. The <strong>Create the Account</strong> step runs the <code>accounts.create</code> action and returns an account ID. The <strong>Create the Workspace</strong> step runs <code>workspaces.create</code>, using the account ID to create and return a workspace URL.</p>
                </div>
            </div>
        );
    }
}
