import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import './ai-attachments.css';
import { AIAssistViewComponent, PromptModel, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';

const Attachments = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const promptsData: PromptModel[] = [
        {
            response: "Ask Questions, to better understand how your prompt interacts with AI-generated or default data responses..!"
        }
    ];

    const prompts:{ [key: string]: string | string[] } [] = data["defaultPromptResponseData"];

    const suggestion: string[] = data["defaultSuggestions"];

    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistance</h3>
        <p>Type your message or attach files to get started.</p>
    </div>`;

     const attachmentSettings = {
        saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
        removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
    };

    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>();

    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        const foundPrompt = prompts.find((promptObj) => promptObj.prompt === args.prompt);
        const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
        if (!result) {
            return;
        }
        assistInstance.current.addPromptResponse(result.response);
        assistInstance.current.promptSuggestions = (foundPrompt?.suggestions as string[]) || suggestion;
    };
    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    }
    return(
        <div className='control-pane'>
            <div className="control-section">
                <div className="attachment-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" promptSuggestions={suggestion} promptRequest={promptRequest} stopRespondingClick={stopResponse} ref={assistInstance}  enableAttachments={true}  attachmentSettings= {attachmentSettings} bannerTemplate={bannerTemplate} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates file attachments in AI AssistView. Attach files with a prompt, or send a suggestion, and stop the streamed response while it is generating.</p>
            </div>
            <div id="description">
                <p>In this example, the sample demonstrates the following:</p>
                <ul>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview/#enableattachments">enableAttachments</a> turns file attachments on.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview/#attachmentsettings">attachmentSettings</a> sets <code>saveUrl</code> and <code>removeUrl</code> for upload and removal.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview/#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview/#promptsuggestions">promptSuggestions</a> offers suggested prompts.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview/#promptrequest">promptRequest</a> handles the prompt. <code>enableStreaming</code> streams the answer, and <code>stopRespondingClick</code> aborts it. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</li>
                </ul>
                        </div>
        </div>
    );
}
export default Attachments;
