import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import './ai-telemetry.css';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';

const Telemetry = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = data["telemetrySuggestions"];

    const bannerTemplate: string = `<div class="banner-content">
      <div class="e-icons e-assistview-icon">
      </div><h3>AI Telemetry</h3>
      <p>Send a prompt or pick a suggestion to see telemetry metrics for the turn.</p>
  </div>`;

    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>();
    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
        assistInstance.current.addPromptResponse(result.response, true);
        assistInstance.current.promptSuggestions = suggestion;
    };
    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    }
    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="telemetry-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" promptSuggestions={suggestion} promptRequest={promptRequest} stopRespondingClick={stopResponse} showResponseMetrics={true} ref={assistInstance} bannerTemplate={bannerTemplate} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates response metrics in AI AssistView. Send a prompt or pick a suggestion and inspect the metrics reported for that turn.</p>
            </div>
            <div id="description">
                <p>In this example, the sample demonstrates the following:</p>
                <ul>
                <li><code>showResponseMetrics</code> is set to <code>true</code> so each response can show its turn metrics.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends the prompt to the AI service. <code>enableStreaming</code> streams the answer through <code>addPromptResponse</code>.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</li>
                </ul>
                        </div>
        </div>
    );
}
export default Telemetry;