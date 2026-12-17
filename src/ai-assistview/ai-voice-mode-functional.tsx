import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-voice-mode.css';

const VoiceMode = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = data['voiceModeSuggestions'];
    const voiceSettings = { enable: true };
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-audio"></div>
        <h3>Voice Mode</h3>
        <p>Use the voice button to talk, or pick a suggestion. The answer is spoken back and listening continues.</p>
    </div>`;
    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>(undefined);

    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
        if (!result || !result.response || !assistInstance.current) {
            return;
        }
        assistInstance.current.addPromptResponse(result.response, true);
        assistInstance.current.promptSuggestions = suggestion;
    };

    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    };

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="voice-mode-aiassistview">
                    <AIAssistViewComponent id="aiAssistView" ref={assistInstance} bannerTemplate={bannerTemplate} promptSuggestions={suggestion} voiceSettings={voiceSettings} conversationStorage="Memory" promptRequest={promptRequest} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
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
};
export default VoiceMode;
