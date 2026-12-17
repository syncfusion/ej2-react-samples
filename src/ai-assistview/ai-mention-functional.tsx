import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import './ai-mention.css';
import { AIAssistViewComponent, PromptModel, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { getAIResponse } from '../common/ai-service';
import * as data from './mentionData.json';

const Mentions = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = data["mentionSuggestions"];
    const agentPrompts: any = data['agentPrompts'];
    const commandPrompts: any = data['commandPrompts'];

    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistant with Mentions</h3>
        <p>Use mentions to quickly access contextual options and enhance prompts within the AI AssistView.</p>
    </div>`;

    const buildSystemPrompt = (mentions: any[]): string => {
        const prompts: string[] = [];

        mentions.forEach((mention) => {
        const name = mention.itemData.id;

        if (agentPrompts[name]) {
            prompts.push(agentPrompts[name]);
        }

        if (commandPrompts[name]) {
            prompts.push(commandPrompts[name]);
        }
        });

        const selectedCount = (mentions && mentions.length) || 0;
        if (selectedCount > 1) {
            prompts.unshift(
                'Composition: ' + selectedCount + ' mentions are active. ' +
                'Produce a single response that respects every selected agent scope and applies every selected command in order. ' +
                'Commands format the agents\' content; never let one agent override another. '
            );
        }

        return prompts.join('\n\n');
    };

    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>();
    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        try {
              const aiArgs = {
                  prompt: args.prompt,
                  systemPrompt: buildSystemPrompt(args.mentions || [])
              };
              const reply = await getAIResponse(aiArgs, abortControllerRef.current);
              const response = aiArgs.systemPrompt && reply?.response ? reply.response : reply;
              assistInstance.current.addPromptResponse(response);
            } catch (error) {
                assistInstance.current.addPromptResponse("We could not reach the AI service; please try again later.");
            }
        assistInstance.current.promptSuggestions = suggestion;
    };

    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    }
    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="mention-aiassistview">
                    <AIAssistViewComponent id="aiAssistView" promptPlaceholder="Type a prompt and use '/' for commands or '@' for agents..." promptSuggestions={suggestion} promptRequest={promptRequest} ref={assistInstance} bannerTemplate={bannerTemplate} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates the mention support capabilities of the AI AssistView component. Mentions can be referenced directly within prompts, enabling intelligent and context-aware interactions.</p>
            </div>
            <div id="description">
                <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#mentions">mentions</a> property is used to configure multiple mention sources, enabling users to quickly access contextual actions within the AI AssistView. The <code>@</code> mentions expose purpose-bound agents such as <strong>TechSupport</strong>, <strong>HRAssistant</strong>, and <strong>KnowledgeBase</strong>; the <code>/</code> mentions expose use-case commands such as <strong>/table</strong>, <strong>/rewrite</strong>, and <strong>/checklist</strong>. The <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner content, and the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> event processes the selected mentions and generates responses based on the chosen agents and commands.</p>
            </div>
        </div>
    );
}
export default Mentions;