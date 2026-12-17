import * as React from 'react';
import './markdown-editor.css';
import { Browser } from '@syncfusion/ej2-base';
import { RichTextEditorUIComponent, basicExtension, markdownExtension, importExportExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { Splitter } from '@syncfusion/ej2-react-layouts';
import { ToastUtility } from '@syncfusion/ej2-react-notifications';
import { updateSampleSection } from '../common/sample-base';

let CodeMirror: any;
let codemirrorPromise: Promise<any> | null = null;

function loadCodeMirror(): Promise<any> {
    if (codemirrorPromise) { return codemirrorPromise; }
    codemirrorPromise = import('codemirror').then((mod: any) => {
        CodeMirror = mod.default || mod;
        return import('codemirror/mode/markdown/markdown.js');
    });
    return codemirrorPromise;
}

const initialValue: string =
    '### Markdown Editor\n\n' +
    'Create and format content using the Rich Text Editor and view the corresponding Markdown source in real time.\n\n' +
    '#### Editing features\n\n' +
    '- Format text using **bold**, *italic*, and ~~strikethrough~~.\n' +
    '- Insert lists, links, images, and tables.\n\n' +
    'Use **Import Markdown** to load a Markdown file and **Export Markdown** to download the editor content.';

function MarkdownEditor() {
    const rteRef = React.useRef<RichTextEditorUIComponent | null>(null);
    const splitRef = React.useRef<Splitter | null>(null);
    const codeMirrorRef = React.useRef<any>(null);

    React.useEffect(() => {
        updateSampleSection();
        loadCodeMirror().then(() => {
            // Initialize after CodeMirror is available.
            setTimeout(() => syncEditorToCodeMirrorRef.current && syncEditorToCodeMirrorRef.current(), 0);
        });
        return () => {
            if (splitRef.current) {
                try { splitRef.current.destroy(); } catch { /* noop */ }
                splitRef.current = null;
            }
        };
    }, []);

    const syncEditorToCodeMirrorRef = React.useRef<() => void>();

    const syncEditorToCodeMirror = (): void => {
        const sourceCodeContainer = document.querySelector('.markdown-editor-source-pane') as HTMLElement;
        if (!sourceCodeContainer || !rteRef.current || !CodeMirror) { return; }

        const markdown: string = rteRef.current.getMarkdown();

        if (!codeMirrorRef.current) {
            codeMirrorRef.current = CodeMirror(sourceCodeContainer, {
                value: markdown,
                lineNumbers: true,
                mode: 'markdown',
                lineWrapping: true,
                readOnly: true
            });
        } else if (codeMirrorRef.current.getValue() !== markdown) {
            const cursor = codeMirrorRef.current.getCursor();
            codeMirrorRef.current.setValue(markdown);
            codeMirrorRef.current.setCursor(cursor);
        }
    };
    syncEditorToCodeMirrorRef.current = syncEditorToCodeMirror;

    const handleSplitterCreated = (): void => {
        if (Browser.isDevice && splitRef.current) {
            splitRef.current.orientation = 'Vertical';
            const headerEl = document.querySelector('.markdown-editor-header') as HTMLElement;
            if (headerEl) {
                headerEl.style.width = 'auto';
            }
        }
    };

    const copyMarkdownToClipboard = (): void => {
        const markdown: string = codeMirrorRef.current ? codeMirrorRef.current.getValue() :
            (rteRef.current ? rteRef.current.getMarkdown() : '');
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

    return (
        <div className="control-pane">
            <div className="control-section">
                <div id="markdown-editor-splitter" ref={(el) => {
                    if (el && !splitRef.current) {
                        splitRef.current = new Splitter({
                            cssClass: 'markdown-editor-splitter',
                            height: '450px',
                            width: '100%',
                            paneSettings: [
                                { resizable: true, size: '50%', min: '40%' },
                                { min: '40%' }
                            ],
                            created: handleSplitterCreated
                        });
                        splitRef.current.appendTo('#markdown-editor-splitter');
                    }
                }}>
                    <div className="markdown-editor-editor-pane">
                        <div id="editor">
                            <RichTextEditorUIComponent
                                ref={rteRef}
                                height="100%"
                                valueFormat="markdown"
                                value={initialValue}
                                saveInterval={1}
                                created={syncEditorToCodeMirror}
                                commandExecuted={syncEditorToCodeMirror}
                                change={syncEditorToCodeMirror}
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
                                    onClick={copyMarkdownToClipboard}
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
                    This sample demonstrates real-time Markdown editing and preview functionality in the Rich Text Editor UI component, along with Markdown import and export support.
                </p>
            </div>

            <div id="description">
                <p>
                    This sample demonstrates the Markdown editing capabilities of the Rich Text Editor UI component using a side-by-side layout. Edit and format the content in the Rich Text Editor UI on the left, and view the corresponding Markdown source in real time on the right.
                </p>
                <p>
                    The <code>valueFormat</code> property is set to <code>markdown</code> to work with Markdown content. This sample uses the <code>markdownExtension</code> for Markdown support and the <code>importExportExtension</code> for Markdown import and export functionality. Click the <b>Copy</b> button to copy the Markdown source to the clipboard.
                </p>
            </div>
        </div>
    );
}

export default MarkdownEditor;