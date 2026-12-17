import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-agent.css';

const AgentPlans = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = [
        'Plan a reply to the quoted answer',
        'Turn this quote into an action plan'
    ];
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-list-unordered"></div>
        <h3>Agent Plans</h3>
        <p>Quote an answer, then approve, edit, or reject the plan before the agent works through it.</p>
    </div>`;
    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>(undefined);
    const planTimerRef = useRef<any>(null);

    const clearPlanTimer = () => {
        if (planTimerRef.current) {
            clearTimeout(planTimerRef.current);
            planTimerRef.current = null;
        }
    };

    const planSummary = (steps: any[]) => {
        return 'The approved plan is complete.\n' + steps.map((step) => step.text).join('\n');
    };

    const workThroughPlan = (planId: string, items: any[]) => {
        clearPlanTimer();
        const steps = (items || []).map((item, index) => {
            return typeof item === 'string' ? { id: 'step-' + (index + 1), text: item } : item;
        });
        let index = 0;
        const advance = () => {
            if (abortControllerRef.current && abortControllerRef.current.signal.aborted) {
                return;
            }
            const view: any = assistInstance.current;
            if (!view) {
                return;
            }
            if (index > 0) {
                view.updatePlanItem(planId, steps[index - 1].id, 'complete');
            }
            if (index >= steps.length) {
                view.addPromptResponse(planSummary(steps));
                return;
            }
            view.updatePlanItem(planId, steps[index].id, 'in_progress');
            index += 1;
            planTimerRef.current = setTimeout(advance, 700);
        };
        advance();
    };

    const planChanged = (args: any) => {
        if (!args || args.eventName !== 'planDecision' || !args.payload) {
            return;
        }
        if (args.payload.approved) {
            workThroughPlan(args.payload.planId, args.payload.items);
        } else if (assistInstance.current) {
            assistInstance.current.addPromptResponse('Plan rejected' + (args.payload.feedback ? ': ' + args.payload.feedback : '.'));
        }
    };

    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        clearPlanTimer();
        const quote = (args as any).quote ? String((args as any).quote).trim() : '';
        const view: any = assistInstance.current;
        if (!view) {
            return;
        }
        const planId = await view.proposePlan({
            title: quote ? 'Plan for the quoted reply' : 'Agent plan',
            items: [
                'Read the quoted answer',
                'Draft a focused reply',
                'Check the reply against the quote'
            ]
        });
        if (!planId) {
            const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
            view.addPromptResponse(result.response, true);
        }
        view.promptSuggestions = data['defaultSuggestions'];
    };

    const stopResponse = () => {
        clearPlanTimer();
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    };

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="agent-plans-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={assistInstance} bannerTemplate={bannerTemplate} showPlanProgress={true} promptSuggestions={suggestion} promptRequest={promptRequest} planChanged={planChanged} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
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
};
export default AgentPlans;
