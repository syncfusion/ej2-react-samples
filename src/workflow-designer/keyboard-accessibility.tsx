import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { KEYBOARD_SHORTCUTS, accessibilityWorkflow, Shortcut } from './data-source';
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

/** Returns the id of the shortcut a key press triggers, or an empty string. */
function matchShortcut(event: KeyboardEvent): string {
    const ctrl: boolean = event.ctrlKey || event.metaKey;
    const key: string = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (ctrl && !event.altKey) {
        if (key === 'Enter') { return 'execute'; }
        if (key === 'z') { return event.shiftKey ? 'redo' : 'undo'; }
        if (key === 'y') { return 'redo'; }
        if (key === 'l') { return 'lock'; }
        if (key === 'Backspace' || key === 'Delete') { return 'clear'; }
        if (key === '+' || key === '=') { return 'zoomin'; }
        if (key === '-' || key === '_') { return 'zoomout'; }
        if (key === '0') { return 'reset'; }
        if (key === '1') { return 'fit'; }
        if (key === 's') { return 'export'; }
        if (key === 'o') { return 'import'; }
        return '';
    }
    if (event.altKey && !ctrl) {
        if (key === 'n') { return 'next'; }
        if (/^Arrow(Left|Right|Up|Down)$/.test(key)) { return 'move'; }
        return '';
    }
    if (event.shiftKey) {
        if (key === 's') { return 'note'; }
        if (key === 'a') { return 'arrange'; }
        return '';
    }
    switch (key) {
        case 'Delete': return 'delete';
        case 'Enter': return 'open';
        case 's': return 'select';
        case 'p': return 'pan';
        default: return '';
    }
}

/** The shortcut highlighted in the table and the last one shown in the status line. */
interface KeyboardState { active: string; last: string; }

/**
 * Keyboard Accessibility workflow designer sample
 */
export class KeyboardAccessibility extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;
    public state: KeyboardState = { active: '', last: '' };
    private timer: number = 0;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(accessibilityWorkflow());
    };
    public onKey = (keyboardEvent: React.KeyboardEvent<HTMLDivElement>): void => {
        const target: HTMLElement = keyboardEvent.target as HTMLElement;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.closest('.e-dialog')) {
            return;
        }
        const shortcutId: string = matchShortcut(keyboardEvent.nativeEvent);
        if (!shortcutId) {
            return;
        }
        const shortcut: Shortcut = KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.id === shortcutId)[0];
        this.setState({ active: shortcutId, last: shortcut.keys[0].join(' + ') + ': ' + shortcut.action });
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => this.setState({ active: '' }), 1500);
    };

    public componentWillUnmount(): void {
        window.clearTimeout(this.timer);
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <div className='wf-layout'>
                        <div className='wf-designer' onKeyDownCapture={this.onKey}>
                            <WorkflowDesignerComponent
                                style={{ border: "1px solid #e5e7eb" }}
                                ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                                id='workflow'
                                height='620px'
                                notificationRequested={simulatedNotify}
                                created={this.onCreated}
                            />
                        </div>
                        <aside className='wf-panel wf-panel-wide wf-panel-scroll' aria-label='Keyboard shortcuts'>
                            <span className='wf-label'>Keyboard Shortcuts</span>
                            <p className='wf-status is-info' role='status' aria-live='polite'>{this.state.last || 'Click the canvas and press a shortcut.'}</p>
                            {['Execution', 'Editing', 'Navigation', 'View', 'File'].map((group: string) => (
                                <table className='kbd-table' key={group}>
                                    <caption>{group}</caption>
                                    <tbody>
                                        {KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.group === group).map((item: Shortcut) => (
                                            <tr key={item.id} className={this.state.active === item.id ? 'is-active' : ''}>
                                                <td>
                                                    {item.keys.map((combo: string[], row: number) => (
                                                        <React.Fragment key={row}>
                                                            {row > 0 && <span className='kbd-plus'>or</span>}
                                                            {combo.map((key: string, index: number) => (
                                                                <React.Fragment key={index}>
                                                                    {index > 0 && <span className='kbd-plus'>+</span>}
                                                                    <kbd className='kbd-key'>{key}</kbd>
                                                                </React.Fragment>
                                                            ))}
                                                        </React.Fragment>
                                                    ))}
                                                </td>
                                                <td>{item.action}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ))}
                        </aside>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the keyboard support of the React Workflow Designer. An expense-report workflow can be built and run without a mouse, with a shortcut reference that highlights each shortcut you press.</p>
                </div>
                <div id="description">
                    <p>Keyboard shortcuts support editing, navigation, zoom, workflow execution, and file operations. Each toolbar command has an accessible name for screen readers and displays its shortcut in the tooltip. Shortcuts are disabled when the workflow canvas is out of focus.</p>
                    <p>Select the canvas and use <strong>Alt + Arrow keys</strong> to navigate between steps. Press <strong>Enter</strong> to open the selected step in the Properties panel, <strong>Alt + N</strong> to add a step after it, or <strong>Ctrl + Enter</strong> to run or stop the workflow. The <strong>Keyboard Shortcuts</strong> panel highlights the corresponding command when a shortcut is used.</p>
                </div>
            </div>
        );
    }
}
