import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { FooterToolbarSettingsModel } from '@syncfusion/ej2-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getAIResponse } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-chatgpt-clone.css';

export class ChatGPTClone extends SampleBase<{}, {}> {
  prompts: { [key: string]: string | string[] }[] = data['defaultPromptResponseData'];
  assistInstance: AIAssistViewComponent;
  chatgptContainer: HTMLElement | null;
  private isFirstPrompt: boolean = true;
  private abortController: AbortController | undefined;

  componentDidMount(): void {
    this.chatgptContainer = document.getElementById('chatgptContainer');
    if (this.chatgptContainer) this.chatgptContainer.classList.add('middle-footer');
  }

  bannerTemplate: string = `<div class="banner-content">
    <div class="chatgpt-header">
        <h3>Where should we begin?</h3>
    </div>
  </div>`;

  attachmentSettings = {
    saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
    removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
  };

  speechToTextSettings = { enable: true };

  promptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
    if (this.isFirstPrompt && this.chatgptContainer) {
      this.chatgptContainer.classList.remove('middle-footer');
      this.chatgptContainer.classList.add('bottom-footer');
      this.isFirstPrompt = false;
    }

    this.abortController = new AbortController();
    const response = await getAIResponse(args as any, this.abortController);
    this.assistInstance.addPromptResponse(response as string);
  };

  stopResponse = () => {
    if (this.abortController) {
      this.abortController.abort();
    }
  }

  render() {
    return (
      <div className="control-pane">
        <div className="control-section chatgpt-clone">
          <div className="chatgpt-aiassist" id="chatgptContainer">
            <AIAssistViewComponent footerToolbarSettings={{ toolbarPosition: 'Bottom' } as FooterToolbarSettingsModel}
              id="chatgpt_aiassistview"
              promptRequest={this.promptRequest}
              stopRespondingClick={this.stopResponse}
              showHeader={false}
              promptPlaceholder="Ask anything"
              enableAttachments={true}
              speechToTextSettings={this.speechToTextSettings}
              bannerTemplate={this.bannerTemplate}
              attachmentSettings={this.attachmentSettings}
              ref={(assist) => (this.assistInstance = assist)} showConversationHistory={true} />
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
  }
}