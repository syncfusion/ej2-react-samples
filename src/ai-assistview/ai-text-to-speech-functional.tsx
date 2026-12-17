import * as React from 'react';
import './ai-text-to-speech.css';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { useEffect, useRef } from 'react';
import * as data from './promptResponseData.json';

const promptResponseData = (data as any).defaultPromptResponseData || data;

const TextToSpeech = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const aiAssistViewObj = useRef(null);
    const abortControllerRef = useRef<AbortController | undefined>();
    const prompts = [
        {
            prompt: "What is AI?",
            response: "AI stands for Artificial Intelligence, enabling machines to mimic human intelligence for tasks such as learning, problem-solving, and decision-making."
        }
    ];

    const responseToolbarSettings = {
        items: [
            { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
            { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
            { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
            { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
        ]
    };

    const onPromptRequest = async (args: PromptRequestEventArgs) => {
        if (!aiAssistViewObj.current) return;
        abortControllerRef.current = new AbortController();
        try {
            const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
            if (!result) {
                return;
            }
            const response = result.response;
            if (response && typeof response === 'string') {
                aiAssistViewObj.current?.addPromptResponse(response, true);
            }
        } catch (error: any) {
            aiAssistViewObj.current?.addPromptResponse(
                '⚠️ Something went wrong. Please try again later.'
            );
        }
    };

    const stopResponse = () => {
        if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        }
    }

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="integration-texttospeech-section">
                    <AIAssistViewComponent
                        id="aiAssistView"
                        ref={aiAssistViewObj}
                        prompts={prompts}
                       
                        promptRequest={onPromptRequest}
                        responseToolbarSettings={responseToolbarSettings}
                        stopRespondingClick={stopResponse} showConversationHistory={true} />
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates text-to-speech in AI AssistView. A seeded answer can be read aloud, and new prompts stream a response you can stop while it is generating.</p>
            </div>
            <div id="description">
                <p>In this example, the sample demonstrates the following:</p>
                <ul>
                <li><code>responseToolbarSettings</code> adds Copy, Read Aloud, Like, and Need Improvement on each response.</li>
                <li><code>prompts</code> seeds one question and answer so Read Aloud is available immediately.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles new prompts. <code>enableStreaming</code> streams the answer through <code>addPromptResponse</code>, and <code>stopRespondingClick</code> aborts it.</li>
                <li>The Marked library is loaded for Markdown in the response. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</li>
                </ul>
                        </div>
        </div>
    );
};

export default TextToSpeech;