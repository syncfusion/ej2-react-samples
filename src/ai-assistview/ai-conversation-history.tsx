import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-conversation-history.css';

export class ConversationHistory extends SampleBase<{}, {}> {
    suggestion: string[] = data['conversationHistorySuggestions'];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-history"></div>
        <h3>Conversation History</h3>
        <p>Start a conversation, then open the history panel to return to an earlier one.</p>
    </div>`;

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result || !result.response) {
            return;
        }
        this.assistInstance.addPromptResponse(result.response, true);
        this.assistInstance.promptSuggestions = this.suggestion;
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
                    <div className="conversation-history-aiassistview">
                        <AIAssistViewComponent id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} conversationStorage="Memory" promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the conversation history of the AI AssistView control. Earlier conversations stay available from the history panel.</p>
                </div>
                <div id="description">
                    <p>In this example, the sample does not set a history property. The history panel is the control default, so earlier conversations can be opened again from that panel.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends each prompt to the AI service, and <code>addPromptResponse</code> adds the answer. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        );
    }
}
