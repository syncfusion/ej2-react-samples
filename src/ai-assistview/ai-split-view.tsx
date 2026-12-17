import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-split-view.css';

export class SplitView extends SampleBase<{}, {}> {
    suggestion: string[] = [
        'Fix the month bug in utils.ts',
        'Add JSDoc comments to utils.ts'
    ];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-split-vertical"></div>
        <h3>Split View</h3>
        <p>Open up to 6 conversations at once, arranged in 3 rows and 3 columns.</p>
    </div>`;

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const view: any = this.assistInstance;
        const result = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result) {
            return;
        }
        view.addPromptResponse(result.response, true);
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
                    <div className="split-view-aiassistview">
                        <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates split view in the AI AssistView control. You can open up to 6 conversations at once, arranged in 3 rows and 3 columns.</p>
                </div>
                <div id="description">
                    <p>In this example, split view supports a maximum of 6 panes in a 3 by 3 grid. You can drag and drop chats from the conversation history to open them side by side.</p>
                </div>
            </div>
        );
    }
}
