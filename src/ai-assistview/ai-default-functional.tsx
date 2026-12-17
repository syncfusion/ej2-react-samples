import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import './ai-default.css';
import { AIAssistViewComponent, PromptModel, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';

const Default = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const promptsData: PromptModel[] = [
        {
            response: "Ask Questions, to better understand how your prompt interacts with AI-generated or default data responses..!"
        }
    ];

    const prompts: { [key: string]: string | string[] }[] = data["defaultPromptResponseData"];

    const suggestion: string[] = data["defaultSuggestions"];

    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistance</h3>
        <p>To get started, provide input or choose a suggestion.</p>
    </div>`;

    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>();
    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        const foundPrompt = prompts.find((promptObj) => promptObj.prompt === args.prompt);
        const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
        if (!result) {
            return;
        }
        assistInstance.current.addPromptResponse(result.response);
        assistInstance.current.promptSuggestions = (foundPrompt?.suggestions as string[]) || suggestion;
    };
    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    }
    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="default-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" promptSuggestions={suggestion} promptRequest={promptRequest} stopRespondingClick={stopResponse} ref={assistInstance} bannerTemplate={bannerTemplate} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates the default AI AssistView. Type a prompt or choose a suggestion, watch the answer stream in, and stop the response while it is generating.</p>
            </div>
            <div id="description">
                <p>In this example, the sample demonstrates the following:</p>
                <ul>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner shown before the first prompt.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> lists suggested prompts, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the selected or typed prompt.</li>
                <li><code>enableStreaming</code> streams the answer through <code>addPromptResponse</code>. <code>stopRespondingClick</code> aborts the request.</li>
                <li><code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the current session.</li>
                </ul>
                        </div>
        </div>
    );
}
export default Default;