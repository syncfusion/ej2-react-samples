import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, commentsExtension, subscriptExtension,
                        superscriptExtension, fontColorExtension, backgroundColorExtension, alignmentExtension,
                        imageExtension, tableExtension, fontFamilyExtension, findReplaceExtension,
                        fontSizeExtension, clearFormatExtension, formatPainterExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { INLINE_EDITING_CONTENT } from './inline-editing-content';
import { SampleBase } from '../common/sample-base';

export class InlineEditing extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        value={INLINE_EDITING_CONTENT}
                        placeholder="Type something ..."
                        toolbarSettings={{ enable: false }}
                        quickToolbarSettings={{
                            text: [
                                'Undo', 'Redo', '|',
                                'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'Formats', 'Alignment', '|',
                                'Table', 'Image', 'Link', '|',
                                'FontName', 'FontSize', '|',
                                'AddComment', '|', 'FindReplace', '|',
                                'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                                'Subscript', 'Superscript', '|', 'FormatPainter', 'ClearFormat'
                            ]
                        }}
                        commentSettings={{
                            user: { id: 'alex-morgan', name: 'Alex Morgan', color: '#6750A4' },
                            documentId: 'comments-review'
                        }}
                        extensions={[basicExtension, commentsExtension, subscriptExtension,
                        superscriptExtension, fontColorExtension, backgroundColorExtension, alignmentExtension,
                        imageExtension, tableExtension, fontFamilyExtension, findReplaceExtension,
                        fontSizeExtension, clearFormatExtension, formatPainterExtension]}
                    />
                </div>

                <div id="action-description">
                    <p>This sample demonstrates inline editing with a quick toolbar for formatting and content insertion.</p>
                </div>
                <div id="description">
                    <p>Inline mode can be achieved using the following configuration:</p>
                    <ol>
                        <li><code>toolbarSettings.enable</code> - Disables the main toolbar to provide an inline editing experience.</li>
                        <li><code>quickToolbarSettings.text</code> - Configures the text quick toolbar that appears when text is selected.</li>
                    </ol>
                    <p>Additionally, the <code>placeholder</code> property is configured to display placeholder text when the editor is empty.</p>
                </div>
            </div>
        );
    }
}
