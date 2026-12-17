import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { FooterToolbarSettingsModel } from '@syncfusion/ej2-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getAIResponse } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-chatgpt-clone.css';

const ChatGPTClone = () => {
  const prompts: { [key: string]: string | string[] }[] = data['defaultPromptResponseData'];
  const assistInstance = useRef<AIAssistViewComponent>(null);
  const chatgptContainer = useRef<HTMLDivElement>(null);
  const isFirstPrompt = useRef<boolean>(true);
  const abortController = useRef<AbortController | undefined>();

  useEffect(() => {
    updateSampleSection();
    if (chatgptContainer.current) chatgptContainer.current.classList.add('middle-footer');
  }, []);
  
  const attachmentSettings = {
    saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
    removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
  };

  const speechToTextSettings = { enable: true };

  const promptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
    if (isFirstPrompt.current && chatgptContainer.current) {
      chatgptContainer.current.classList.remove('middle-footer');
      chatgptContainer.current.classList.add('bottom-footer');
      isFirstPrompt.current = false;
    }

    abortController.current = new AbortController();
    const response = await getAIResponse(args as any, abortController.current);
    assistInstance.current?.addPromptResponse(response as string);
  };
  const stopResponse = () => {
        if (abortController.current) {
            abortController.current.abort();
        }
    }
  return (
    <div className="control-pane">
      <div className="control-section chatgpt-clone">
        <div className="chatgpt-aiassist" id="chatgptContainer" ref={chatgptContainer}>
          <AIAssistViewComponent footerToolbarSettings={{ toolbarPosition: 'Bottom' } as FooterToolbarSettingsModel}
            id="chatgpt_aiassistview"
            promptRequest={promptRequest}
            stopRespondingClick={stopResponse}
            showHeader={false}
            promptPlaceholder="Ask anything"
            enableAttachments={true}
            speechToTextSettings={speechToTextSettings}
            bannerTemplate={`<div class="banner-content"><div class="chatgpt-header"><h3>Where should we begin?</h3></div></div>`}
            attachmentSettings={attachmentSettings}
            ref={assistInstance} showConversationHistory={true} />
        </div>
      </div>

      <div id="action-description">
          <p>This sample demonstrates a ChatGPT-like AI AssistView. The prompt starts centered, then moves to the bottom after the first message. Attach files or speak a prompt, and stop the response while it is generating.</p>
      </div>
      <div id="description">
          <p>In this example, the sample demonstrates the following:</p>
          <ul>
          <li><code>showHeader</code> is <code>false</code>, and <code>promptPlaceholder</code> is set to "Ask anything".</li>
          <li><code>bannerTemplate</code> shows the greeting. The footer starts centered and moves to the bottom on the first prompt.</li>
          <li><code>enableAttachments</code> and <code>attachmentSettings</code> allow file upload and removal. <code>speechToTextSettings</code> enables the microphone.</li>
          <li><code>footerToolbarSettings</code> places the footer toolbar at the bottom. <code>promptRequest</code> adds the answer with <code>addPromptResponse</code>, and <code>stopRespondingClick</code> aborts the request.</li>
          </ul>
            </div>
    </div>
  );
};

export default ChatGPTClone;