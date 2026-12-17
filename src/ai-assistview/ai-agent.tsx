import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-agent.css';

export class AgentPlans extends SampleBase<{}, {}> {
    suggestion: string[] = [
        'Plan a reply to the quoted answer',
        'Turn this quote into an action plan'
    ];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;
    planTimer: any;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-list-unordered"></div>
        <h3>Agent Plans</h3>
        <p>Quote an answer, then approve, edit, or reject the plan before the agent works through it.</p>
    </div>`;

    clearPlanTimer = () => {
        if (this.planTimer) {
            clearTimeout(this.planTimer);
            this.planTimer = null;
        }
    };

    planSummary = (steps: any[]) => {
        return 'The approved plan is complete.\n' + steps.map((step) => step.text).join('\n');
    };

    workThroughPlan = (planId: string, items: any[]) => {
        this.clearPlanTimer();
        const steps = (items || []).map((item, index) => {
            return typeof item === 'string' ? { id: 'step-' + (index + 1), text: item } : item;
        });
        let index = 0;
        const advance = () => {
            if (this.abortController && this.abortController.signal.aborted) {
                return;
            }
            const view: any = this.assistInstance;
            if (index > 0) {
                view.updatePlanItem(planId, steps[index - 1].id, 'complete');
            }
            if (index >= steps.length) {
                view.addPromptResponse(this.planSummary(steps));
                return;
            }
            view.updatePlanItem(planId, steps[index].id, 'in_progress');
            index += 1;
            this.planTimer = setTimeout(advance, 700);
        };
        advance();
    };

    planChanged = (args: any) => {
        if (!args || args.eventName !== 'planDecision' || !args.payload) {
            return;
        }
        if (args.payload.approved) {
            this.workThroughPlan(args.payload.planId, args.payload.items);
        } else {
            this.assistInstance.addPromptResponse('Plan rejected' + (args.payload.feedback ? ': ' + args.payload.feedback : '.'));
        }
    };

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        this.clearPlanTimer();
        const quote = (args as any).quote ? String((args as any).quote).trim() : '';
        const view: any = this.assistInstance;
        const planId = await view.proposePlan({
            title: quote ? 'Plan for the quoted reply' : 'Agent plan',
            items: [
                'Read the quoted answer',
                'Draft a focused reply',
                'Check the reply against the quote'
            ]
        });
        if (!planId) {
            const result = await getOpenAIModelAssistview(args as any, this.abortController);
            view.addPromptResponse(result.response, true);
        }
        view.promptSuggestions = data['defaultSuggestions'];
    };

    stopResponse = () => {
        this.clearPlanTimer();
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className="control-section">
                    <div className="agent-plans-aiassistview">
                        <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} showPlanProgress={true} promptSuggestions={this.suggestion} promptRequest={this.promptRequest} planChanged={this.planChanged} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates agent plans with quote reply in the AI AssistView control. A quoted answer becomes a plan the user can approve, edit, or reject before the assistant works through each step.</p>
                </div>
                <div id="description">
                    <p>In this example, send a suggestion, or quote answer text and send a prompt. <code>proposePlan</code> waits for approval. <code>planChanged</code> handles <code>planDecision</code>: approval runs <code>updatePlanItem</code> through each step, and rejection posts the feedback. <code>showPlanProgress</code> keeps the current plan above the prompt input. If no plan is proposed, the answer comes from the AI service.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> reads <code>args.quote</code> when a quote is present. <code>stopRespondingClick</code> aborts the request and the plan timer. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers follow-up prompts. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        );
    }
}
