import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, slashCommandExtension, checklistExtension, collapsibleExtension, calloutExtension, imageExtension, tableExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, subscriptExtension, superscriptExtension, sourceCodeExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

const meetingNotes: string =
    '<h3>Meeting Notes</h3>' +
    '<table style="width:100%; border-collapse: collapse;" border="1">' +
    '<tbody>' +
    '<tr><td><strong>Attendees</strong></td><td></td></tr>' +
    '<tr><td><strong>Date & Time</strong></td><td></td></tr>' +
    '<tr><td><strong>Agenda</strong></td><td></td></tr>' +
    '<tr><td><strong>Discussed Items</strong></td><td></td></tr>' +
    '<tr><td><strong>Action Items</strong></td><td></td></tr>' +
    '</tbody>' +
    '</table>';

const signature: string =
    '<p></p>' +
    '<p>Warm regards,</p>' +
    '<p>John Doe<br>Event Coordinator<br>ABC Company</p>';

export class SlashCommandSample extends SampleBase<{},{}> {
    private editorObj: RichTextEditorUIComponent | null = null;

    private onItemSelect = (args: any): void => {
        const editor: any = this.editorObj;
        if (!editor) { return; }
        if (args.itemData.command === 'MeetingNotes') {
            editor.commands().insertContent().content(meetingNotes).apply();
        } else if (args.itemData.command === 'Signature') {
            editor.commands().insertContent().content(signature).apply();
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <RichTextEditorUIComponent
                        ref={(r: RichTextEditorUIComponent | null) => { this.editorObj = r; }}
                        placeholder='Type "/" and choose format.'
                        slashCommandSettings={{
                            items: [
                                'Paragraph', 'Heading 1', 'Heading 2', 'Heading 3', 'Heading 4',
                                'NumberedList', 'BulletList', 'Checklist', 'Blockquote', 'Table',
                                'Link', 'Image', 'Collapsible Paragraph', 'Collapsible Heading 1',
                                'Collapsible Heading 2', 'Collapsible Heading 3', 'Collapsible Heading 4',
                                'Info', 'Warning', 'Error', 'Success', 'Note',
                                {
                                    text: 'Meeting Notes',
                                    description: 'Insert a meeting note template',
                                    type: 'Custom',
                                    command: 'MeetingNotes',
                                    iconCss: 'e-icons e-description'
                                }, {
                                    text: 'Signature',
                                    description: 'Insert a signature template',
                                    type: 'Custom',
                                    command: 'Signature',
                                    iconCss: 'e-icons e-user'
                                }
                            ],
                            itemSelect: this.onItemSelect as any
                        }}
                        toolbarSettings={{
                            items: [
                                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', 'Collapsible', '|', 'Quote', 'SourceCode'
                            ]
                        }}
                        extensions={[basicExtension, slashCommandExtension, checklistExtension, collapsibleExtension, calloutExtension, imageExtension, tableExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, subscriptExtension, superscriptExtension, sourceCodeExtension]}
                    />
                </div>

                <div id="action-description">
                    <p>
                        This sample demonstrates the Slash Command feature of the
                        Rich Text Editor UI component, including custom Meeting Notes and Signature commands.
                    </p>
                </div>

                <div id="description">
                    <p>
                        The slash command feature is provided as an extension. Add the <code>slashCommandExtension</code> to the <code>extensions</code> collection of the editor. This sample uses the <code>basicExtension</code> preset along with the <code>slashCommandExtension</code>, <code>checklistExtension</code>, <code>collapsibleExtension</code>, <code>calloutExtension</code>, <code>imageExtension</code>, and <code>tableExtension</code> so that all related formatting options are available through the slash command menu.
                    </p>
                    <p>
                        An item is displayed in the slash command menu only when the extension that provides it is loaded. For example, the <code>Checklist</code> item requires the <code>checklistExtension</code>, the collapsible items require the <code>collapsibleExtension</code>, and the <code>Info</code>, <code>Warning</code>, <code>Error</code>, <code>Success</code>, and <code>Note</code> items require the <code>calloutExtension</code>.
                    </p>
                    <p><strong>Custom Slash Command Items</strong></p>
                    <p>
                        Custom items are added using the <code>slashCommandSettings.items</code> property. Two custom commands, <strong>Meeting Notes</strong> and <strong>Signature</strong>, insert predefined content templates and are handled in the <code>itemSelect</code> event. Each item can define <code>text</code>, <code>command</code>, <code>type</code>, <code>iconCss</code> and <code>description</code>.
                    </p>
                </div>
            </div>
        );
    }
}