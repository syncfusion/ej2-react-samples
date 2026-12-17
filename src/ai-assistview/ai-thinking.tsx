import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-thinking.css';

export class Thinking extends SampleBase<{}, {}> {
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-brain"></div>
        <h3>Chain of Thoughts</h3>
        <p>Ask a decision question to see the assistant reason through each step before answering.</p>
    </div>`;

    promptSuggestions: string[] = [
        'Should I refactor this module now or ship the bug fix first?',
        'Walk through how to choose between two implementation options'
    ];

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result) {
            return;
        }
        this.assistInstance.addPromptResponse(result.response, true);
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
                    <div className="thinking-aiassistview">
                        <AIAssistViewComponent
                            id="aiAssistView"
                            ref={(assistView) => { this.assistInstance = assistView; }}
                            conversationStorage="Memory"
                            bannerTemplate={this.bannerTemplate}
                            promptSuggestions={this.promptSuggestions}
                            prompts={[({
                                prompt: 'Should I refactor this module now or ship the bug fix first?',
                                response: 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.'
                            } as any)]}
                            showToolCalls={true}
                            showReasoning={true}
                            promptRequest={this.promptRequest}
                            stopRespondingClick={this.stopResponse}
                            showConversationHistory={true}>
                        </AIAssistViewComponent>
                    </div>
                </div>

                <div id="action-description">
                    <p>This sample demonstrates chain of thoughts in AI AssistView. A seeded answer shows the steps the assistant considered before the recommendation.</p>
                </div>
                <div id="description">
                    <p>In this example, the sample seeds <code>prompts</code> with a decision question. The response includes a collapsible thinking block whose stages can be expanded, followed by a text block with the recommendation. <code>showToolCalls</code> shows those blocks, and <code>enableStreaming</code> is enabled.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> sets the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers related decision prompts.</p>
                                </div>
            </div>
        );
    }
}
