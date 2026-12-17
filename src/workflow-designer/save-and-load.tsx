import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import type { WorkflowDefinition, WorkflowError, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { saveLoadWorkflow } from './data-source';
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

function downloadWorkflow(json: string): void {
    const link: HTMLAnchorElement = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    link.download = 'newsletter-signup.json';
    link.click();
    URL.revokeObjectURL(link.href);
}

/** The save status shown above the editor. */
interface SaveLoadState { status: { text: string; kind: 'ok' | 'dirty' | 'error' }; }

/**
 * Save and Load workflow designer sample
 */
export class SaveAndLoad extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;
    public state: SaveLoadState = { status: { text: '', kind: 'ok' } };
    private workflowText!: TextBoxComponent;
    private fileInput!: HTMLInputElement;
    private saved: string = '';
    private loading: boolean = false;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(saveLoadWorkflow()).then(() => {
            this.saved = this.WorkflowDesignerModel.saveWorkflow();
            this.workflowText.value = this.saved;
            this.setState({ status: { text: 'All changes are saved.', kind: 'ok' } });
        });
    };
    public load = (source: File | string | WorkflowDefinition, label: string): void => {
        this.loading = true;
        this.WorkflowDesignerModel.loadWorkflow(source).then(() => {
            this.workflowText.value = this.WorkflowDesignerModel.saveWorkflow();
            this.setState({ status: { text: label + ' All changes are saved.', kind: 'ok' } });
        }).catch((error: WorkflowError) => {
            this.setState({ status: { text: 'The workflow could not be loaded (' + error.code + '): ' + error.message, kind: 'error' } });
        }).then(() => { this.loading = false; });
    };
    public onChanged = (): void => {
        if (!this.loading) {
            this.setState({ status: { text: 'Unsaved changes.', kind: 'dirty' } });
        }
    };
    public save = (): void => {
        this.saved = this.WorkflowDesignerModel.saveWorkflow();
        this.workflowText.value = this.saved;
        this.setState({ status: { text: 'Saved at ' + new Date().toLocaleTimeString() + '.', kind: 'ok' } });
    };
    public revert = (): void => {
        this.load(this.saved, 'Reverted to the last saved version.');
    };
    public loadJson = (): void => {
        this.load(String(this.workflowText.value || ''), 'Workflow loaded from JSON.');
    };
    public download = (): void => {
        downloadWorkflow(this.WorkflowDesignerModel.saveWorkflow());
    };
    public openFile = (): void => {
        this.fileInput.click();
    };
    public fileChanged = (): void => {
        const input: HTMLInputElement = this.fileInput;
        if (input.files && input.files[0]) {
            this.load(input.files[0], 'Opened ' + input.files[0].name + '.');
            input.value = '';
        }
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
                                height='600px'
                                toolbarSettings={{ items: ['Undo', 'Redo', 'Layout', 'Run', 'ReadOnly'] }}
                                notificationRequested={simulatedNotify}
                                workflowChanged={this.onChanged}
                                created={this.onCreated}
                            />
                        </div>
                        <aside className='wf-panel wf-panel-wide' aria-label='Save and load'>
                            <p className={'wf-status is-' + this.state.status.kind} role='status'>{this.state.status.text}</p>
                            <div className='wf-section'>
                                <span className='wf-label'>Workflow Actions</span>
                                <div className='wf-row'>
                                    <ButtonComponent isPrimary={true} onClick={this.save}>Save Workflow</ButtonComponent>
                                    <ButtonComponent onClick={this.revert}>Revert to Saved</ButtonComponent>
                                    <ButtonComponent onClick={this.download}>Download JSON</ButtonComponent>
                                    <ButtonComponent onClick={this.openFile}>Open JSON File</ButtonComponent>
                                </div>
                            </div>
                            <div className='wf-section wf-json'>
                                <label className='wf-label' htmlFor='wf-workflow-json'>Workflow JSON</label>
                                <TextBoxComponent id='wf-workflow-json' multiline={true} ref={(c: TextBoxComponent) => (this.workflowText = c)} />
                                <div className='wf-row wf-row-1'>
                                    <ButtonComponent onClick={this.loadJson}>Apply JSON</ButtonComponent>
                                </div>
                            </div>
                            <input type='file' accept='application/json' style={{ display: 'none' }} tabIndex={-1} aria-hidden='true' ref={(c: HTMLInputElement) => (this.fileInput = c)} onChange={this.fileChanged} />
                        </aside>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to save and load workflows as JSON in the React Workflow Designer. You can take snapshots, revert changes, edit the JSON directly and move workflows through files.</p>
                </div>
                <div id="description">
                    <p><code>saveWorkflow</code> returns the workflow as JSON, including its steps, settings, positions, connections, and sticky notes. The exported JSON can be stored in a database, maintained in source control, or shared with others. AI step keys and credential header values are excluded. <code>loadWorkflow</code> accepts a JSON string, an object, or a file, validates its structure, and replaces the workflow on the canvas.</p>
                    <p>Edit the workflow and select <strong>Save Workflow</strong> to save a snapshot. Select <strong>Revert to Saved</strong> to restore that snapshot. You can also edit the content under <strong>Workflow JSON</strong> and select <strong>Apply JSON</strong>, or use <strong>Download JSON</strong> and <strong>Open JSON File</strong> to move workflows between sessions. The status message uses the <code>workflowChanged</code> event to indicate unsaved changes.</p>
                </div>
            </div>
        );
    }
}
