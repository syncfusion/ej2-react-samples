import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { AIAssistViewComponent, PromptModel, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-attachments.css';

export class Attachments extends SampleBase<{}, {}> {
  promptsData: PromptModel[] = [
    {
      response: "Ask Questions, to better understand how your prompt interacts with AI-generated or default data responses..!"
    }
  ];
  prompts: { [key: string]: string | string[] } [] = data["defaultPromptResponseData"];

  suggestion: string [] = data["defaultSuggestions"];

  assistInstance: AIAssistViewComponent;
  abortController: AbortController | undefined;

  bannerTemplate: string = `<div class="banner-content">
    <div class="e-icons e-assistview-icon"></div>
    <h3>AI Assistance</h3>
    <p>Type your message or attach files to get started.</p>
  </div>`;

  attachmentSettings = {
      saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
      removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
  };

  
  promptRequest = async (args: PromptRequestEventArgs) => {
    this.abortController = new AbortController();
    const foundPrompt = this.prompts.find((promptObj) => promptObj.prompt === args.prompt);
    const result = await getOpenAIModelAssistview(args as any, this.abortController);
    if (!result) {
        return;
    }
    this.assistInstance.addPromptResponse(result.response);
    this.assistInstance.promptSuggestions = (foundPrompt?.suggestions as string[]) || this.suggestion;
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
            <div className="attachment-aiassistview"> 
                <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion}  enableAttachments={true}  attachmentSettings={this.attachmentSettings} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} ref={aiassistView => (this.assistInstance = aiassistView)} showConversationHistory={true}></AIAssistViewComponent>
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
    )
  }
}