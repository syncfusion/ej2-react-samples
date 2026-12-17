import * as React from 'react';
import { AgentActivityPrimitive, ApprovalCardPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-agent-activity.css';

function setup(): () => void {
    var SCRIPT: any[] = [
        { label: 'Search', status: 'Pending' },
        { label: 'Check order history', status: 'Pending' },
        { label: 'Draft the reply', status: 'Pending' }
    ];
    var live: any = new AgentActivityPrimitive({
        agentName: 'Support agent', status: 'Queued', runId: 'live',
        queuePosition: 2, queueLength: 3, allowPause: true, allowStop: true, allowRetry: true,
        showSteps: true, showProgress: false, steps: SCRIPT.slice(),
        pause: function () { pauseRun(); },
        resume: function () { resumeRun(); },
        stop: function () { finish('Cancelled'); },
        retry: function () { startFailure(); },
        review: function () { openApproval(live, '#approval'); }
    }, '#live');

    var approvalHost = document.getElementById('approval');
    var approval: any = null;
    var timer: any = 0;
    var extraTimers: any[] = [];
    var failing: boolean = false;

    var restartButton = document.getElementById('restart');
    var failButton = document.getElementById('fail');
    var onRestart = function (): void { startRun(false); };
    var onFail = function (): void { startFailure(); };
    restartButton.addEventListener('click', onRestart);
    failButton.addEventListener('click', onFail);

    startRun(false);

    function startRun(fail: any) {
        failing = fail;
        window.clearTimeout(timer);
        closeApproval();
        live.setProperties({
            status: 'Queued', queuePosition: 2, queueLength: 3, steps: SCRIPT.slice(),
            startedAt: null, pausedAt: null, pausedTotalMs: 0, durationMs: null, errorText: ''
        });
        timer = window.setTimeout(function () { enterRunning(0); }, 1500);
    }

    function startFailure() {
        startRun(true);
    }

    function enterRunning(index: any) {
        live.setProperties({
            status: 'Running', startedAt: live.startedAt || Date.now(), pausedAt: null,
            steps: mark(index, 'Active')
        });
        if (failing && index === 1) {
            timer = window.setTimeout(function () { finish('Failed'); }, 1500);
            return;
        }
        if (index === 1) {
            timer = window.setTimeout(waitForApproval, 1500);
            return;
        }
        timer = window.setTimeout(function () { advance(index); }, 1500);
    }

    function advance(index: any) {
        var next = mark(index, 'Completed');
        if (index + 1 < next.length) {
            live.steps = next;
            live.dataBind();
            enterRunning(index + 1);
            return;
        }
        live.steps = next;
        finish('Completed');
    }

    function waitForApproval() {
        live.setProperties({
            status: 'Waiting', waitReason: 'Approval', steps: mark(1, 'Active'),
            waitMessage: 'The agent needs your approval to send the reply.'
        });
        openApproval(live, '#approval');
    }

    function pauseRun() {
        window.clearTimeout(timer);
        live.setProperties({ status: 'Paused', pausedAt: Date.now() });
    }

    function resumeRun() {
        var pausedAt = live.pausedAt;
        var extra = pausedAt ? Date.now() - pausedAt : 0;
        live.setProperties({ status: 'Running', pausedAt: null, pausedTotalMs: (live.pausedTotalMs || 0) + extra });
        timer = window.setTimeout(function () { advance(1); }, 1500);
    }

    function finish(status: any) {
        window.clearTimeout(timer);
        closeApproval();
        var stepsNow = status === 'Failed' ? mark(1, 'Failed') : mark(-1, null);
        live.setProperties({
            status: status, steps: stepsNow, pausedAt: null,
            durationMs: live.elapsedMs() || 1000,
            errorText: status === 'Failed' ? 'order service timed out' : ''
        });
    }

    function mark(index: any, status: any) {
        var copy: any[] = [];
        var current = live.steps || [];
        for (var i = 0; i < current.length; i++) {
            copy.push({ label: current[i].label, status: i === index ? status : current[i].status });
        }
        return copy;
    }

    function openApproval(owner: any, selector: any) {
        closeApproval();
        var host: any = document.querySelector(selector);
        approval = new ApprovalCardPrimitive({
            title: 'Send the reply', risk: 'Medium', reason: 'The agent needs your approval to send the reply.',
            args: { to: 'customer@contoso.com', subject: 'Your order' },
            preview: { type: 'Command', command: 'send-reply --order 1042' },
            decision: function (args) { resolve(owner, args); }
        }, host);
        host.hidden = false;
    }

    function resolve(owner: any, args: any) {
        if (approval && !approval.isDestroyed) {
            approval.setProperties({
                state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                resolution: { decision: args.decision, by: 'Demo user', at: Date.now(), reason: args.reason }
            });
        }
        extraTimers.push(window.setTimeout(function () {
            closeApproval();
            if (owner === live) {
                if (args.decision === 'Reject') {
                    live.errorText = args.reason || 'The reply was rejected.';
                    finish('Cancelled');
                    return;
                }
                live.steps = mark(1, 'Completed');
                enterRunning(2);
            } else {
                owner.status = args.decision === 'Reject' ? 'Cancelled' : 'Running';
                owner.errorText = args.decision === 'Reject' ? (args.reason || 'Rejected') : '';
                owner.dataBind();
            }
        }, 600));
    }

    function closeApproval() {
        if (approval && !approval.isDestroyed) {
            approval.destroy();
        }
        approval = null;
        approvalHost.hidden = true;
        var galleryHost = document.getElementById('gallery-approval');
        if (galleryHost) {
            galleryHost.hidden = true;
        }
    }

    return function (): void {
        window.clearTimeout(timer);
        extraTimers.forEach(function (id: any): void { window.clearTimeout(id); });
        restartButton.removeEventListener('click', onRestart);
        failButton.removeEventListener('click', onFail);
        if (approval && !approval.isDestroyed) {
            approval.destroy();
        }
        approval = null;
        live.destroy();
    };
}

export class AgentActivity extends SampleBase<{}, {}> {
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
                    <div className="primitive-agent-activity">
                        <section className="demo-section">
                            <h4>Simulated run</h4>
                            <p>The demo owns status. Pause, Resume, Stop, Retry and Review only raise events.</p>
                            <p>
                                <button type="button" className="e-btn" id="restart">Restart</button>
                                <button type="button" className="e-btn" id="fail">Simulate failure</button>
                            </p>
                            <div id="live"></div>
                            <div id="approval" hidden></div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Agent Activity primitive, which shows the live status, steps and progress of an agent run.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>AgentActivityPrimitive</code> shows the run status, queue position, steps and elapsed time. The application owns the status; the Pause, Resume, Stop, Retry and Review buttons only raise the <code>pause</code>, <code>resume</code>, <code>stop</code>, <code>retry</code> and <code>review</code> events. In this sample, Review opens an <code>ApprovalCardPrimitive</code> and its decision continues or cancels the run. The second section shows one card for every status.</p>
                </div>
            </div>
        );
    }
}
