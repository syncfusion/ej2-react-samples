import * as React from 'react';
import './markdown-editor.css';
import { Browser } from '@syncfusion/ej2-base';
import { RichTextEditorUIComponent, basicExtension, markdownExtension, importExportExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { Splitter } from '@syncfusion/ej2-react-layouts';
import { ToastUtility } from '@syncfusion/ej2-react-notifications';
import { SampleBase } from '../common/sample-base';

type CodeMirrorEditor = any;
let CodeMirror: any;

export class MarkdownEditor extends SampleBase<{}, {}> {
    private rteObj: RichTextEditorUIComponent | null = null;
    private splitObj: Splitter | null = null;
    private codeMirrorObj: CodeMirrorEditor | null = null;

    private initialValue: string =
        '### Markdown Editor\n\n' +
        'Create and format content using the Rich Text Editor and view the corresponding Markdown source in real time.\n\n' +
        '#### Editing features\n\n' +
        '- Format text using **bold**, *italic*, and ~~strikethrough~~.\n' +
        '- Insert lists, links, images, and tables.\n\n' +
        'Use **Import Markdown** to load a Markdown file and **Export Markdown** to download the editor content.';

    public componentDidMount(): void {
        super.componentDidMount && super.componentDidMount();
        if (typeof window !== 'undefined') {
            // Load CodeMirror on the client only.
            import('codemirror')
                .then((mod: any) => {
                    CodeMirror = mod.default || mod;
                    return import('codemirror/mode/markdown/markdown.js');
                })
                .then(() => {
                    this.initializeCodeMirror();
                });
        }
    }

    public componentWillUnmount(): void {
        if (this.splitObj) {
            this.splitObj.destroy();
            this.splitObj = null;
        }
    }

    private setRteObj = (scope: RichTextEditorUIComponent | null): void => {
        this.rteObj = scope;
    };

    private handleSplitterCreated = (): void => {
        if (Browser.isDevice && this.splitObj) {
            this.splitObj.orientation = 'Vertical';
            const headerEl = document.querySelector('.markdown-editor-header') as HTMLElement;
            if (headerEl) {
                headerEl.style.width = 'auto';
            }
        }
    };

    private initializeCodeMirror = (): void => {
        this.syncEditorToCodeMirror();
    };

    private onChange = (): void => {
        this.syncEditorToCodeMirror();
    };

    private syncEditorToCodeMirror = (): void => {
        const sourceCodeContainer = document.querySelector('.markdown-editor-source-pane') as HTMLElement;
        if (!sourceCodeContainer || !this.rteObj || !CodeMirror) { return; }

        const markdown: string = this.rteObj.getMarkdown();

        if (!this.codeMirrorObj) {
            this.codeMirrorObj = CodeMirror(sourceCodeContainer, {
                value: markdown,
                lineNumbers: true,
                mode: 'markdown',
                lineWrapping: true,
                readOnly: true
            });
        } else if (this.codeMirrorObj.getValue() !== markdown) {
            const cursor = this.codeMirrorObj.getCursor();
            this.codeMirrorObj.setValue(markdown);
            this.codeMirrorObj.setCursor(cursor);
        }
    };

    private copyMarkdownToClipboard = (): void => {
        const markdown: string = this.codeMirrorObj ? this.codeMirrorObj.getValue() :
            (this.rteObj ? this.rteObj.getMarkdown() : '');
        if (!markdown) { return; }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(markdown).then(() => {
                ToastUtility.show({
                    title: 'Success',
                    icon: 'e-icons e-check',
                    content: 'Content copied successfully.',
                    position: { X: 'Right' },
                    cssClass: 'e-toast-info'
                });
            }).catch(() => {
                ToastUtility.show({
                    title: 'Error',
                    content: 'Failed to copy content.',
                    position: { X: 'Right' }
                });
            });
        } else {
            ToastUtility.show({
                title: 'Error',
                content: 'Failed to copy content.',
                position: { X: 'Right' }
            });
        }
    };

    public render(): JSX.Element {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div id="markdown-editor-splitter" ref={(el) => {
                        if (el && !this.splitObj) {
                            this.splitObj = new Splitter({
                                cssClass: 'markdown-editor-splitter',
                                height: '450px',
                                width: '100%',
                                paneSettings: [
                                    { resizable: true, size: '50%', min: '40%' },
                                    { min: '40%' }
                                ],
                                created: this.handleSplitterCreated
                            });
                            this.splitObj.appendTo('#markdown-editor-splitter');
                        }
                    }}>
                        <div className="markdown-editor-editor-pane">
                            <div id="editor">
                                <RichTextEditorUIComponent
                                    ref={this.setRteObj}
                                    height="100%"
                                    valueFormat="markdown"
                                    value={this.initialValue}
                                    saveInterval={1}
                                    created={this.initializeCodeMirror}
                                    commandExecuted={this.onChange}
                                    change={this.onChange}
                                    importExportSettings={{
                                        exportMarkdown: {
                                            fileName: 'markdown-editor.md'
                                        }
                                    }}
                                    toolbarSettings={{
                                        enableFloating: false,
                                        items: [
                                            'Undo', 'Redo',
                                            '|', 'Bold', 'Italic', 'Strikethrough',
                                            '|', 'Formats',
                                            'NumberedList', 'BulletList', 'Checklist',
                                            '|', 'Link', 'Image', 'Table', 'CodeBlock', '|',
                                            'ImportMarkdown', 'ExportMarkdown'
                                        ]
                                    }}
                                    extensions={[basicExtension, markdownExtension, importExportExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension]}
                                />
                            </div>
                        </div>
                        <div className="markdown-editor-header">
                            <div className="markdown-editor-header-title">
                                <div className="markdown-editor-header-content">
                                    <h6 className="markdown-editor-title"><b>MARKDOWN SOURCE</b></h6>
                                    <button
                                        id="copyMarkdownBtn"
                                        className="e-btn e-flat"
                                        title="Copy Markdown to clipboard"
                                        onClick={this.copyMarkdownToClipboard}
                                    >
                                        <span className="e-icons e-btn-icon e-copy"></span> Copy
                                    </button>
                                </div>
                            </div>
                            <div className="markdown-editor-source-pane"></div>
                        </div>
                    </div>
                </div>

                <div id="action-description">
                    <p>
                        This sample demonstrates real-time Markdown editing and preview functionality
                        in the Rich Text Editor UI component, along with Markdown import and export support.
                    </p>
                </div>

                <div id="description">
                    <p>
                        This sample demonstrates the Markdown editing capabilities of the Rich Text Editor UI component 
                        using a side-by-side layout. Edit and format the content in the Rich Text Editor UI on the left, and view the corresponding Markdown source in real time on the right.
                    </p>
                    <p>
                        The <code>valueFormat</code> property is set to <code>markdown</code> to work with Markdown content. This sample uses the <code>markdownExtension</code> for Markdown support and the <code>importExportExtension</code> for Markdown import and export functionality. Click the <b>Copy</b> button to copy the Markdown source to the clipboard.
                    </p>
                </div>
            </div>
        );
    }
}