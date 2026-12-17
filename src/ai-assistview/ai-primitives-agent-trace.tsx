import * as React from 'react';
import { AgentTracePrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-agent-trace.css';

function setup(): () => void {
    // Sample traces. Times are milliseconds from the start of the trace.
    function supportTrace(): any[] {
        return [
            { id: 'run', name: 'Support agent', kind: 'Agent', agentName: 'Support', startTime: 0, endTime: 9200, status: 'Completed' },
            { id: 'plan', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', provider: 'openai', startTime: 40, endTime: 1100,
                inputTokens: 812, outputTokens: 164, cost: 0.0042, input: { messages: [{ role: 'user', content: 'Where is order 1042?' }] },
                output: { content: 'I will look the order up.' } },
            { id: 'docs', parentId: 'run', name: 'search_help_center', kind: 'Retrieval', startTime: 1150, endTime: 1900,
                input: { query: 'order status', topK: 3 }, output: { hits: 3 }, attributes: { index: 'help-center' } },
            { id: 'lookup', parentId: 'run', name: 'lookup_order', kind: 'Tool', startTime: 1950, endTime: 3100,
                input: { orderId: 1042, apiKey: 'sk-demo-1234567890abcdef' }, output: { status: 'delayed', carrier: 'DHL' } },
            { id: 'approve', parentId: 'run', name: 'Approve refund', kind: 'Approval', startTime: 3200, endTime: 6200, approval: 'Approved',
                approvedBy: 'Dana Ortiz' },
            { id: 'handoff', parentId: 'run', name: 'Hand off to billing', kind: 'Handoff', agentName: 'Support', targetAgentName: 'Billing',
                startTime: 6250, endTime: 6350 },
            { id: 'billing', parentId: 'run', name: 'Billing agent', kind: 'Agent', agentName: 'Billing', startTime: 6400, endTime: 9100 },
            { id: 'reply', parentId: 'billing', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o-mini', provider: 'openai', startTime: 6450,
                endTime: 9000, inputTokens: 1200, outputTokens: 310, cost: 0.0031, output: { content: 'Your refund has been issued.' } }
        ];
    }

    const trace: any = new AgentTracePrimitive({ traceId: 'support-1', title: 'Support agent run', spans: supportTrace() }, '#completed');

    return (): void => {
        trace.destroy();
    };
}

export class AgentTrace extends SampleBase<{}, {}> {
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
                    <div className="primitive-agent-trace">
                        <section className="demo-section">
                            <h4>Completed support trace</h4>
                            <p>Agent, Model, Retrieval, Tool, Approval, Handoff, then the Billing agent and its Model call. Select a row for its detail.</p>
                            <div id="completed"></div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Agent Trace primitive, which shows the spans of an agent run as a tree with a timeline, tokens and cost.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>AgentTracePrimitive</code> renders spans of kind Agent, Model, Retrieval, Tool, Approval and Handoff with a timeline, token and cost totals, and a detail pane. The application owns the data. The first trace is completed, the second contains failed spans that <code>nextError</code> walks through, and the third is a live trace fed through <code>upsertSpans</code> by a timer.</p>
                </div>
            </div>
        );
    }
}
