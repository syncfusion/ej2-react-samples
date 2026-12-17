import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { ButtonComponent, CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import type { WorkflowNotification, WorkflowStep, WorkflowStickyNote, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { NOTE_COLORS, TOOLBAR_ITEMS, CANVAS_ITEMS, toolbarWorkflow } from './data-source';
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

/** Returns `list` with `item` added (kept in the order of `all`) or removed. */
function toggleItem(selectedItems: string[], allItems: string[], item: string, checked: boolean): string[] {
    return checked ? allItems.filter((candidate: string) => selectedItems.indexOf(candidate) !== -1 || candidate === item) : selectedItems.filter((selectedItem: string) => selectedItem !== item);
}

/** Toolbar item names as readable labels, for example "ResetZoom" becomes "Reset Zoom". */
function itemLabel(item: string): string {
    return item.replace(/([a-z])([A-Z])/g, '$1 $2');
}

/**
 * Toolbar and Panels workflow designer sample
 */
export class ToolbarAndPanels extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;
    private noteNumber: number = 0;
    private toolbarSelected: string[] = [...TOOLBAR_ITEMS];
    private canvasSelected: string[] = [...CANVAS_ITEMS];

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(toolbarWorkflow());
    };
    public toggleToolbar = (changeArgs: { checked: boolean }): void => {
        this.WorkflowDesignerModel.toolbarSettings.visible = changeArgs.checked;
        this.WorkflowDesignerModel.dataBind();
    };
    public toolbarItem = (item: string, changeArgs: { checked: boolean }): void => {
        this.toolbarSelected = toggleItem(this.toolbarSelected, TOOLBAR_ITEMS, item, changeArgs.checked);
        this.WorkflowDesignerModel.toolbarSettings.items = this.toolbarSelected as typeof this.WorkflowDesignerModel.toolbarSettings.items;
        this.WorkflowDesignerModel.dataBind();
    };
    public canvasItem = (item: string, changeArgs: { checked: boolean }): void => {
        this.canvasSelected = toggleItem(this.canvasSelected, CANVAS_ITEMS, item, changeArgs.checked);
        this.WorkflowDesignerModel.canvasToolbarSettings.items = this.canvasSelected as typeof this.WorkflowDesignerModel.canvasToolbarSettings.items;
        this.WorkflowDesignerModel.dataBind();
    };
    public toggleCollection = (changeArgs: { checked: boolean }): void => {
        this.WorkflowDesignerModel.stepPaletteSettings.visible = changeArgs.checked;
        this.WorkflowDesignerModel.dataBind();
    };
    public addNote = (): void => {
        const index: number = this.noteNumber++;
        const note: WorkflowStickyNote = {
            id: 'CodeNote' + index, content: '## Added from code\nCreated with `addWorkflowItem`.',
            position: { x: 140 + (index % 3) * 20, y: 140 + (index % 3) * 20 }, size: { width: 360, height: 160 },
            style: { fill: NOTE_COLORS.amber }
        };
        this.WorkflowDesignerModel.addWorkflowItem(note);
    };
    public removeEnd = (): void => {
        // Look the End step up in the live workflow instead of assuming an id.
        const end: WorkflowStep | undefined = this.WorkflowDesignerModel.getWorkflow().workflowSteps.find((step: WorkflowStep) => step.stepType === 'End');
        if (end && end.id) {
            this.WorkflowDesignerModel.removeWorkflowItem(end.id);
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
                                notificationRequested={simulatedNotify}
                                height='600px'
                                created={this.onCreated}
                            />
                        </div>
                        <aside className='wf-panel' aria-label='Layout options'>
                            <div className='wf-section'>
                                <span className='wf-label'>Top Toolbar</span>
                                <CheckBoxComponent label='Show Toolbar' checked={true} change={this.toggleToolbar} />
                                <div className='wf-checks'>
                                    {TOOLBAR_ITEMS.map((item: string) => <CheckBoxComponent key={item} label={itemLabel(item)} checked={true} change={(changeArgs: { checked: boolean }) => this.toolbarItem(item, changeArgs)} />)}
                                </div>
                            </div>
                            <div className='wf-section'>
                                <span className='wf-label'>Canvas Toolbar</span>
                                <div className='wf-checks'>
                                    {CANVAS_ITEMS.map((item: string) => <CheckBoxComponent key={item} label={itemLabel(item)} checked={true} change={(changeArgs: { checked: boolean }) => this.canvasItem(item, changeArgs)} />)}
                                </div>
                            </div>
                            <div className='wf-section'>
                                <span className='wf-label'>Step Collection</span>
                                <CheckBoxComponent label='Show Step Collection' checked={true} change={this.toggleCollection} />
                            </div>
                            <div className='wf-section'>
                                <span className='wf-label'>Workflow Actions</span>
                                <div className='wf-row wf-row-1'>
                                    <ButtonComponent onClick={this.addNote}>Add Sticky Note</ButtonComponent>
                                    <ButtonComponent onClick={this.removeEnd}>Remove End Step</ButtonComponent>
                                </div>
                                <div className='wf-row'>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to configure the toolbars and panels of the React Workflow Designer. You choose which commands and panels appear and drive the canvas from your own buttons.</p>
                </div>
                <div id="description">
                    <p>The <strong>Top Toolbar</strong> provides the main workflow commands. Use it to arrange the workflow layout, execute the workflow, lock the canvas, and import or export workflows.</p>
                    <p>The <strong>Canvas Toolbar</strong> helps you work with the canvas. Use it to add and select elements, add sticky notes, move around the canvas, control the zoom level, fit the workflow to the screen, reset the zoom, or clear the canvas.</p>
                    <p>The <strong>Step Collection</strong> displays the available workflow steps that can be added to the canvas.</p>
                    <p>The <strong>Workflow Actions</strong> section provides quick actions to add a sticky note or remove the end step.</p>
                </div>
            </div>
        );
    }
}
