import * as React from 'react';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-react-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCustomStepRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { CUSTOM_STEP_COLLECTION, stepTypesWorkflow } from './data-source';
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

/**
 * Step Types workflow designer sample
 */
export class StepTypes extends SampleBase<{}, {}> {
    private WorkflowDesignerModel!: WorkflowDesignerComponent;

    public onCreated = (): void => {
        this.WorkflowDesignerModel.loadWorkflow(stepTypesWorkflow());
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-12 control-section'>
                    <WorkflowDesignerComponent
                        style={{ border: "1px solid #e5e7eb" }}
                        ref={workflowDesigner => (this.WorkflowDesignerModel = workflowDesigner)}
                        id='workflow'
                        height='760px'
                        notificationRequested={simulatedNotify}
                        stepPaletteSettings={CUSTOM_STEP_COLLECTION}
                        customStepRequested={sampleCustomActions}
                        created={this.onCreated}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates all 18 step types of the React Workflow Designer in one restock review. Low-stock products are priced, approved when over budget and ordered, and the buyer is notified.</p>
                </div>
                <div id="description">
                    <p>The step collection groups steps into <strong>Triggers</strong>, <strong>Actions</strong>, <strong>Flow</strong>, <strong>Human</strong>, <strong>AI</strong>, <strong>Output</strong>, and <strong>Custom</strong> categories. Triggers start a workflow; actions retrieve and process data; flow steps branch, loop, and wait; human steps request approval or send notifications; the AI step calls a language model; output steps format results and end each path; and custom steps pass work to your application. Select a step and open its <strong>Properties</strong> to view its configuration.</p>
                    <p>Any of the four triggers can start the review. The <strong>API Request</strong>, <strong>Filter</strong>, and <strong>Sort</strong> steps find the highest-rated low-stock products. A <strong>Loop</strong> formats each product, and <strong>Set Variable</strong> calculates the budget. Budgets over 500 require manager approval. Approved or within-budget requests reach the <strong>Custom</strong> step, which creates the purchase order. The <strong>AI</strong> step then drafts a summary, and <strong>Notify</strong> emails the buyer. If the request is declined, <strong>Notify</strong> informs the requester instead. <strong>Run Workflow</strong> to start the review.</p>
                </div>
            </div>
        );
    }
}
