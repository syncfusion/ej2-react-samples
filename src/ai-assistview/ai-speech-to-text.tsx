import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SpeechToTextComponent } from '@syncfusion/ej2-react-inputs';
import * as React from 'react';
import './ai-speech-to-text.css';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { AIAssistViewComponent, PromptRequestEventArgs, AttachmentSettingsModel, SpeechToTextSettingsModel } from '@syncfusion/ej2-react-interactive-chat';

export class SpeechToText extends SampleBase<{}, {}> {

    public aiAssistViewObj: AIAssistViewComponent;
    public speechToTextObj: SpeechToTextComponent;
    private abortController: AbortController | undefined;

    constructor(props: {}) {
        super(props);
    }

    public enableAttachments: boolean = true;
    public attachmentSettings : AttachmentSettingsModel = {
        saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
        removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
    };
    public speechToTextSettings: SpeechToTextSettingsModel = {
        enable: true
    }

    public bannerTemplate = () => {
        return (<div className="banner-info">
            <div className="e-icons e-listen-icon"></div>
            <h3>Speech To Text</h3>
            <p>Click the below mic-button to convert your voice to text.</p>
        </div>)
        }

    public onPromptRequest = async (args: PromptRequestEventArgs) => {
        if (!args?.prompt?.trim() || !this.aiAssistViewObj) return;
        this.abortController = new AbortController();
        try {
            const result = await getOpenAIModelAssistview(args as any, this.abortController);
            if (!result) {
                return;
            }
            const response = result.response;
            if (response && typeof response === 'string') {
                this.aiAssistViewObj.addPromptResponse(response);
            }
        } catch (error: any) {
            console.error('Error getting AI response:', error);
            this.aiAssistViewObj.addPromptResponse(
                'For real-time prompt processing, connect the AI AssistView control to your preferred AI service.'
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
                    <div className="integration-speech-to-text-assist-section">
                        <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={(assistview) => { this.aiAssistViewObj = assistview }} promptRequest={this.onPromptRequest} stopRespondingClick={this.stopResponse} bannerTemplate={this.bannerTemplate} enableAttachments={this.enableAttachments} attachmentSettings={this.attachmentSettings} speechToTextSettings={this.speechToTextSettings} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates speech-to-text in AI AssistView. Use the microphone to turn speech into the prompt, attach files, and stop the streamed response while it is generating.</p>
                </div>
                <div id="description">
                    <p>In this example, the sample demonstrates the following:</p>
                    <ul>
                    <li><code>speechToTextSettings</code> enables the microphone button so spoken input is transcribed into the prompt.</li>
                    <li><code>enableAttachments</code> and <code>attachmentSettings</code> allow file upload and removal.</li>
                    <li><code>footerToolbarSettings</code> places the footer toolbar at the bottom. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#toolbarsettings">toolbarSettings</a> adds a right-aligned Refresh button that clears the prompts.</li>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt. <code>enableStreaming</code> streams the answer through <code>addPromptResponse</code>, and <code>stopRespondingClick</code> aborts it. The Marked library is loaded for Markdown in the response.</li>
                    </ul>
                                </div>
            </div>
        );
    }
}