import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-citations.css';

export class Citations extends SampleBase<{}, {}> {
    citationSuggestions: any[] = data['citationSuggestions'];
    suggestion: string[] = this.citationSuggestions.map((item: any) => item.prompt);
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-bookmark"></div>
        <h3>Citations</h3>
        <p>Pick a suggestion to see numbered citation chips in the answer and the sources they refer to.</p>
    </div>`;

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const cited = this.citationSuggestions.find((item: any) => item.prompt === args.prompt);
        const result = await getOpenAIModelAssistview(Object.assign({}, args, {
            systemPrompt: 'Answer the question and cite sources with bracketed numbers such as [1] and [2]. Keep the answer short and specific.'
        }), this.abortController);
        const response = result && result.response && result.response.indexOf('We could not reach the AI service') === -1
            ? result.response
            : (cited && cited.response);
        if (!response) {
            return;
        }
        this.assistInstance.addPromptResponse(response, true, cited ? { sources: cited.sources } : null);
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
                    <div className="citations-aiassistview">
                        <AIAssistViewComponent id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} bannerTemplate={this.bannerTemplate} prompts={[this.citationSuggestions[0]]} promptSuggestions={this.suggestion} showCitations={true} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates citations in the AI AssistView control. Source references in a response render as citation chips.</p>
                </div>
                <div id="description">
                    <p>In this example, <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#showcitations">showCitations</a> is enabled so <code>[n]</code> references in the response render as citation chips. Each chip opens the matching source.</p>
                    <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#addpromptresponse">addPromptResponse</a> passes those sources in the response details. A source has a <code>title</code>, <code>url</code>, <code>domain</code>, and optional <code>snippet</code>. The first source is <code>[1]</code>. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> answers the prompt, and falls back to the sample response when the AI service is unavailable. <code>stopRespondingClick</code> aborts the request. <code>prompts</code> seeds one cited answer, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner.</p>
                                </div>
            </div>
        );
    }
}
