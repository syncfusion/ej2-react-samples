import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, resizeExtension, backgroundColorExtension, fontColorExtension, tableExtension, checklistExtension, imageExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { updateSampleSection } from '../common/sample-base';

const RESIZABLE_EDITOR_CONTENT: string =
    '<h3>Resizable Modern Rich Text Editor</h3>' +
    '<p>The Modern Rich Text Editor provides a flexible editing experience with a resizable workspace. ' +
    'You can adjust the editor dimensions to accommodate different types of content and improve your editing workflow.</p>' +
    '<h4>How to Resize</h4>' +
    '<p>Drag the resize handle located at the <strong>bottom-right corner</strong> of the editor to adjust its width and height. ' +
    'The editor automatically adapts to the new dimensions while preserving your content and formatting.</p>' +
    '<h4>Key Features</h4>' +
    '<ul>' +
    '<li><strong>Flexible dimensions:</strong> Resize the editor horizontally, vertically, or in both directions.</li>' +
    '<li><strong>Minimum size:</strong> Prevent the editor from becoming too small for comfortable editing.</li>' +
    '<li><strong>Maximum size:</strong> Control how large the editor can grow within the layout.</li>' +
    '<li><strong>Content preservation:</strong> Maintain existing text and formatting while resizing.</li>' +
    '</ul>' +
    '<h4>Try It Yourself</h4>' +
    '<p>Resize the editor using the handle at the bottom-right corner. ' +
    'Experiment with different dimensions and observe how the content adjusts to the available space. ' +
    'You can also edit this text using the formatting options available in the toolbar.</p>';

function ResizableEditor() {
    React.useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <RichTextEditorUIComponent
                    valueFormat='html'
                    value={RESIZABLE_EDITOR_CONTENT}
                    placeholder='Type something...'
                    toolbarSettings={{ items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Formats', '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'HorizontalLine', 'Link', 'Table', 'Image'] }}
                    resizeSettings={{ direction: 'both', minWidth: 300, minHeight: 150, maxHeight: 600 }}
                    extensions={[basicExtension, resizeExtension, backgroundColorExtension, fontColorExtension, tableExtension, checklistExtension, imageExtension]}
                />
            </div>
            <div id="action-description">
                <p>This sample demonstrates the resize feature of the Rich Text Editor UI component, which allows
        users to resize the editor container by dragging the handle placed at the bottom corner of the
        editor.</p>
            </div>
            <div id="description">
            <p>The resize feature is provided as an extension. To use it, add the <code>resizeExtension</code>
            to the <code>extensions</code> collection of the editor. This sample uses the
            <code>basicExtension</code> preset along with the <code>resizeExtension</code>.</p>
            <p>The resize behavior is configured with the following properties:</p>
            <ul>
            <li><code>direction</code> - Specifies the axes along which the editor can be resized. The
            supported values are <code>vertical</code>, <code>horizontal</code> and <code>both</code>.
            The default value is <code>vertical</code>.</li>
            <li><code>minWidth</code> and <code>maxWidth</code> - Specify the minimum and maximum width
            of the editor while resizing. The values can be a number in pixels or a CSS length
            string.</li>
            <li><code>minHeight</code> and <code>maxHeight</code> - Specify the minimum and maximum
            height of the editor while resizing. The values can be a number in pixels or a CSS length
            string.</li>
            </ul>
            </div>
        </div>
    );
}

export default ResizableEditor;
