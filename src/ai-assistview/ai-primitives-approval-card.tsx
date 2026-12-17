import * as React from 'react';
import { ApprovalCardPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-approval-card.css';

function setup(): () => void {
    const timers: number[] = [];

    // Simulates the backend: after a short delay, records the decision on the card.
    function backend(card: any, args: any): void {
        timers.push(window.setTimeout((): void => {
            if (card.isDestroyed) {
                return;
            }
            card.setProperties({
                state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
            });
        }, 900));
    }

    // 1. Send email: Fields preview and Fields edit, Medium risk, Approve label "Send".
    const email: any = new ApprovalCardPrimitive({
        title: 'Send email', subtitle: 'Support agent', risk: 'Medium', approveText: 'Send',
        reason: 'The customer asked for a refund confirmation.',
        affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
        args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.\n\nBest regards' },
        preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
        edit: (args: any): void => {
            if (args.action === 'Apply' && !args.cancel && email.affectedItems && email.affectedItems[0]) {
                email.affectedItems[0].label = String(args.args.to);
            }
        },
        editMode: 'Fields',
        editableFields: [
            { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
            { key: 'subject', label: 'Subject', required: true },
            { key: 'body', label: 'Body', type: 'MultilineText' }
        ],
        resolvedText: { Approved: 'Sent' },
        decision: (args: any): void => { backend(email, args); }
    }, '#email');

    return (): void => {
        timers.forEach((id: number): void => window.clearTimeout(id));
        email.destroy();
    };
}

export class ApprovalCard extends SampleBase<{}, {}> {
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
                    <div className="primitive-approval-card">
                        <section className="demo-section">
                            <h4>Send email</h4>
                            <div id="email"></div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Approval Card primitive, which asks the user to approve, edit or reject an action an agent wants to take.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>ApprovalCardPrimitive</code> shows the risk, reason, affected items and a preview (Fields, Diff or Command) of the proposed action. Users can edit the arguments as fields, a selection or JSON, and then approve or reject. The application owns <code>state</code>: a simulated backend receives the <code>decision</code> event, waits, and then sets <code>state</code> and <code>resolution</code>.</p>
                </div>
            </div>
        );
    }
}
