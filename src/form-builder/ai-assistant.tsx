import * as React from 'react';
import {
    FormBuilderComponent,
    Inject,
    AIAssistance
} from '@syncfusion/ej2-react-form-builder';

import { AIAssistantPromptRequestArgs } from '@syncfusion/ej2-form-builder';
import { SampleBase } from '../common/sample-base';
import { getAIResponse } from '../common/ai-service';
import { fillPrompt, generatePrompt } from './prompt';

const defaultSuggestions: string[] = [
    'Create an Employee Registration form',
    'Create an Event Registration form for a technical conference'
];

const schema = {
    properties: {},
    layout: [],
    settings: {
        name: 'Untitled Form',
        width: '100%'
    }
};

export class AIAssistant extends SampleBase<{}, {}> {
    private formBuilderRef: React.RefObject<FormBuilderComponent> = React.createRef<FormBuilderComponent>();
    private abortController: AbortController | null = null;

    private onPromptRequest = async (args: AIAssistantPromptRequestArgs): Promise<void> => {
        const formBuilder = this.formBuilderRef.current;
        if (!formBuilder) {
            throw new Error('The Form Builder component is not ready.');
        }
        const builder = formBuilder;
        this.abortController = new AbortController();
        const prompt: string = args.source === 'build' ? generatePrompt : fillPrompt;
        args.prompt = `${args.prompt}\n\n${prompt}\n\nCurrent form schema: ${builder.getSchema()}`;

        let response: any = await getAIResponse(args, this.abortController);
        if (response === null) {
            return;
        }

        try {
            if (typeof response === 'string') {
                response = JSON.parse(response);
            }
        } catch (error) {
            console.error('The AI response was not valid JSON.', error);
            builder.addAIPromptResponse('The AI response was not valid JSON. Please try again.');
            return;
        }

        if (!response || typeof response !== 'object' || Array.isArray(response)) {
            console.error('The AI response did not contain valid form data.', response);
            builder.addAIPromptResponse('The AI response could not be processed. Please try again.');
            return;
        }

        if (args.source === 'build') {
            builder.schema = response;
            builder.addAIPromptResponse('The form is updated.');
        } else {
            builder.setPreviewFormData(response);
            builder.addAIPromptResponse('The form is filled.');
        }
    };

    private stopRespond = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    public render(): JSX.Element {
        return (
            <main>
                <div className="form-content">
                    <FormBuilderComponent
                        ref={this.formBuilderRef}
                        schema={schema}
                        locale="en-US"
                        aiAssistantSettings={{
                            enable: true,
                            promptSuggestions: defaultSuggestions,
                            stopRespondingClick: this.stopRespond
                        }}
                        aiAssistantPromptRequest={this.onPromptRequest}
                    >
                        <Inject services={[AIAssistance]} />

                    </FormBuilderComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the AI assistance capabilities in the Form Builder. Using natural language prompts in the AI AssistView control, you can generate new forms based on your requirements.
                    </p>
                </div>
                <div id="description">
                    <p>
                        The AI Assistant enables you to create or update forms using natural language prompts. It can also populate an existing form with data that conforms to the form schema and display the generated output in the form preview. To enable AI assistance in the Form Builder, follow these steps:
                    </p>
                    <ul>
                        <li>Inject the <code>AIAssistance</code> module into the FormBuilder class.</li>
                        <li>Configure AI assistance with the <code>aiAssistantSettings</code> property on the Form Builder component.</li>
                    </ul>
                </div>
            </main>
        );
    }
}