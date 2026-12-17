import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SpeechToTextComponent } from '@syncfusion/ej2-react-inputs';
import * as React from 'react';
import './ai-speech-to-text.css';
import { AIAssistViewComponent, PromptRequestEventArgs, AttachmentSettingsModel, SpeechToTextSettingsModel } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { useEffect, useRef } from 'react';

const SpeechToText = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const aiAssistViewObj = useRef(null);
    const abortControllerRef = useRef<AbortController | undefined>();

    const enableAttachments: boolean = true;
    const attachmentSettings : AttachmentSettingsModel = {
        saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
        removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
    };
    const speechToTextSettings: SpeechToTextSettingsModel = {
        enable: true
    }

    const bannerTemplate = () => {
        return (
            <div className="banner-info">
                <div className="e-icons e-listen-icon"></div>
                <h3>Speech To Text</h3>
                <p>Click the below mic-button to convert your voice to text.</p>
            </div>
        );
    };

    const onPromptRequest = async (args: PromptRequestEventArgs) => {
        if (!args?.prompt?.trim() || !aiAssistViewObj.current) return;
        abortControllerRef.current = new AbortController();
        try {
            const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
            if (!result) {
                return;
            }
            const response = result.response;
            if (response && typeof response === 'string') {
                aiAssistViewObj.current.addPromptResponse(response);
            }
        } catch (error: any) {
            console.error('Error getting AI response:', error);
            aiAssistViewObj.current.addPromptResponse(
                'For real-time prompt processing, connect the AI AssistView control to your preferred AI service.'
            );
        }
    };

    const stopResponse = () => {
        if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        }
    }

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="integration-speech-to-text-assist-section">
                    <AIAssistViewComponent conversationStorage="Memory"
                        id="aiAssistView"
                        ref={aiAssistViewObj}
                        promptRequest={onPromptRequest}
                        stopRespondingClick={stopResponse}
                        bannerTemplate={bannerTemplate}
                        attachmentSettings={attachmentSettings}
                        enableAttachments={enableAttachments}
                       
                        speechToTextSettings={speechToTextSettings} showConversationHistory={true} />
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
};

export default SpeechToText;