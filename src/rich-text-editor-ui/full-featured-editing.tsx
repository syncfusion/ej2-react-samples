import * as React from 'react';
import {
    RichTextEditorUIComponent,
    standardExtension, commentsExtension, trackChangesExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';
import { FULL_FEATURED_CONTENT } from './full-featured-editing-content';

const hostUrl: string = 'https://services.syncfusion.com/js/production/';

interface IMentionUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    avatarUrl: string;
}

const mentionUsers: IMentionUser[] = [
    { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: 'src/rich-text-editor-ui/images/1.png' },
    { userId: 'liam', displayName: 'Liam Carter', avatarUrl: 'src/rich-text-editor-ui/images/2.png' },
    { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: 'src/rich-text-editor-ui/images/3.png' },
    { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: 'src/rich-text-editor-ui/images/4.png' },
    { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: 'src/rich-text-editor-ui/images/5.png' },
    { userId: 'noah', displayName: 'Noah Patel', avatarUrl: 'src/rich-text-editor-ui/images/6.png' }
];

const userTemplate: string = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:24px;height:24px;min-width:24px;border-radius:50%;overflow:hidden;">' +
    '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

export class FullFeaturedEditing extends SampleBase<{}, {}>{
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <RichTextEditorUIComponent
                        value={FULL_FEATURED_CONTENT}
                        placeholder='Type something...'
                        clearFormatSettings={{
                            clearInlineFormat: true,
                            clearBlockFormat: true,
                            clearProtectedFormat: true
                        }}
                        toolbarSettings={{
                            type: 'MultiRow',
                            items: [ 'Undo', 'Redo', '|', 'AddComment', 'ViewComments', '|', 'VersionHistory', 'TrackChanges', '|', 'FindReplace', '|', 'Import', 'Export', '|',
                                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Video', 'Audio',
                                    'Table', 'CodeBlock', 'HorizontalLine', 'Quote', 'Collapsible', '|', 'Formats', 'Alignment', 'LineHeight',
                                    'Callout', '|', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|',
                                    'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript',
                                    'Subscript', '|', 'FormatPainter', 'ClearFormat', '|', 'EmojiPicker', 'SourceCode', 'FullScreen', 'Print' ]
                        }}
                        quickToolbarSettings={{
                            table: [ 'Row', 'Column', 'MergeCells', '|', 'TableProperties', 'CellProperties', 'Styles', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|', 'Remove' ],
                            text: ['AddComment', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|', 'Formats', '|', 'Link', 'Table', 'Image', '|', 'FormatPainter', 'ClearFormat']
                        }}
                        imageSettings={{
                            uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
                            removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
                            imageUrl: hostUrl + 'RichTextEditor/'
                        }}
                        commentSettings={{
                            user: { id: 'alex-morgan', name: 'Alex Morgan', color: '#6750A4' },
                            documentId: 'comments-review'
                        }}
                        importExportSettings={{
                            importWord: { serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord' },
                            exportWord: { serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx', fileName: 'rich-text-editor-ui.docx' },
                            exportPDF: { serviceUrl: hostUrl + 'api/RichTextEditor/ExportToPdf', fileName: 'rich-text-editor-ui.pdf' }
                        }}
                        versionHistorySettings={{
                            storage: new IndexedDbVersionHistoryStorage('rte-full-featured-sample'),
                            documentId: 'full-featured-editing'
                        }}
                        trackChangesSettings={{
                            user: { id: 'maria', name: 'Maria', color: '#6750A4', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/1.png' }
                        }}
                        mentionSettings={{
                            dataSource: mentionUsers,
                            fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
                            itemTemplate: userTemplate
                        }}
                        extensions={[standardExtension, versionHistoryExtension, trackChangesExtension, commentsExtension]}
                    />
                </div>

                <div id="action-description">
                    <p>
                        This sample demonstrates the rich text editing and formatting
                        features of the Rich Text Editor UI component with a
                        comprehensive toolbar and Slash Command support.
                    </p>
                </div>

                <div id="description">
                    <p>
                        This sample demonstrates the Rich Text Editor UI component
                        with a comprehensive set of editing, formatting, and content
                        insertion features. The following configurations are used:
                    </p>

                                        <p>The <code>SourceCode</code> toolbar item switches between the editor and the HTML source code view. The <code>FullScreen</code> toolbar item expands the editor to fill the screen and restores its previous size when toggled again.</p>
                    <p>
                        <strong>Enabling Extensions</strong>
                        Every feature is provided as an extension, and the extensions are loaded through the
                        <code>extensions</code> collection of the editor. The editor is configured using the
                        <code>standardExtension</code> preset, which provides a comprehensive set of commonly used
                        editing, formatting, and content insertion features. Additional feature can be enabled by configuring the
                        required extensions
                        based on your application needs, such as Track Changes, Comments, Collaboration,
                        Version History, and other advanced editing capabilities.
                    </p>
<ul>
                        <li>
                            <code>toolbarSettings.items</code> - Configures the
                            toolbar with text formatting, font styling, lists,
                            alignment, indentation, content insertion, and editing
                            tools.
                        </li>
                        <li>
                            <code>quickToolbarSettings.text</code> - Configures the
                            inline quick toolbar that appears when text is selected,
                            providing quick access to formatting and content
                            insertion tools.
                        </li>
                        <li>
                            <code>clearFormatSettings.clearInlineFormat</code> - Removes
                            inline marks such as bold, italic, underline, strikethrough,
                            font family, font size, font color and background color
                            when the Clear Format command is executed.
                        </li>
                        <li>
                            <code>clearFormatSettings.clearBlockFormat</code> - Normalizes
                            eligible block nodes, such as headings, blockquotes,
                            alignment, indentation and lists, back to the default
                            paragraph.
                        </li>
                        <li>
                            <code>clearFormatSettings.clearProtectedFormat</code> - Also
                            removes the marks that are normally preserved by the Clear
                            Format command, such as hyperlinks.
                        </li>
                        <li>
                            <code>imageSettings.uploadUrl</code> - Specifies the server
                            URL used to upload images.
                        </li>
                        <li>
                            <code>imageSettings.removeUrl</code> - Specifies the server
                            URL used to remove the uploaded images.
                        </li>
                        <li>
                            <code>imageSettings.imageUrl</code> - Specifies the base
                            URL used to resolve the uploaded images.
                        </li>
                        <li>
                            <code>quickToolbarSettings.text</code> - Configures the
                            inline quick toolbar that appears when text is selected,
                            providing quick access to formatting and content
                            insertion tools.
                        </li>
                        <li>
                            <code>value</code> - Sets the initial content of the
                            Rich Text Editor.
                        </li>
                        <li>
                            <code>placeholder</code> - Displays placeholder text
                            when the editor does not contain any content.
                        </li>
                    </ul>

                    <p>The configured toolbar provides the following editing capabilities:</p>

                    <ul>
                        <li>
                            <code>Text Formatting</code> - Applies Bold, Italic,
                            Underline, Strikethrough, Inline Code, Subscript, and
                            Superscript formatting.
                        </li>
                        <li>
                            <code>Font</code> - Provides font family, font size,
                            font color, and background color options.
                        </li>
                        <li>
                            <code>Line Height</code> - Sets the line spacing of the
                            selected content using the <code>LineHeight</code> dropdown.
                        </li>
                        <li>
                            <code>Lists</code> - Provides bulleted, numbered, and
                            checklist list options.
                        </li>
                        <li>
                            <code>Content Insertion</code> - Allows users to insert
                            links, images, and tables.
                        </li>
                        <li>
                            <code>Alignment and Indentation</code> - Provides
                            alignment and indentation options for content.
                        </li>
                        <li>
                            <code>Formats</code> - Applies predefined formats such
                            as paragraphs and headings.
                        </li>
                        <li>
                            <code>Editing</code> - Provides Undo, Redo, and Clear
                            Format operations.
                        </li>
                        <li>
                            <code>Document Operations</code> - Provides options to print the editor content, view its underlying HTML source code, and expand the editor to full screen.
                        </li>
                        <li>
                            <code>Additional Content</code> - Provides options for
                            inserting horizontal lines, quotes, code blocks, and
                            callouts.
                        </li>
                        <li>
                            <code>Case Conversion</code> - Converts selected text
                            to lowercase or uppercase.
                        </li>
                    </ul>
                    <p><strong>Mention Support</strong></p>
                    <p>
                        The <code>mentionSettings</code> property configures the mention feature using
                        a custom user data source. Users can search and insert mentions from the
                        suggestion list, which displays user names and avatars through a customized
                        item template.
                    </p>
                    <p>
                        The <code>TrackChanges</code> toolbar item, placed after the Comments items, records insertions, deletions,
                        replacements, and formatting changes as pending changes. The <code>trackChangesSettings</code> property
                        identifies the author. Tracking starts off and is turned on from the TrackChanges toolbar item. Each change
                        can be accepted or discarded from the Changes panel.
                    </p>
                </div>
            </div>
        );
    }
}