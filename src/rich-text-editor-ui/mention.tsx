import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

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

const userTemplate: string = '<div style="display:flex;align-items:center;gap:8px;">' +
    '<img src="${avatarUrl}" alt="${displayName}" style="width:28px;height:28px;min-width:28px;border-radius:50%;object-fit:cover;" />' +
    '<span>${displayName}</span></div>';

const MENTION_CONTENT: string =
    '<h3>Mention in Modern Rich Text Editor</h3>' +
    '<p>Hello <span data-mention-id="maria">@Maria Garcia</span>, welcome to the mention demo of the Modern Rich Text Editor.</p>' +
    '<p>Type @ and select a user from the suggestion list to mention them.</p>';

export class Mention extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="sample-container">
                        <div className="default-section">
                            <RichTextEditorUIComponent
                                id="editor"
                                value={MENTION_CONTENT}
                                valueFormat="html"
                                toolbarSettings={{
                                    items: [
                                        'Undo', 'Redo', '|',
                                        'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                        'Formats', 'Quote', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Table', '|',
                                        'InlineCode', 'SourceCode'
                                    ]
                                }}
                                mentionSettings={{
                                    dataSource: mentionUsers,
                                    fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
                                    itemTemplate: userTemplate,
                                    popupWidth: '200px'
                                }}
                                extensions={[basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension]}
                            />
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to mention users in the Modern Rich Text Editor. Type <kbd>@</kbd> in the editor and select a user from the suggestion list to insert a mention.</p>
                </div>
                <div id="description">
                    <p>The <code>mentionSettings</code> property configures the mention feature:</p>
                    <ul>
                        <li><code>dataSource</code> - The users that can be mentioned. This sample provides six users with their avatar images.</li>
                        <li><code>fields</code> - Maps the <code>displayName</code> field to the mention label, the <code>userId</code> field to the stored ID, and the <code>avatarUrl</code> field to the avatar image.</li>
                        <li><code>itemTemplate</code> - Renders each suggestion with the avatar and the name of the user.</li>
                    </ul>
                    <p>This sample uses the <code>basicExtension</code> for essential editing features and the <code>mentionExtension</code> to enable mentions. It also loads the <code>checklistExtension</code>, <code>imageExtension</code>, <code>tableExtension</code> and <code>sourceCodeExtension</code> for the additional toolbar items.</p>
                </div>
            </div>
        );
    }
}
