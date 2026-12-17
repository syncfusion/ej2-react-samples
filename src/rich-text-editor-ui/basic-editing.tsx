import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, alignmentExtension,
    backgroundColorExtension, fontColorExtension, imageExtension,
    subscriptExtension, superscriptExtension, tableExtension,
    sourceCodeExtension, checklistExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';
import { EDITOR_CONTENT } from './basic-editing-content';

export class BasicEditing extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        value={EDITOR_CONTENT}
                        placeholder="Type something."
                        toolbarSettings={{
                            items: [
                                'Undo', 'Redo', '|',
                                'Bold', 'Italic', 'Underline', 'Strikethrough',
                                'Subscript', 'Superscript', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'Formats', 'Alignment', '|',
                                'Link', 'Image', 'Table', '|',
                                'NumberedList', 'BulletList', 'Checklist', '|',
                                'Quote', 'SourceCode'
                            ]
                        }}
                        extensions={[
                            basicExtension, alignmentExtension, backgroundColorExtension,
                            fontColorExtension, imageExtension, subscriptExtension,
                            superscriptExtension, tableExtension, sourceCodeExtension,
                            checklistExtension
                        ]}
                    />
                </div>

                <div id="action-description">
                    <p>This sample demonstrates the Rich Text Editor UI component with a basic toolbar configured for essential editing tasks. The toolbar includes essential formatting options such as text styling (bold, italic, underline, and strikethrough), subscript and superscript, text formats (headings and paragraphs), text alignment, numbered and bulleted lists, quotes, and rich content insertion (links, images, and tables). Additionally, color customization tools for text and background colors are included to provide users with common styling capabilities needed for basic content creation. The SourceCode toolbar item switches between the editor and the HTML source code view.</p>
                </div>

                <div id="description">
                    <p>This configuration is designed for a lightweight editing experience. It uses the default editor setup so you can
                        create and edit content with standard formatting tools while keeping the integration simple.</p>
                </div>
            </div>
        );
    }
}