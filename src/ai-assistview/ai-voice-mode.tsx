import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-voice-mode.css';

export class VoiceMode extends SampleBase<{}, {}> {
    suggestion: string[] = data['voiceModeSuggestions'];
    voiceSettings = { enable: true };
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-audio"></div>
        <h3>Voice Mode</h3>
        <p>Use the voice button to talk, or pick a suggestion. The answer is spoken back and listening continues.</p>
    </div>`;

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result || !result.response) {
            return;
        }
        this.assistInstance.addPromptResponse(result.response, true);
        this.assistInstance.promptSuggestions = this.suggestion;
    };

    stopResponse = () => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className="control-section">
                    <div className="voice-mode-aiassistview">
                        <AIAssistViewComponent id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} voiceSettings={this.voiceSettings} conversationStorage="Memory" promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates voice mode of the AI AssistView control. The prompt input starts a live voice conversation that listens, answers aloud, and listens again.</p>
                </div>
                <div id="description">
                    <p>In this example, <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#voicesettings">voiceSettings</a> <code>enable</code> is set to <code>true</code> so the voice mode button is shown in the prompt input. Voice mode uses the browser's Web Speech API: it listens, speaks the answer, and listens again.</p>
                    <p>The <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> event handles what was said the same way it handles a typed prompt, and <code>addPromptResponse</code> adds the answer. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        );
    }
}
