import * as React from 'react';
import './ai-text-to-speech.css';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as data from './promptResponseData.json';

const promptResponseData = (data as any).defaultPromptResponseData || data;

export class TextToSpeech extends SampleBase<{}, {}> {

    public aiAssistViewObj: AIAssistViewComponent;
    
    private abortController: AbortController | undefined;

    private prompts = [
        {
            prompt: "What is AI?",
            response: "AI stands for Artificial Intelligence, enabling machines to mimic human intelligence for tasks such as learning, problem-solving, and decision-making."
        }
    ];

    constructor(props: {}) {
        super(props);
    }

    public responseToolbarSettings = {
        items: [
            { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
            { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
            { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
            { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
        ]
    };

    public onPromptRequest = async (args: PromptRequestEventArgs) => {
        if (!this.aiAssistViewObj) return;
        this.abortController = new AbortController();
        try {
            const result = await getOpenAIModelAssistview(args as any, this.abortController);
            if (!result) {
                return;
            }
            const response = result.response;
            if (response && typeof response === 'string') {
                this.aiAssistViewObj.addPromptResponse(response, true);
            }
        } catch (error: any) {
            this.aiAssistViewObj.addPromptResponse(
                '⚠️ Something went wrong. Please try again later.'
            );
        }
    };

    stopResponse = () => {
        if (this.abortController) {
            this.abortController.abort();
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className="control-section">
                    <div className="integration-texttospeech-section">
                        <AIAssistViewComponent id="aiAssistView" ref={(assistview) => { this.aiAssistViewObj = assistview }} prompts={this.prompts} promptRequest={this.onPromptRequest} responseToolbarSettings={this.responseToolbarSettings} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates text-to-speech in AI AssistView. A seeded answer can be read aloud, and new prompts stream a response you can stop while it is generating.</p>
                </div>
                <div id="description">
                    <p>In this example, the sample demonstrates the following:</p>
                    <ul>
                    <li><code>responseToolbarSettings</code> adds Copy, Read Aloud, Like, and Need Improvement on each response.</li>
                    <li><code>prompts</code> seeds one question and answer so Read Aloud is available immediately.</li>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles new prompts. <code>enableStreaming</code> streams the answer through <code>addPromptResponse</code>, and <code>stopRespondingClick</code> aborts it.</li>
                    <li>The Marked library is loaded for Markdown in the response. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</li>
                    </ul>
                                </div>
            </div>
        );
    }
}