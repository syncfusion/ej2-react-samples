import * as React from 'react';
import './form-validation.css';
import { RichTextEditorUIComponent, basicExtension, counterExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { FormValidator } from '@syncfusion/ej2-inputs';
import { SampleBase } from '../common/sample-base';

export class FormValidation extends SampleBase<{}, {}> {
    private rteObj: RichTextEditorUIComponent | null = null;
    private formValidator: FormValidator | null = null;
    private formEl: HTMLFormElement | null = null;

    private setRteObj = (scope: RichTextEditorUIComponent | null): void => {
        this.rteObj = scope;
    };

    private setFormRef = (el: HTMLFormElement | null): void => {
        this.formEl = el;
    };

    // FormValidator rules for the form. The RTE participates because form support
    // is enabled via `enableFormSupport`, so FormValidator can locate it via the form.
    private formOptions: { [key: string]: Object } = {
        rules: {
            name: { required: [true, 'Please enter your name'] },
            email: {
                required: [true, 'Please enter your email'],
                email: [true, 'Please enter a valid email address']
            },
            subject: { required: [true, 'Please enter your subject'] },
            editor: {
                required: [true, 'Please enter a description'],
                minLength: [() => this.rteObj.ui.counter.getCharacterCount() >= 10, 'Description must be at least 10 characters'],
                maxLength: [() => this.rteObj.ui.counter.getCharacterCount() <= 100, 'Description cannot exceed 100 characters']
            }
        }
    };

    public componentDidMount(): void {
        super.componentDidMount && super.componentDidMount();
        if (this.formEl && !this.formValidator) {
            this.formValidator = new FormValidator(this.formEl, this.formOptions as any);
            this.formEl.addEventListener('submit', this.onSubmit);
        }
    }

    public componentWillUnmount(): void {
        if (this.formEl) {
            this.formEl.removeEventListener('submit', this.onSubmit);
        }
    }

    private onSubmit = (e: Event): void => {
        e.preventDefault();
        if (this.formValidator && this.formValidator.validate() && this.formEl) {
            alert('Feedback submitted successfully!');
            this.formEl.submit();
        }
    };

    public render(): JSX.Element {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="sample-container">
                        <div className="default-section">
                            <div className="e-rte-ui-form-validation-wrapper">
                                <h4 className="form-title">Feedback Form</h4>
                                <p className="form-subtitle">
                                    This sample demonstrates how the Rich Text Editor UI participates in
                                    HTML form submission and integrates with Syncfusion
                                    <code> FormValidator</code> via its <code>enableFormSupport</code> property.
                                </p>

                                <form id="feedbackForm" ref={this.setFormRef} className="e-rte-ui-feedback-form" noValidate>
                                    <div className="form-group">
                                        <label htmlFor="name" className="form-label">Name</label>
                                        <input type="text" id="name" name="name" className="e-input form-control"
                                            placeholder="Enter your name" />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email" className="form-label">Email</label>
                                        <input type="email" id="email" name="email" className="e-input form-control"
                                            placeholder="Enter your email" />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="subject" className="form-label">Subject</label>
                                        <input type="text" id="subject" name="subject" className="e-input form-control"
                                            placeholder="Briefly describe the topic" />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="editor" className="form-label">Description</label>
                                        <RichTextEditorUIComponent
                                            ref={this.setRteObj}
                                            id="editor"
                                            placeholder="Describe your issue or feedback in detail..."
                                            height={200}
                                            valueFormat="html"
                                            enableFormSupport={true}
                                            extensions={[basicExtension, counterExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension]}
                                            counterSettings={{
                                                characters: {
                                                    limit: 100
                                                },
                                                words: {
                                                    limit: 50
                                                }
                                            }}
                                            toolbarSettings={{
                                                items: [
                                                    'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
                                                ]
                                            }}
                                        />
                                    </div>

                                    <div className="form-actions">
                                        <button type="submit" id="submitBtn" className="e-btn e-primary">Submit</button>
                                        <button type="reset" id="resetBtn" className="e-btn">Reset</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="action-description">
                    <p>
                        This sample demonstrates how the Rich Text Editor UI integrates with HTML
                        forms using its <code>enableFormSupport</code> property and Syncfusion's
                        <code> FormValidator</code>. The editor's HTML content is included in form
                        submission, and validation rules (required, min/max length, email) are
                        enforced on both standard inputs and the editor. A character and word
                        counter keeps track of the content length while typing.
                    </p>
                </div>

                <div id="description">
                    <p>
                        The Rich Text Editor UI participates in form-based workflows by enabling the
                        <code> enableFormSupport</code> property. Once enabled, the editor's HTML content
                        is included when the parent <code>&lt;form&gt;</code> is submitted or serialized
                        via the <code>FormData</code> API.
                    </p>

                    <p>
                        The character and word counter is provided by the <code>counterExtension</code>. Once it is
                        added to the <code>extensions</code> collection, both counters are enabled and the
                        <code>counterSettings</code> property configures their limits. The counter is displayed
                        in the status footer, which helps users keep the description within the length limits
                        that the form validation enforces.
                    </p>

                    <p>
                        This sample combines the Rich Text Editor UI with Syncfusion's
                        <code> FormValidator</code> to demonstrate the following:
                    </p>

                    <ul>
                        <li>
                            <code>enableFormSupport</code> - Enables the editor's form support so it is
                            serialized by the parent form. Without this, the editor would be skipped
                            during native form submission.
                        </li>
                        <li>
                            <code>FormValidator rules</code> - Defines required, email, and length
                            rules for the standard inputs, and a required rule with minimum and
                            maximum length for the editor.
                        </li>
                        <li>
<code>counterExtension</code> - Adds the character and word counter to the editor and displays it in the status footer.
</li>
<li>
<code>counterSettings</code> - Configures the character and word limits using <code>characters.limit</code> and <code>words.limit</code>. This sample sets limits of 100 characters and 50 words, and the character limit matches the <code>maxLength</code> validation rule.
</li>
                        <li>
                            <code>Submit</code> - The submit handler validates the form and then
                            submits it, so the editor's value is part of the submitted payload.
                        </li>
                        <li>
                            <code>Reset</code> - The reset button clears the form fields, the editor
                            content, and any validation error messages.
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
}