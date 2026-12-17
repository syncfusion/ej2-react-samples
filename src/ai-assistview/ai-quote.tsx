import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-quote.css';

export class QuoteReply extends SampleBase<{}, {}> {
    suggestion: string[] = [
        'Summarize the key points of quote reply',
        'How do I quote part of an answer?'
    ];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-blockquote"></div>
        <h3>Quote Reply</h3>
        <p>Select text in an answer, then choose Quote in reply or press Alt+Q.</p>
    </div>`;

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const response = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!response) {
            return;
        }
        this.assistInstance.addPromptResponse(response.response || response, true);
        this.assistInstance.promptSuggestions = data['defaultSuggestions'];
    };

    stopResponse = () => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className="control-section">
                    <div className="quote-reply-aiassistview">
                        <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the quote reply feature of the AI AssistView control. Selecting text in an answer quotes that text in the next prompt so the model can respond to a specific part of the conversation.</p>
                </div>
                <div id="description">
                    <p>In this example, select text in an assistant answer and choose <b>Quote in reply</b> (keyboard: <code>Alt+Q</code>). The quoted text is shown above the prompt input and is sent with the next prompt. This sample does not call <code>setQuotedText</code>.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt, and <code>addPromptResponse</code> adds the answer. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers follow-up prompts, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        );
    }
}
