import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-agent-modes.css';

const AgentModes = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = data['agentModeSuggestions'];
    const agentModeSettings = {
        enable: true
    };
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-people"></div>
        <h3>Agent Modes</h3>
        <p>Choose Ask, Plan, Agent, Researcher, or Writer, then send a prompt in that mode.</p>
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
                <div className="agent-modes-aiassistview">
                    <AIAssistViewComponent id="aiAssistView" ref={assistInstance} bannerTemplate={bannerTemplate} promptSuggestions={suggestion} agentModeSettings={agentModeSettings} conversationStorage="Memory" promptRequest={promptRequest} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates the agent modes of the AI AssistView control. Choose Ask, Plan, Agent, or a custom agent from the prompt input; that mode answers the next prompt.</p>
            </div>
            <div id="description">
                <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#agentmode">agentMode</a> property shows the mode button and fills its menu. <code>enable</code> turns the button on, <code>selectedMode</code> sets the mode in use (<code>Ask</code>, <code>Plan</code>, <code>Agent</code>, or a custom agent name), and <code>customAgents</code> adds agents with an <code>id</code>, <code>name</code>, <code>description</code>, <code>iconCss</code> and <code>instructions</code>.</p>
                <p>The <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> event sends the prompt to the AI service and adds the answer with <code>addPromptResponse</code>. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                        </div>
        </div>
    );
};
export default AgentModes;
