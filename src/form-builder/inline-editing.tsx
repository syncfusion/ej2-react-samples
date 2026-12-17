import * as React from 'react';
import { FormBuilderComponent, Inject, InlineEditing as InlineEditingService } from '@syncfusion/ej2-react-form-builder';

import { SampleBase } from '../common/sample-base';

const schema = {
    properties: {},
    layout: [],
    settings: {
        name: 'Untitled Form',
        width: '100%'
    }
};

export class InlineEditing extends SampleBase<{}, {}> {
    public render(): JSX.Element {
        return (
            <main>
                <div className="form-content">
                    <FormBuilderComponent mode="Developer" enableInlineEditing={true} schema={schema}>
                        <Inject services={[InlineEditingService]} />
                    </FormBuilderComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the inline editing capabilities of the Form Builder component. Using this feature, form labels and multiple-choice options can be edited directly within the Form Builder, providing a seamless and efficient form design experience.
                    </p>
                </div>
                <div id="description">
                    <p>
                        To enable inline editing in the Form Builder, follow these steps:
                    </p>
                    <ul>
                        <li>Inject the <code>InlineEditing</code> module into the FormBuilder class.</li>
                        <li>Set the <code>mode</code> property of <code>FormBuilder</code> to <b>Developer</b>.</li>
                        <li>Set the <code>enableInlineEditing</code> property of <code>FormBuilder</code> to <b>true</b>.</li>
                    </ul>
                    <p>
                        Once enabled, form field labels can be edited directly within the design canvas without navigating to the properties panel. For multiple-choice fields, such as dropdowns, checkbox groups, and radio buttons, options can be added, modified, or removed inline, making form design faster and more intuitive.
                    </p>
                </div>
            </main>
        );
    }
}
