import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { AIAssistViewComponent, PromptModel, ViewDirective, ViewsDirective } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-custom-views.css';
import { Button } from '@syncfusion/ej2-react-buttons';
import { TextArea } from '@syncfusion/ej2-react-inputs';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';

export class CustomViews extends SampleBase<{}, {}> {
  promptsData: PromptModel[] = [];

  prompts: { [key: string]: string | string[] }[] = data["defaultPromptResponseData"];

  assistInstance: AIAssistViewComponent;
  abortController: AbortController | undefined;

  customViewContent = (): string => {
    return `<div class="view-container"><h5>Custom view content</h5></div>`;
  };

  suggestions: string[] = data["defaultSuggestions"];

  generating: boolean = false;
  isCreated: boolean = false;

  selectTab = (index: number) => {
    if (this.assistInstance.activeView !== index) {
      this.assistInstance.activeView = index;
      this.assistInstance.dataBind();
    }
  };

  created = () => {
    if (this.isCreated) {
      return;
    }
    this.isCreated = true;
    var textareaObj: TextArea = new TextArea({
      placeholder: "Enter your prompt...",
      rows: 5,
      resizeMode: 'None',
      input: (e) => {
        generateBtn.disabled = !e.value;
      }
    });
    textareaObj.appendTo('#promptTextarea');

    var generateBtn: Button = new Button({ cssClass: 'e-primary generate-btn', content: 'Generate Prompt', disabled: true });
    generateBtn.appendTo('#generateBtn');
    generateBtn.element.addEventListener('click', () => {
      var promptValue = textareaObj.value;
      if (promptValue && !this.generating) {
        this.generating = true;
        textareaObj.value = '';
        generateBtn.disabled = true;
        this.updateResponseView(promptValue);
        this.selectTab(2);
      }
    });

    const suggestionsList = this.assistInstance.element.querySelector('.view-container .suggestions');
    if (suggestionsList) {
      suggestionsList.addEventListener('click', (e) => {
        if ((e.target as any).classList.contains('suggestion-item')) {
          textareaObj.value = (e.target as any).textContent;
          textareaObj.dataBind();
          generateBtn.disabled = false;
        }
      });
    }
  };

  updateResponseView = (prompt: string) => {
    var responseView = this.assistInstance.element.querySelector('.response-view');
    var separatorElem = '<hr style="height: 1px;margin: 0;">';
    var responseItemElem = `<div class="responseItemContent e-card">
                                  <div class="response-header"><b>Prompt:</b> ${prompt}</div>${separatorElem}
                                  <div class="assist-loading-content">
                                    <div class="e-skeleton e-skeleton-text e-shimmer-wave" style="width: 100%; height: 20px;"></div>
                                    <div class="e-skeleton e-skeleton-text e-shimmer-wave" style="width: 80%; height: 20px;"></div>
                                    <div class="e-skeleton e-skeleton-text e-shimmer-wave" style="width: 100%; height: 20px;"></div>
                                  </div>
                                  ${separatorElem}
                                  <div class="options">
                                    <button id="copyBtn" class="e-btn e-normal e-skeleton e-shimmer-wave">Copy</button>
                                  </div>
                              </div>`;
    var defaultResponse = responseView.querySelector('.default-response');
    if (defaultResponse) {
      defaultResponse.remove();
    }
    responseView.innerHTML = responseItemElem + responseView.innerHTML;
    setTimeout(async () => {
      this.abortController = new AbortController();
      var args = { prompt };
      var result = await getOpenAIModelAssistview(args as any, this.abortController);
      this.generating = false;
      if (!result) {
        return;
      }
      responseView.children[0].querySelector('.assist-loading-content').innerHTML = result.response as string;
      var copyBtn = responseView.children[0].querySelector('#copyBtn');
      copyBtn.classList.remove('e-skeleton', 'e-shimmer-wave');
      copyBtn.addEventListener('click', (e) => {
        var textToCopy = (e.target as any).parentElement.parentElement.querySelector('.assist-loading-content').textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
          copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
          }, 1000);
        });
      });
    }, 2000);
  };

  promptViewContent = () => {
    var suggestionsElem = '';
    this.suggestions.forEach((suggestion) => {
      suggestionsElem += `<li class="suggestion-item e-card">${suggestion}</li>`;
    });
    return `<div class="view-container">
                 <textarea id="promptTextarea"></textarea>
                 <button id="generateBtn"></button>
                 <ul class="suggestions">${suggestionsElem}</ul>
                 </div>`;
  };

  responseViewContent = () => {
    return `<div class="view-container response-view">
                  <div class="responseItemContent default-response e-card">
                  <span class="e-icons e-circle-info"></span>
                  No prompt provided. Please enter a prompt and click 'Generate Prompt' to see the response.</div>
              </div>`;
  };
  render() {

    return (
      <div className='control-pane'>
        <div className="control-section">
          <div className="views-aiassistview">
            <AIAssistViewComponent id="aiAssistView" layout="Full" showHeader={true} activeView={1} ref={aiassistView => (this.assistInstance = aiassistView)} created={this.created} showConversationHistory={false}>
              <ViewsDirective>
                <ViewDirective type='Custom' name='Prompt' viewTemplate={this.promptViewContent()}></ViewDirective>
                <ViewDirective type='Custom' name='Response' iconCss='e-icons e-comment-show' viewTemplate={this.responseViewContent()}></ViewDirective>
                <ViewDirective type='Custom' name='Custom' viewTemplate={this.customViewContent()}></ViewDirective>
              </ViewsDirective>
            </AIAssistViewComponent>
          </div>
        </div>

        <div id="action-description">
          <p>This sample demonstrates custom views in AI AssistView. Switch between a prompt view, a response view, and a custom view from the view header.</p>
        </div>
        <div id="description">
            <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#views">views</a> property defines three views, each with its own <code>viewTemplate</code>:</p>
            <ul>
            <li><b>Prompt</b> contains a textarea, a Generate Prompt button, and suggestions. Choosing a suggestion fills the textarea. Generate Prompt is enabled only when the textarea has text.</li>
            <li><b>Response</b> is selected by setting <code>activeView</code> after Generate Prompt. It shows a loading skeleton, then the generated answer and a Copy button.</li>
            <li><b>Custom</b> displays the custom view content.</li>
            </ul>
                </div>
      </div>
    )
  }
}