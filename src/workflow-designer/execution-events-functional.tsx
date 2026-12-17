import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import type {
    WorkflowApiRequest, WorkflowBeforeItemRemoveEventArgs, WorkflowBeforeRequestSendEventArgs,
    WorkflowBeforeStepExecuteEventArgs, WorkflowChangedEventArgs, WorkflowCustomStepRequestedEventArgs, WorkflowExecutionCompletedEventArgs,
    WorkflowExecutionError, WorkflowExecutionResult, WorkflowExecutionStepCompletedEventArgs, WorkflowExecutionStepFailedEventArgs,
    WorkflowExecutionStepStartedEventArgs, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowSelectionChangedEventArgs, WorkflowStep
} from '@syncfusion/ej2-workflow-designer';
import { CUSTOM_STEP_COLLECTION, EVENT_REFERENCE, eventsWorkflow } from './data-source';
import { updateSampleSection } from '../common/sample-base';
import './workflow-sample-layout.css';

interface EventEntry { id: number; name: string; detail: string; groupKey: string; groupTitle: string; run: boolean; }

interface EventLogState { entries: EventEntry[]; }
interface EventGroup { key: string; title: string; rows: EventEntry[]; }

/** Notify steps: delivery is simulated. The step completes with what it would have sent. */
function simulatedNotify(args: WorkflowNotificationRequestedEventArgs): void {
    const notification: Partial<WorkflowNotification> = args.notification || {};
    args.complete({
        status: 'processed', simulated: true, channel: notification.channel || 'Email',
        recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
        message: notification.message || '', completedAtUtc: new Date().toISOString()
    });
}

let purchaseOrder: number = 40210;

/** The input the purchasing and inventory Custom steps receive. */
interface ProductLine { title: string; price: number; stock: number; }
interface PurchasingInput { sku?: string; quantity?: number; budget?: number; products?: ProductLine[]; }

/** The application's own work behind the samples' Custom steps. */
function sampleCustomActions(args: WorkflowCustomStepRequestedEventArgs): void {
    const props = args.step.props || {};
    const input: PurchasingInput = (props.input || {}) as PurchasingInput;
    const actionType: string = String(props.actionType || '');
    const round = (value: number): number => Math.round(value * 100) / 100;
    switch (actionType) {
    case 'purchasing.createOrder':
        args.complete({ poNumber: 'PO-' + (purchaseOrder++), sku: input.sku, quantity: Number(input.quantity), total: round(Number(input.budget)) });
        return;
    case 'inventory.stockValue': {
        const products: ProductLine[] = Array.isArray(input.products) ? input.products : [];
        const lines = products.map((product) => ({ title: product.title, units: product.stock, value: round(product.price * product.stock) }));
        args.complete({ total: round(lines.reduce((sum: number, line: { value: number }) => sum + line.value, 0)), lines: lines });
        return;
    }
    default:
        args.fail(new Error('This sample has no host action named "' + actionType + '".'));
    }
}

function truncateText(value: object | string | undefined, limit: number = 90): string {
    let text: string;
    try { text = typeof value === 'string' ? value : JSON.stringify(value); } catch (serializationError) { text = String(value); }
    text = text === undefined ? '' : text;
    return text.length > limit ? text.slice(0, limit) + '…' : text;
}

/** The arguments worth showing for each event (the built-in log already has the full step output). */
function describeEvent(name: string, args?: object): string {
    if (name === 'executionStarted') { return 'run started'; }
    if (!args) { return ''; }
    switch (name) {
    case 'beforeStepExecute': return 'cancel: ' + !!(args as WorkflowBeforeStepExecuteEventArgs).cancel;
    case 'executionStepStarted': return 'stepType: ' + (args as WorkflowExecutionStepStartedEventArgs).step.stepType;
    case 'executionStepCompleted': return 'result: ' + truncateText((args as WorkflowExecutionStepCompletedEventArgs).response);
    case 'executionStepFailed': {
        const error: WorkflowExecutionError = (args as WorkflowExecutionStepFailedEventArgs).error;
        return (error.code ? error.code + ': ' : '') + error.message;
    }
    case 'beforeRequestSend': {
        const beforeRequestArgs = args as WorkflowBeforeRequestSendEventArgs;
        const request = beforeRequestArgs.request as WorkflowApiRequest;
        return beforeRequestArgs.requestType + ' ' + String(request.method || '') + ' ' + String(request.url || '');
    }
    case 'customStepRequested': {
        const customExecutionArgs = args as WorkflowCustomStepRequestedEventArgs;
        return 'actionType: ' + String((customExecutionArgs.step.props || {}).actionType || '') + ', input: ' + truncateText((customExecutionArgs.step.props || {}).input as object | string | undefined, 60);
    }
    case 'notificationRequested': {
        const notification: Partial<WorkflowNotification> = (args as WorkflowNotificationRequestedEventArgs).notification || {};
        return (notification.channel || 'Email') + ' to ' + (notification.to || '') + ': ' + (notification.subject || '');
    }
    case 'executionCompleted': {
        const result: WorkflowExecutionResult = (args as WorkflowExecutionCompletedEventArgs).result;
        return 'status: ' + result.status + (result.error ? ' (' + result.error.code + ')' : '');
    }
    case 'workflowChanged': return 'changeType: ' + ((args as WorkflowChangedEventArgs).changeType || 'edit');
    case 'selectionChanged': return 'selected: ' + (((args as WorkflowSelectionChangedEventArgs).selectedItem || {}).id || 'nothing');
    case 'beforeItemRemove': return 'item: ' + ((args as WorkflowBeforeItemRemoveEventArgs).item.id || '');
    default: return '';
    }
}

let entryNumber: number = 0;

/** Turns a raised event into a log entry grouped by step. */
function toEventEntry(name: string, args?: object): EventEntry {
    const step: WorkflowStep | undefined = args ? (args as { step?: WorkflowStep }).step : undefined;
    const key: string = step ? 'step-' + step.id : (/^execution/.test(name) ? 'run' : 'design');
    const title: string = step ? (step.label || step.id) + ' · ' + step.stepType : (key === 'run' ? 'Workflow run' : 'Design time');
    return { id: entryNumber++, name: name, detail: describeEvent(name, args), groupKey: key, groupTitle: title, run: key !== 'design' };
}

/** Groups logged events by the step (or run) that raised them. */
function groupEntries(entries: EventEntry[]): { key: string; title: string; rows: EventEntry[] }[] {
    const groups: { key: string; title: string; rows: EventEntry[] }[] = [];
    entries.forEach((entry: EventEntry) => {
        let group = groups.filter((existingGroup) => existingGroup.key === entry.groupKey)[0];
        if (!group) { group = { key: entry.groupKey, title: entry.groupTitle, rows: [] }; groups.push(group); }
        group.rows.push(entry);
    });
    return groups;
}

/**
 * Execution Events workflow designer sample
 */
function ExecutionEvents() {
    const workflowInstance = React.useRef<WorkflowDesignerComponent>(null);
    const [state, setStateRaw] = React.useState<EventLogState>({ entries: [] });
    function update(patch: Partial<EventLogState>): void { setStateRaw((previous: EventLogState) => Object.assign({}, previous, patch)); }
    function updateWith(change: (previous: EventLogState) => Partial<EventLogState>): void { setStateRaw((previous: EventLogState) => Object.assign({}, previous, change(previous))); }

    function onCreated(): void {
        EVENT_REFERENCE.forEach((eventReference: { name: string; when: string }) => workflowInstance.current!.addEventListener(eventReference.name, (args?: object) => record(eventReference.name, args)));
        workflowInstance.current!.loadWorkflow(eventsWorkflow());
    }
    function record(name: string, args?: object): void {
        const entry: EventEntry = toEventEntry(name, args);
        updateWith((current: EventLogState) => ({
            entries: (name === 'executionStarted' ? current.entries.filter((entry: EventEntry) => !entry.run) : current.entries).concat(entry)
        }));
    }
    function clearEvents(): void {
        update({ entries: [] });
    }

    React.useEffect(() => {
        onCreated();
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='col-lg-12 control-section'>
                <div className='wf-layout'>
                    <div className='wf-designer'>
                        <WorkflowDesignerComponent
                            style={{ border: "1px solid #e5e7eb" }}
                            ref={workflowInstance}
                            id='workflow'
                            height='640px'
                            notificationRequested={simulatedNotify}
                            stepPaletteSettings={CUSTOM_STEP_COLLECTION}
                            customStepRequested={sampleCustomActions}
                        />
                    </div>
                    <aside className='wf-panel event-panel' aria-label='Events'>
                        <div className='panel-head'>
                            <span className='wf-label'>Event Log</span>
                            <ButtonComponent onClick={clearEvents}>Clear Events</ButtonComponent>
                        </div>
                        <div className='event-groups' role='log' aria-live='polite'>
                            {groupEntries(state.entries).map((group: EventGroup) => (
                                <section key={group.key} className={'event-group' + (state.entries.length && group.key === state.entries[state.entries.length - 1].groupKey ? ' is-active' : '')}>
                                    <h4>{group.title}</h4>
                                    {group.rows.map((row: EventEntry) => (
                                        <div key={row.id} className={'event-row' + (state.entries.length && row.id === state.entries[state.entries.length - 1].id ? ' is-current' : '')}>
                                            <code>{row.name}</code>
                                            <span>{row.detail}</span>
                                        </div>
                                    ))}
                                </section>
                            ))}
                        </div>
                    </aside>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates the events that the React Workflow Designer raises while a workflow is edited and run. A stock-value check lists each event under the step that raised it.</p>
            </div>
            <div id="description">
                <p>Execution events report each stage of a workflow run: <code>executionStarted</code>, <code>executionStepStarted</code>, <code>executionStepCompleted</code>, <code>executionStepFailed</code>, and <code>executionCompleted</code>. Edit-time events, such as <code>workflowChanged</code> and <code>selectionChanged</code>, report changes made on the canvas. Use these events for logging, analytics, and custom progress displays.</p>
                <p>Select <strong>Execute</strong> to run the workflow. The workflow retrieves catalog data, calculates the stock value through the <code>customStepRequested</code> event, formats the result, and sends a notification through the <code>notificationRequested</code> event. The <strong>Event Log</strong> groups events by step and highlights the latest event. Select, move, or delete a step to view the edit-time events.</p>
            </div>
        </div>
    );
}
export default ExecutionEvents;
