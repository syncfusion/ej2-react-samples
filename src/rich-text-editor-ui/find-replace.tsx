import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, findReplaceExtension, backgroundColorExtension, fontColorExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

const FIND_REPLACE_CONTENT: string =
    '<h3>Editor Feature Guide</h3>' +
    '<p>The Editor lets you create and edit rich content. Every editor action can be undone, and the editor keeps the selection after each command.</p>' +
    '<p>Try the following search and replace operations:</p>' +
    '<ul>' +
    '<li><p>Search for <strong>editor</strong> to find matching occurrences. Enable <strong>Match Case</strong> to find only lowercase occurrences.</p></li>' +
    '<li><p>Search for <strong>cat</strong> to match cat, catalog, and category. Enable <strong>Match Whole Word</strong> to find only complete word matches.</p></li>' +
    '<li><p>Replace <strong>color</strong> with colour using <strong>Replace</strong> or <strong>Replace All</strong>, then press Ctrl+Z to undo the changes.</p></li>' +
    '<li><p>Select the paragraph containing cat, catalog, and category, enable <strong>Find in Selection</strong>, and search for cat to find matches within the selected content.</p></li>' +
    '</ul>' +
    '<p>The cat sat on the catalog next to the category list.</p>' +
    '<p>Pick a text color, a background color, and a border color. The EDITOR applies each color to the selection.</p>';

export class FindReplace extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        valueFormat="html"
                        value={FIND_REPLACE_CONTENT}
                        toolbarSettings={{
                            items: [
                                'FindReplace', '|',
                                'Bold', 'Italic', 'Underline', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'Formats', '|',
                                'BulletList', 'NumberedList', 'Checklist', '|',
                                'Link', 'Image', 'Table', '|',
                                'Undo', 'Redo'
                            ]
                        }}
                        extensions={[basicExtension, findReplaceExtension, backgroundColorExtension, fontColorExtension, imageExtension, tableExtension, checklistExtension]}
                    />
                </div>

                <div id="action-description"><p>
                        This sample demonstrates the Find and Replace functionality in the Rich Text Editor UI component, which allows users to search for specific text and replace matching occurrences within the editor content.
                    </p>
                </div>

                <div id="description">
                    <p>
                        Click the <code>FindReplace</code> toolbar item or press <kbd>Ctrl</kbd> + <kbd>F</kbd> (<kbd>Cmd</kbd> + <kbd>F</kbd> on Mac) or <kbd>Ctrl</kbd> + <kbd>H</kbd> inside the editor to open the Find and Replace panel.
                    </p>

                    <p>
                        The Find and Replace feature provides the following options:
                    </p>

                    <ul>
                        <li>
                            <b>Match Case</b> - Searches for text that matches the exact letter case of the search term.
                        </li>
                        <li>
                            <b>Match Whole Word</b> - Searches for complete words rather than partial word matches.
                        </li>
                        <li>
                            <b>Find in Selection</b> - Restricts the search to the selected content within the editor.
                        </li>
                        <li>
                            <b>Replace</b> - Replaces an individual matching occurrence with the specified text.
                        </li>
                        <li>
                            <b>Replace All</b> - Replaces all matching occurrences with the specified text.
                        </li>
                    </ul>

                    <p>
                        This sample uses the <code>basicExtension</code> for essential editing features and the <code>findReplaceExtension</code> to enable Find and Replace functionality.
                    </p>
                </div>
            </div>
        );
    }
}
