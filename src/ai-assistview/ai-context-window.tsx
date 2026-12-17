import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-context-window.css';

export class ContextWindow extends SampleBase<{}, {}> {
    suggestion: string[] = data['contextWindowSuggestions'];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-data-bars"></div>
        <h3>Context Window</h3>
        <p>Send a few prompts and watch the context window indicator as the conversation grows.</p>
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
                    <div className="context-window-aiassistview">
                        <AIAssistViewComponent id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} conversationStorage="Memory" promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the context window of the AI AssistView control. The prompt input shows how much of the model's context window the conversation uses.</p>
                </div>
                <div id="description">
                    <p>In this example, the sample does not set a context-window property. The indicator is the control default: as the conversation grows, the prompt input shows how much of the model's context window is in use.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends each prompt to the AI service, and <code>addPromptResponse</code> adds the answer. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        );
    }
}
