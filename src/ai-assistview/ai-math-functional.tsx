import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-math.css';

const MathEquations = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = [
        'Derive the quadratic formula',
        'Compound interest: 10,000 at 7% a year plus 500 a month for 10 years',
        'Explain the Fourier transform with its formula'
    ];
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-calculation"></div>
        <h3>Math Equations</h3>
        <p>LaTeX formulas in answers render with KaTeX.</p>
    </div>`;
    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>(undefined);

    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
        if (!result || !assistInstance.current) {
            return;
        }
        assistInstance.current.addPromptResponse(result.response, true);
    };

    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    };

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="math-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={assistInstance} bannerTemplate={bannerTemplate} promptSuggestions={suggestion} promptRequest={promptRequest} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates math equations in the AI AssistView control. LaTeX formulas in answers render with KaTeX.</p>
            </div>
            <div id="description">
                <p>In this example, pick a suggestion or ask a math question. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends the prompt to the AI service, and <code>addPromptResponse</code> adds the answer so LaTeX in the response can render with KaTeX. <code>stopRespondingClick</code> aborts the request.</p>
                <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers the quadratic formula, compound interest, and the Fourier transform. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                        </div>
        </div>
    );
};
export default MathEquations;
