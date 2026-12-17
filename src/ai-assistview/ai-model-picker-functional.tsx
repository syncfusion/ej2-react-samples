import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-model-picker.css';

const ModelPicker = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = data['modelPickerSuggestions'];
    const models = [
        { id: 'gpt-4o-mini', name: 'GPT-4o mini', description: 'Fast, low-cost model for everyday questions.', contextWindow: 128000 },
        { id: 'gpt-4o', name: 'GPT-4o', description: 'Stronger model for longer, detailed answers.', contextWindow: 128000 },
        { id: 'o3-mini', name: 'o3-mini', description: 'Reasoning model for step-by-step analysis.', contextWindow: 200000, reasoning: true },
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast model with a large context window.', contextWindow: 1000000 }
    ];
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-ai-chat"></div>
        <h3>Model Picker</h3>
        <p>Choose an AI model from the picker before sending your prompt to compare responses across models.</p>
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
                <div className="model-picker-aiassistview">
                    <AIAssistViewComponent id="aiAssistView" ref={assistInstance} bannerTemplate={bannerTemplate} promptSuggestions={suggestion} models={models} selectedModel="gpt-4o-mini" conversationStorage="Memory" promptRequest={promptRequest} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates the model picker of the AI AssistView control. Choose a model from the prompt input; that model answers the next prompt.</p>
            </div>
            <div id="description">
                <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#models">models</a> property lists the models offered in the picker of the prompt input. Each entry takes an <code>id</code>, <code>name</code>, optional <code>description</code>, <code>contextWindow</code> and <code>reasoning</code> flag. A reasoning model is marked in the picker. The <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#selectedmodel">selectedModel</a> property sets the model in use and stays in sync with the picker.</p>
                <p>The <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> event sends the prompt to the AI service and adds the answer with <code>addPromptResponse</code>. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                        </div>
        </div>
    );
};
export default ModelPicker;
