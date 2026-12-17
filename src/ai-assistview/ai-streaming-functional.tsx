import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-streaming.css';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as data from './promptResponseData.json';

const Streaming = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const streamingAIAssistView = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>();
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistance</h3>
        <p>To get started, provide input or choose a suggestion.</p>
    </div>`;

    const prompts: any[] = data["streamingPromptResponseData"];

    const suggestion: string[] = data["streamingSuggestions"];

    const onPromptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        let streamingResponse: any = prompts.find((data: any) => data.prompt === args.prompt);
        let response: string = "For real-time prompt processing, connect the AI AssistView control to your preferred AI service, such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials to authenticate and enable seamless integration.";
        
        try {
            const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
            if (!result) {
                return;
            }
            const aiResponse = result.response;
            if (aiResponse && typeof aiResponse === 'string') {
                response = aiResponse;
            }
        } catch (error) {
            console.error('Error getting AI response:', error);
        }
        
        streamingAIAssistView.current.addPromptResponse(response, true);
        streamingAIAssistView.current.promptSuggestions = streamingResponse?.suggestions || suggestion;
    }

    const stopResponse = () => {
        if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        }
    }

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="stream-aiassistview">
                    <AIAssistViewComponent id="streamAssistView" ref={streamingAIAssistView} promptSuggestions={suggestion} promptRequest={onPromptRequest} stopRespondingClick={stopResponse} bannerTemplate={bannerTemplate} conversationStorage="Memory" showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates streaming responses in AI AssistView. Send a prompt or pick a suggestion and watch the answer stream in. Stop the response while it is generating.</p>
            </div>
            <div id="description">
                <p>In this example, the sample demonstrates the following:</p>
                <ul>
                <li><code>enableStreaming</code> turns streaming on. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#addpromptresponse">addPromptResponse</a> adds the streamed answer.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt, and <code>stopRespondingClick</code> aborts the request.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers follow-up prompts after each response.</li>
                </ul>
                        </div>
        </div>
    );
}
export default Streaming;