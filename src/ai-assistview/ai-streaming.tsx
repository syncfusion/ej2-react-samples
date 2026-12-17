import * as React from 'react';
import './ai-streaming.css';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as data from './promptResponseData.json';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';

export class Streaming extends SampleBase<{}, {}> {

    streamingAIAssistView: AIAssistViewComponent;
    private abortController: AbortController | undefined;
    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistance</h3>
        <p>To get started, provide input or choose a suggestion.</p>
    </div>`;

    prompts: any[] = data["streamingPromptResponseData"];

    suggestion: string[] = data["streamingSuggestions"];

    onPromptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        let streamingResponse: any = this.prompts.find((data: any) => data.prompt === args.prompt);
        let response: string = "For real-time prompt processing, connect the AI AssistView control to your preferred AI service, such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials to authenticate and enable seamless integration.";
        
        try {
            const result = await getOpenAIModelAssistview(args as any, this.abortController);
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
        
        this.streamingAIAssistView.addPromptResponse(response, true);
        this.streamingAIAssistView.promptSuggestions = streamingResponse?.suggestions || this.suggestion;
    }

    stopResponse = () => {
        if (this.abortController) {
            this.abortController.abort();
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className="control-section">
                    <div className="stream-aiassistview">
                        <AIAssistViewComponent id="streamAssistView" ref={aiassistView => (this.streamingAIAssistView = aiassistView)} promptSuggestions={this.suggestion} promptRequest={this.onPromptRequest} stopRespondingClick={this.stopResponse} bannerTemplate={this.bannerTemplate} conversationStorage="Memory" showConversationHistory={true}></AIAssistViewComponent>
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
}