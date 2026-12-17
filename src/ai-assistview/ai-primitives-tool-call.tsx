import * as React from 'react';
import { ToolCallPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-tool-call.css';

function setup(): () => void {
    var INPUT = {
        database: 'analytics',
        query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3',
        apiKey: 'demo-key-value'
    };
    var MESSAGE = 'This tool will execute a query on the production database.';
    var ROWS = [
        { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
        { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
        { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
    ];
    var STATUSES: any[] = ['Pending', 'AwaitingApproval', 'Responded', 'Running', 'Completed', 'Error', 'Denied', 'Cancelled'];
    var live: any;
    var timers: any[] = [];

    // Gallery: one card per status, each with toolName 'database_query'.
    var gallery = document.getElementById('gallery');
    var galleryCards: any[] = [];
    var galleryHosts: HTMLElement[] = [];
    STATUSES.forEach(function (status) {
        var host = document.createElement('div');
        gallery.appendChild(host);
        galleryHosts.push(host);
        galleryCards.push(new ToolCallPrimitive({
            toolName: 'database_query',
            status: status,
            input: status === 'Pending' ? null : INPUT,
            approval: {
                id: 'gallery-' + status, message: MESSAGE,
                approved: status === 'Denied' ? false : (status === 'Pending' || status === 'AwaitingApproval' ? null : true)
            },
            output: status === 'Completed' ? ROWS : null,
            errorText: status === 'Error' ? 'Connection timeout: Unable to reach database server' : '',
            progressText: status === 'Running' ? 'Querying users' : '',
            durationMs: status === 'Completed' ? 1240 : null
        }, host));
    });

    // Error and Denied cards.
    var errorCall = new ToolCallPrimitive({
        toolName: 'database_query', status: 'Error', input: INPUT, errorText: 'Connection timeout: Unable to reach database server',
        approval: { approved: true }, allowRetry: true, expanded: true
    }, '#error-call');
    var deniedCall = new ToolCallPrimitive({
        toolName: 'database_query', status: 'Denied', input: INPUT, expanded: true,
        approval: { id: 'denied-1', approved: false, reason: 'Query could impact production performance' }
    }, '#denied-call');

    function later(ms: any, action: any) {
        timers.push(window.setTimeout(action, ms));
    }

    function startFlow(): void {
        timers.forEach(function (id) { window.clearTimeout(id); });
        timers = [];
        if (live) {
            live.destroy();
        }
        live = new ToolCallPrimitive({
            toolName: 'database_query',
            serverName: 'mcp-postgres',
            status: 'Pending',
            allowCancel: true,
            approvalResponse: onApprovalResponse,
            cancel: function () {
                live.setProperties({ status: 'Cancelled', durationMs: live.startedAt ? Date.now() - live.startedAt : null });
            }
        }, '#live');
        // The input streams in, then the backend asks for approval.
        later(600, function () { live.setProperties({ input: INPUT }); });
        later(1400, function () { live.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: MESSAGE } }); });
    }

    function onApprovalResponse(args: any) {
        if (!args.approved) {
            live.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
            return;
        }
        live.setProperties({ approval: { approved: true }, status: 'Responded' });
        later(500, function () { live.setProperties({ status: 'Running', startedAt: Date.now(), progress: 0, progressText: 'Querying users' }); });
        later(1100, function () { live.setProperties({ progress: 45 }); });
        later(1700, function () { live.setProperties({ progress: 90 }); });
        later(2300, function () {
            live.setProperties({
                status: 'Completed', output: ROWS, resultSummary: '3 rows', durationMs: Date.now() - live.startedAt, progress: null, progressText: ''
            });
        });
    }

    var restart = document.getElementById('restart');
    restart.addEventListener('click', startFlow);
    startFlow();

    return function (): void {
        restart.removeEventListener('click', startFlow);
        timers.forEach(function (id: any): void { window.clearTimeout(id); });
        timers = [];
        if (live) {
            live.destroy();
            live = null;
        }
        galleryCards.concat([errorCall, deniedCall]).forEach(function (card: any): void { card.destroy(); });
        galleryHosts.forEach(function (host: HTMLElement): void { if (host.parentNode) { host.parentNode.removeChild(host); } });
    };
}

export class ToolCall extends SampleBase<{}, {}> {
    private cleanup: () => void;

    componentDidMount(): void {
        this.cleanup = setup();
    }

    componentWillUnmount(): void {
        if (this.cleanup) {
            this.cleanup();
            this.cleanup = null;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className="col-lg-12 control-section">
                    <div className="primitive-tool-call">
                        <section className="demo-section">
                            <h4>Live flow</h4>
                            <p>Pending, Awaiting Approval (Accept or Reject), Responded, Running, then Completed or Denied.</p>
                            <div className="demo-controls">
                                <button type="button" className="e-btn" id="restart">Restart the flow</button>
                            </div>
                            <div id="live"></div>
                        </section>
                        <section className="demo-section">
                            <h4>Error and Denied</h4>
                            <div className="demo-list">
                                <div id="error-call"></div>
                                <div id="denied-call"></div>
                            </div>
                        </section>
                        <section className="demo-section">
                            <h4>Gallery: one card per status</h4>
                            <div className="demo-list" id="gallery"></div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Tool Call primitive, which shows an agent tool call with its input, approval, progress and result.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>ToolCallPrimitive</code> displays one tool call in a status such as Pending, AwaitingApproval, Running, Completed, Error, Denied or Cancelled. The application owns <code>status</code> and <code>approval</code>; the control only raises events such as <code>approvalResponse</code>, <code>statusChange</code>, <code>retry</code> and <code>cancel</code>. The live flow walks through approval, running and completion, and the gallery shows one card per status.</p>
                </div>
            </div>
        );
    }
}
