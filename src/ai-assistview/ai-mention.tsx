import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getAIResponse } from '../common/ai-service';
import * as data from './mentionData.json';
import './ai-mention.css';

export class Mentions extends SampleBase<{}, {}> {

  suggestion: string[] = data["mentionSuggestions"];
  agentPrompts = data['agentPrompts'];
  commandPrompts = data['commandPrompts'];

  assistInstance: AIAssistViewComponent;
  abortController: AbortController | undefined;

  bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistant with Mentions</h3>
        <p>Use mentions to quickly access contextual options and enhance prompts within the AI AssistView.</p>
    </div>`;

  buildSystemPrompt = (mentions: any[]): string => {
    const prompts: string[] = [];

    mentions.forEach((mention) => {
      const name = mention.itemData.id;

      if (this.agentPrompts[name]) {
        prompts.push(this.agentPrompts[name]);
      }

      if (this.commandPrompts[name]) {
        prompts.push(this.commandPrompts[name]);
      }
    });

    const selectedCount = (mentions && mentions.length) || 0;
    if (selectedCount > 1) {
      prompts.unshift(
        'Composition: ' + selectedCount + ' mentions are active. ' +
        'Produce a single response that respects every selected agent scope and applies every selected command in order. ' +
        'Commands format the agents\' content; never let one agent override another. '
      );
    }

    return prompts.join('\n\n');
  };

  promptRequest = async (args: PromptRequestEventArgs) => {
    this.abortController = new AbortController();
    try {
      const aiArgs = {
          prompt: args.prompt,
          systemPrompt: this.buildSystemPrompt(args.mentions || [])
      };
      const reply = await getAIResponse(aiArgs, this.abortController);
      const response = aiArgs.systemPrompt && reply?.response ? reply.response : reply;
      this.assistInstance.addPromptResponse(response);
    } catch (error) {
        this.assistInstance.addPromptResponse("We could not reach the AI service; please try again later.");
    }
    this.assistInstance.promptSuggestions = this.suggestion;
  };

  onCreated = (): void => {
    const assistViewElement = document.getElementById('aiAssistView') as any;
    this.assistInstance = assistViewElement.ej2_instances[0];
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
          <div className="mention-aiassistview">
            <AIAssistViewComponent id="aiAssistView" promptPlaceholder="Type a prompt and use '/' for commands or '@' for agents..." bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} created={this.onCreated} ref={aiassistView => (this.assistInstance = aiassistView)} showConversationHistory={true}></AIAssistViewComponent>
          </div>
        </div>

        <div id="action-description">
          <p>This sample demonstrates the mention support capabilities of the AI AssistView component. Mentions can be referenced directly within prompts, enabling intelligent and context-aware interactions.</p>
        </div>
        <div id="description">
          <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#mentions">mentions</a> property is used to configure multiple mention sources, enabling users to quickly access contextual actions within the AI AssistView. The <code>@</code> mentions expose purpose-bound agents such as <strong>TechSupport</strong>, <strong>HRAssistant</strong>, and <strong>KnowledgeBase</strong>; the <code>/</code> mentions expose use-case commands such as <strong>/table</strong>, <strong>/rewrite</strong>, and <strong>/checklist</strong>. The <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner content, and the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> event processes the selected mentions and generates responses based on the chosen agents and commands.</p>
        </div>
      </div>
    )
  }
}