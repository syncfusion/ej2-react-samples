/**
 * Rich Text Editor Speech to Text Editor sample
 */
import * as React from 'react';
import { HtmlEditor, Image, Inject, Link, QuickToolbar, RichTextEditorComponent, Toolbar, ToolbarSettingsModel, NodeSelection } from '@syncfusion/ej2-react-richtexteditor';
import { SpeechToTextComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import './speech-to-text-editor.css';

export class SpeechToTextEditor extends SampleBase<{}, {}> {
    private selection: NodeSelection = new NodeSelection();
    private saveSelection: NodeSelection;
    private rteRef: React.RefObject<RichTextEditorComponent>;
    private lastTranscript: string = '';

    constructor(props: {}) {
        super(props);
        this.rteRef = React.createRef<RichTextEditorComponent>();
    }

    private toolbarSettings: ToolbarSettingsModel = {
        items: [
            'Bold', 'Italic', 'Underline', '|',
            'Formats', 'Alignments', 'OrderedList', 'UnorderedList', '|',
            'CreateLink', 'Image', '|',
            {
                template: '#speechToTextTemplate',
                command: 'Custom'
            },
            '|', 'Undo', 'Redo'
        ]
    };

    private handleSpeechChange = (args: any): void => {
        if (!args.isInterimResult) {
            const currentTranscript = args.transcript;
            const lastTranscript = this.lastTranscript;

            let newText = currentTranscript.replace(lastTranscript, '').trim();

            if (newText && this.rteRef.current) {
                if (this.rteRef.current.formatter.getUndoRedoStack().length === 0) {
                    this.rteRef.current.formatter.saveData();
                }
                this.saveSelection.restore();
                this.rteRef.current.executeCommand('insertText', newText + ' ', { undo: true });

                const range = this.selection.getRange(document);
                this.saveSelection = this.selection.save(range, document);
            }

            this.lastTranscript = currentTranscript;
        }
    };

    private handleToolbarClick = (args: any): void => {
        if (args.item && args.item.command === 'Custom') {
            const range = this.selection.getRange(document);
            this.saveSelection = this.selection.save(range, document);
        }
    };

    private updateSelection = ():void => {
        const range = this.selection.getRange(document);
        this.saveSelection = this.selection.save(range, document);
    };
private created = (): void => { 
    const editorElement = this.rteRef?.current.contentModule.getEditPanel();
    editorElement.addEventListener('mouseup', this.updateSelection);
    editorElement.addEventListener('keyup', this.updateSelection);
}
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section' id="speechToTextSample">
                    <div className='rte-control-section'>
                        <RichTextEditorComponent
                            id="defaultRTE"
                            ref={this.rteRef}
                            toolbarClick={this.handleToolbarClick}
                            toolbarSettings={this.toolbarSettings}
                            created={this.created}
                            value="<p>Click on the Speech to Text button in the toolbar and start speaking...</p>"
                        >
                            <Inject services={[Toolbar, HtmlEditor, Link, Image, QuickToolbar]} />
                        </RichTextEditorComponent>

                        <SpeechToTextComponent
                            className="e-tbar-btn e-speech-to-text"
                            id="speechToTextTemplate"
                            transcriptChanged={this.handleSpeechChange}
                        />
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates integrating Speech-to-Text into a Rich Text Editor toolbar. Click the microphone to dictate text, which is inserted at the cursor position.</p>
                </div>
                <div id="description">
                    <p>The Rich Text Editor integration with Speech to Text component allows users to dictate text into the editor using voice input. Click the microphone button in the toolbar to start voice typing.</p>
                    <p>To use this feature, inject <code>Toolbar</code>, <code>HtmlEditor</code>, <code>Link</code>, <code>Image</code>, and <code>QuickToolbar</code> modules into the services.</p>
                </div>
            </div>
        );
    }
}