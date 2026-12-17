import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { Button } from '@syncfusion/ej2-buttons';
import { DropDownButton, MenuEventArgs } from '@syncfusion/ej2-splitbuttons';
import { updateSampleSection } from '../common/sample-base';
import { getAIResponse } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-gemini-clone.css';

interface ModelItem {
  text: string;
  description: string;
}

const GeminiClone = () => {
  const prompts: { [key: string]: string | string[] }[] = data["geminiPromptResponseData"];

  const assistInstance = useRef<AIAssistViewComponent>(null);
  const geminiContainer = useRef<HTMLDivElement>(null);
  const modelDropdown = useRef<DropDownButton | null>(null);
  const isFirstPrompt = useRef<boolean>(true);
  const currentModel = useRef<string>('Fast');
  const abortControllerRef = useRef<AbortController | undefined>();

  useEffect(() => {
    updateSampleSection();
    if (geminiContainer.current) {
      geminiContainer.current.classList.add('middle-footer');
    }
    initializeActionButtons();
  }, []);

  const attachmentSettings = {
    saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
    removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
  };

  const speechToTextSettings = { enable: true };

  const toggleButtons = (): void => {
    if (!assistInstance.current) return;
    const sendBtn = (assistInstance.current.element.querySelector('.e-assist-send') as any)?.parentElement;
    const audioBtn = assistInstance.current.element.querySelector('.e-assistview-speech-to-text');

    const hasPrompt = false;
    // assistInstance.current.prompt &&
    // assistInstance.current.prompt
    //   .replace(/<br\s*\/?>/gi, '')
    //   .replace(/&nbsp;/gi, '')
    //   .replace(/\s+/g, '')
    //   .trim();

    if (hasPrompt) {
      if (sendBtn) sendBtn.style.display = 'block';
      if (audioBtn) (audioBtn as any).style.display = 'none';
    } else {
      if (sendBtn) sendBtn.style.display = 'none';
      if (audioBtn) (audioBtn as any).style.display = 'block';
    }
  };

  // Mirrors the TS `created()` — footer DOM is ready, #custombtn exists.
  const onAssistCreated = (): void => {
    initializeModelDropdown();
    toggleButtons();
  };

  const initializeModelDropdown = (): void => {
    const items: ModelItem[] = [
      { text: 'Fast',     description: 'Answers quickly' },
      { text: 'Thinking', description: 'Solve complex problems' },
      { text: 'Pro',      description: 'Advanced maths and code with 3.1 Pro' }
    ];

    const btnElem = document.getElementById('custombtn');
    // if (btnElem) {
    if (false) {
      const dropdown = new DropDownButton({
        items,
        cssClass: 'e-flat gemini_model',
        beforeItemRender: (args: MenuEventArgs) => {
          const item = args.item as ModelItem;
          args.element.innerHTML = `
            <div class="model-item">
              <div class="model-content">
                <div class="model-name">${item.text}</div>
                <div class="model-description">${item.description}</div>
              </div>
            </div>`;
          if (currentModel.current === item.text) {
            args.element.classList.add('e-selected');
          }
        },
        select: (args: MenuEventArgs) => {
          currentModel.current = args.item.text;
          if (modelDropdown.current) modelDropdown.current.content = args.item.text;
        }
      });
      dropdown.appendTo(btnElem);
      modelDropdown.current = dropdown;
    }
  };

  const initializeActionButtons = (): void => {
    const buttons = [
      { id: 'imgBtn',   icon: 'e-icons e-image' },
      { id: 'iplBtn',   icon: 'e-icons e-callout' },
      { id: 'musicBtn', icon: 'e-icons e-play' },
      { id: 'writeBtn', icon: '' }
    ];
    buttons.forEach((btn) => {
      const element = document.getElementById(btn.id);
      if (element) new Button({ iconCss: btn.icon }).appendTo(element);
    });
  };

  const promptRequest = async (args: PromptRequestEventArgs) => {
    if (isFirstPrompt.current && geminiContainer.current) {
      geminiContainer.current.classList.remove('middle-footer');
      geminiContainer.current.classList.add('bottom-footer');
      isFirstPrompt.current = false;
    }

    abortControllerRef.current = new AbortController();
    const response = await getAIResponse(args as any, abortControllerRef.current);
    if (assistInstance.current) {
      assistInstance.current.addPromptResponse(response as string);
      toggleButtons();
    }
  };

  const stopResponse = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }

  const promptChanged = (): void => {
    toggleButtons();
  };

  return (
    <div className='control-pane'>
      <div className="control-section gemini-clone">
        <div className="gemini-aiassist" id="geminiContainer" ref={geminiContainer}>
          <AIAssistViewComponent
            id="gemini_aiassistview"
            promptRequest={promptRequest}
            stopRespondingClick={stopResponse}
            showHeader={false}
            promptPlaceholder="Ask Gemini"
            enableAttachments={true}
           
            speechToTextSettings={speechToTextSettings}
            bannerTemplate={`<div class="banner-content"><div class="gemini-header"><h3>Meet Gemini, your personal AI assistant</h3></div></div>`}
            attachmentSettings={attachmentSettings}
            created={onAssistCreated}
            ref={assistInstance} showConversationHistory={true} />
          <div id="buttonsContainer" className="gemini-buttons-container">
            <button id="imgBtn">Create image</button>
            <button id="iplBtn">Follow IPL</button>
            <button id="musicBtn">Create Music</button>
            <button id="writeBtn">Write anything</button>
          </div>
        </div>
      </div>

      <div id="action-description">
        <p>This sample demonstrates a Gemini-like AI AssistView. Attach files, speak a prompt, or pick a model from the footer. The microphone is shown when the prompt is empty, and Send is shown when it has text.</p>
      </div>
      <div id="description">
          <p>In this example, the sample demonstrates the following:</p>
          <ul>
          <li><code>showHeader</code> is <code>false</code>. <code>promptPlaceholder</code> and <code>bannerTemplate</code> set the greeting. The footer starts centered and moves to the bottom on the first prompt.</li>
          <li><code>enableAttachments</code> and <code>attachmentSettings</code> allow file upload and removal. <code>speechToTextSettings</code> enables the microphone.</li>
          <li><code>promptChanged</code> swaps the microphone and Send button based on whether the prompt has text.</li>
          <li>The <code>created</code> handler builds a Fast, Thinking, and Pro model menu, but does not append it. Image, callout, play, and write buttons are appended in the page.</li>
          <li><code>footerToolbarSettings</code> places the footer toolbar at the bottom. <code>promptRequest</code> adds the answer with <code>addPromptResponse</code>, and <code>stopRespondingClick</code> aborts the request.</li>
          </ul>
            </div>
    </div>
  );
};

export default GeminiClone;