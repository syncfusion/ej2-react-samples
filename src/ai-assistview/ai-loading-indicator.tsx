import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs, ToolbarSettingsModel } from '@syncfusion/ej2-react-interactive-chat';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from '../common/sample-base';
import * as data from './promptResponseData.json';
import { PropertyPane } from '../common/property-pane';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-loading-indicator.css';

const loadingTypeTemplates: { [key: string]: string } = {
    dot: '<div class="assistview-dot-loading"><span></span><span></span><span></span></div>',
    spinner: '<div class="assistview-spinner-loading"><div class="spinner"></div></div>',
    text: '<div class="assistview-status-loading">' +
            '<span class="status-1">🧠 Understanding request...</span>' +
            '<span class="status-2">✍️ Drafting response...</span>' +
            '<span class="status-3">🚀 Almost ready...</span>' +
          '</div>',
    textIndicator: '<div class="assistview-text-indicator">' +
                        '<span>Generating</span>' +
                        '<div class="assistview-dots"><span></span><span></span><span></span></div>' +
                   '</div>'
};

export class LoadingIndicator extends SampleBase<{}, { loadingType: string }> {
    private assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;
    private suggestions: string[] = data['defaultSuggestions'];

    constructor(props: {}) {
        super(props);
        this.state = { loadingType: 'dot' };
    }

    private loadingTypes = [
        { text: 'Dot', value: 'dot' },
        { text: 'Spinner', value: 'spinner' },
        { text: 'Text', value: 'text' },
        { text: 'Text with indicator', value: 'textIndicator' }
    ];

    private toolbarSettings: ToolbarSettingsModel = {
        items: [{ iconCss: 'e-icons e-refresh', align: 'Right' as 'Right' }],
        itemClicked: (args) => {
            if (args.item.iconCss === 'e-icons e-refresh') {
                this.assistInstance.prompts = [];
                this.assistInstance.promptSuggestions = this.suggestions;
                this.stopResponse();
            }
        }
    };

    private onLoadingTypeChange = (args: ChangeEventArgs): void => {
        const selectedLoadingType = args.value as string;
        this.setState({ loadingType: selectedLoadingType });
        this.assistInstance.responseAnimationTemplate = loadingTypeTemplates[selectedLoadingType] || loadingTypeTemplates.dot;
        this.assistInstance.dataBind();
    };

    private promptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result = await getOpenAIModelAssistview(args, this.abortController);
        if (!result) {
            return;
        }
        this.assistInstance.addPromptResponse(result.response);
        this.assistInstance.promptSuggestions = this.suggestions;
    };

    stopResponse = () => {
        if (this.abortController) {
            this.abortController.abort();
        }
    }

    private bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistance</h3>
        <p>Explore different loading indicator types displayed while AI-generated responses are being processed.</p>
    </div>`;

    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="col-lg-8">
                        <div className="loading-indicator-aiassistview">
                            <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" bannerTemplate={this.bannerTemplate} toolbarSettings={this.toolbarSettings} promptSuggestions={this.suggestions} responseAnimationTemplate={loadingTypeTemplates[this.state.loadingType]} promptRequest={this.promptRequest} stopRespondingClick={this.stopResponse} ref={(scope) => (this.assistInstance = scope)} showConversationHistory={true} />
                        </div>
                    </div>

                    <div className="col-lg-4 property-section loading-indicator-property-section">
                        <PropertyPane title='Properties'>
                            <table id="property" title="Properties">
                                <tbody>
                                    <tr>
                                        <td>
                                            <div className="loading-type-label">Loading Types</div>
                                        </td>
                                        <td>
                                            <DropDownListComponent
                                                width="220px"
                                                popupHeight="200px"
                                                dataSource={this.loadingTypes}
                                                fields={{ text: 'text', value: 'value' }}
                                                value={this.state.loadingType}
                                                change={this.onLoadingTypeChange}
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </PropertyPane>
                    </div>
                <div id="action-description">
                    <p>This sample demonstrates the loading state shown while AI AssistView is generating a response. Send a prompt or pick a suggestion, and stop the response while it is generating.</p>
                </div>
                <div id="description">
                    <p>In this example, the loading type dropdown sets <code>responseAnimationTemplate</code>. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt, and <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers suggested prompts. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                                </div>
            </div>
        </div>
        );
    }
}