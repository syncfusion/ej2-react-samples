import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-template.css';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { CarouselComponent, CarouselButtonVisibility } from '@syncfusion/ej2-react-navigations';
import * as data from './promptResponseData.json';

const Template = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const promptSuggestionsHeader: string = 'Hello! Ask Questions, to better understand how your prompt interacts with AI AssistView!';

    const prompts: { [key: string]: string | string[] }[] = data["defaultPromptResponseData"];
    const suggestion: string[] = data["defaultSuggestions"];

    const templateAiAssistView = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>();

    const [carouselHost, setCarouselHost] = useState<HTMLElement | null>(null);


    const buttonVisible: CarouselButtonVisibility = 'Visible';

    const dataSource = useMemo(() => [
        { imagePath: 'src/ai-assistview/images/moscow.jpg', title: 'Moscow', suggestion: 'How do I prioritize tasks effectively?' },
        { imagePath: 'src/ai-assistview/images/bridge.jpg', title: 'Bridge', suggestion: 'How do I set daily goals in my work day?' },
        { imagePath: 'src/ai-assistview/images/london.jpg', title: 'London', suggestion: 'Steps to publish a e-book with marketing strategy' },
        { imagePath: 'src/ai-assistview/images/tokyo.jpg', title: 'Tokyo', suggestion: 'What tools or apps can help me prioritize tasks?' }
    ], []);

    const productTemplate = useCallback((data: any) => {
        return (
            <div className="carousel-template" onClick={() => templateAiAssistView.current.executePrompt(data.suggestion)}>
                <img src={data.imagePath} alt={data.title} />
                <div className="e-card">
                    <div className="e-card-header">
                        {data.suggestion}
                    </div>
                </div>
            </div>
        );
    }, []);

    const bannerViewTemplate: string = `<div class="banner-content">
  <h3><span class="e-icons e-assistview-icon"></span>AI Assistance</h3>
  <div id="bannerCarouselHost"></div>
</div>`;

    const promptItemTemplate: string = '<div class="promptItemContent"><div class="prompt-header">You<span class="e-icons e-user"></span></div><div class="content">${prompt}</div></div>';

    const responseItemTemplate: string = '<div class="responseItemContent"><div class="response-header"><span class="e-icons e-assistview-icon"></span>AI Assist</div><div class="content">${response}</div></div>';

    const promptSuggestionItemTemplate = '<div class="suggestion-item active"><span class="e-icons e-circle-info"></span><div class="content">${promptSuggestion}</div></div>';

    const responseAnimationTemplate: string = '<div class="assistview-loading-status"><div class="assistview-grid-icon"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><span class="assistview-loading-label">Generating</span></div>';


    const watchBannerHost = useCallback(() => {
        const syncHost = () => {
            setCarouselHost(document.getElementById('bannerCarouselHost'));
        };
        syncHost();
        new MutationObserver(syncHost).observe(templateAiAssistView.current.element, { childList: true, subtree: true });
    }, []);

    const created = useCallback(() => {
        watchBannerHost();
    }, []);

    const promptRequest = useCallback(async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        var foundPrompt = prompts.find((promptObj) => promptObj.prompt === args.prompt);
        let response: string = 'For real-time prompt processing, connect the AI AssistView control to your preferred AI service, such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials to authenticate and enable seamless integration.';

        try {
            const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
            if (!result) {
                return;
            }
            const aiResponse = result.response;
            if (aiResponse && typeof aiResponse === 'string') {
                response = aiResponse;
            }
        } catch (error) {
            console.error('Error getting AI response:', error);
        }
        templateAiAssistView.current.addPromptResponse(response);
        templateAiAssistView.current.promptSuggestions = foundPrompt?.suggestions as string[] || suggestion;
    }, []);

    const stopResponse = useCallback(() => {
        if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        }
    }, []);

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="template-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" bannerTemplate={bannerViewTemplate} showResponseAvatar={false} promptItemTemplate={promptItemTemplate} responseItemTemplate={responseItemTemplate} responseAnimationTemplate={responseAnimationTemplate} promptSuggestionItemTemplate={promptSuggestionItemTemplate} promptSuggestionsHeader={promptSuggestionsHeader} promptSuggestions={suggestion} promptRequest={promptRequest} stopRespondingClick={stopResponse} ref={templateAiAssistView} created={created} showConversationHistory={true}></AIAssistViewComponent>
                    {carouselHost && ReactDOM.createPortal(
                        <CarouselComponent id="bannerCarousel" width={'100%'} height={'60%'} showIndicators={false} partialVisible={true} dataSource={dataSource} itemTemplate={productTemplate} buttonsVisibility={buttonVisible}></CarouselComponent>,
                        carouselHost
                    )}
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates templates in AI AssistView. The banner, prompts, and responses use custom markup, and choosing a banner card sends that suggestion as a prompt.</p>
            </div>
            <div id="description">
                <p>In this example, the sample demonstrates the following:</p>
                <ul>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> hosts a carousel of suggestion cards.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptitemtemplate">promptItemTemplate</a> and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#responseitemtemplate">responseItemTemplate</a> set the prompt and response layout.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#executeprompt">executePrompt</a> sends a carousel suggestion. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> returns the answer, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> updates afterward.</li>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#toolbarsettings">toolbarSettings</a> adds a right-aligned user menu. <code>stopRespondingClick</code> aborts the response.</li>
                </ul>
                        </div>
        </div>
    );
}
export default Template;
