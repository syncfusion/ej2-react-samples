import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowDefinition, WorkflowStep, WorkflowValidationMessage, WorkflowValidationResult } from '@syncfusion/ej2-workflow-designer';
import { orderAlert, brokenOrderAlert } from './data-source';
import { SampleBase } from '../common/sample-base';
import './workflow-sample-layout.css';

interface ValidationItem { type: string; step: string; message: string; code: string; }

interface ValidationView {
    summary: string;
    isValid: boolean;
    items: ValidationItem[];
}

interface ValidationState { view: ValidationView; }

/** Notify steps: delivery is simulated. The step completes with what it would have sent. */
function simulatedNotify(args: WorkflowNotificationRequestedEventArgs): void {
    const notification: Partial<WorkflowNotification> = args.notification || {};
    args.complete({
        status: 'processed', simulated: true, channel: notification.channel || 'Email',
        recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
        message: notification.message || '', completedAtUtc: new Date().toISOString()
    });
}

function validationView(designer: WorkflowDesignerComponent): ValidationView {
    const result: WorkflowValidationResult = designer.validateWorkflow();
    const steps: WorkflowStep[] = designer.getWorkflow().workflowSteps;
    const stepNameOf = (stepId?: string): string => { const matchedStep: WorkflowStep | undefined = steps.filter((candidate: WorkflowStep) => candidate.id === stepId)[0]; return matchedStep ? (matchedStep.label || matchedStep.id || '') : ''; };
    const errors: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Error').length;
    const warnings: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Warning').length;
    const summary: string = result.isValid
        ? (warnings ? 'Ready to run, with ' + warnings + ' warning' + (warnings > 1 ? 's' : '') + '.' : 'No problems found. The workflow is ready to run.')
        : errors + ' error' + (errors > 1 ? 's' : '') + (warnings ? ' and ' + warnings + ' warning' + (warnings > 1 ? 's' : '') : '') + ' to fix before the workflow can run.';
    return {
        summary: summary,
        isValid: result.isValid,
        items: result.messages.map((validationMessage: WorkflowValidationMessage) => ({
            type: validationMessage.severity,
            step: validationMessage.stepId ? stepNameOf(validationMessage.stepId) : 'Workflow',
            message: validationMessage.message,
            code: validationMessage.code + (validationMessage.propertyPath ? ' · ' + validationMessage.propertyPath : '')
        }))
    };
}

/** Positions are authored in the JSON, so the layout helper is not applied. */
function cloneWorkflow(definition: WorkflowDefinition): WorkflowDefinition {
    return JSON.parse(JSON.stringify(definition));
}

/**
 * Workflow Validation workflow designer sample
 */
export class WorkflowValidation extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;
    public state: ValidationState = { view: { summary: '', isValid: true, items: [] } };

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(cloneWorkflow(brokenOrderAlert())).then(this.show);
    };
    public show = (): void => {
        this.setState({ view: validationView(this.WorkflowDesignerModel) });
    };
    public loadBroken = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(cloneWorkflow(brokenOrderAlert())).then(this.show);
    };
    public loadFixed = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(cloneWorkflow(orderAlert)).then(this.show);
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
                                notificationRequested={simulatedNotify}
                                height='600px'
                                workflowChanged={this.show}
                                created={this.onCreated}
                            />
                        </div>
                        <aside className='wf-panel' aria-label='Validation'>
                            <div className='wf-section'>
                                <span className='wf-label'>Validation Actions</span>
                                <div className='wf-row wf-row-1'>
                                    <ButtonComponent onClick={this.loadBroken}>Load Workflow With Errors</ButtonComponent>
                                    <ButtonComponent onClick={this.loadFixed}>Load Corrected Workflow</ButtonComponent>
                                </div>
                            </div>
                            <div className='wf-section'>
                                <span className='wf-label'>Validation Results</span>
                                <p className={'wf-status ' + (this.state.view.isValid ? 'is-ok' : 'is-error')} role='status'>{this.state.view.summary}</p>
                                <ul className='validation-list'>
                                    {this.state.view.items.map((item: ValidationItem, index: number) => (
                                        <li key={index} className={'validation-item validation-' + item.type.toLowerCase()}>
                                            <div className='validation-head'>
                                                <span className='validation-type'>{item.type}</span>
                                                <span className='validation-step'>{item.step}</span>
                                            </div>
                                            <div>{item.message}</div>
                                            <code>{item.code}</code>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to validate a workflow in the React Workflow Designer. A large-order alert with configuration errors lists each problem next to the step it belongs to.</p>
                </div>
                <div id="description">
                    <p><code>validateWorkflow</code> checks a workflow without running it and returns <code>isValid</code> with a list of messages. Each message has a severity (<code>Error</code>, <code>Warning</code>, or <code>Info</code>), a code, a readable message, and the <code>stepId</code> and <code>propertyPath</code> it concerns. It reports problems such as missing settings, incomplete condition rules, invalid expressions, and unreachable steps. <strong>Execute</strong> performs the same validation first and does not start a workflow that contains errors.</p>
                    <p>The <strong>Validation Results</strong> panel lists the errors and warnings in the loaded workflow. Whenever a workflow property changes, the <code>workflowChanged</code> event calls the <code>validateWorkflow</code> method automatically and displays the validation details in the log. Select the affected step and correct the issue in the Properties panel. Click <strong>Load Corrected Workflow</strong> to compare the workflow with the corrected version, or <strong>Load Workflow With Errors</strong> to start over.</p>
                </div>
            </div>
        );
    }
}
