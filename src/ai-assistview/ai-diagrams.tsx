import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-diagrams.css';

export class MermaidDiagrams extends SampleBase<{}, {}> {
    suggestion: string[] = [
        'Draw the OAuth authorization code flow as a sequence diagram',
        'Draw a CI/CD pipeline as a flowchart',
        'Draw the states of an online order'
    ];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-chart-2d-line"></div>
        <h3>Mermaid Diagrams</h3>
        <p>A mermaid block in an answer renders as a diagram card.</p>
    </div>`;

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result) {
            return;
        }
        this.assistInstance.addPromptResponse(result.response, true);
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
                    <div className="diagrams-aiassistview">
                        <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} promptSuggestions={this.suggestion} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates Mermaid diagrams in the AI AssistView control. A mermaid block in an answer renders as a diagram card with Diagram, Code, Copy, and Open in canvas.</p>
                </div>
                <div id="description">
                    <p>In this example, pick a suggestion or ask for a process, system, or relationship. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends the prompt to the AI service, and <code>addPromptResponse</code> adds the answer so a mermaid block can render as a diagram card. <code>stopRespondingClick</code> aborts the request.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers the OAuth authorization code flow, a CI/CD pipeline, and the states of an online order. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        );
    }
}
