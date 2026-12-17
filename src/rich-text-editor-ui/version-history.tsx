import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension,
    alignmentExtension, backgroundColorExtension, clearFormatExtension,
    fontColorExtension, imageExtension, tableExtension, checklistExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { DropDownListComponent, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from '../common/sample-base';
import { VERSION_HISTORY_CONTENT } from './version-history-content';
import './version-history.css';

/** A team member who can save and restore versions. */
interface ISampleUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    initials: string;
    theme: string;
    avatarUrl: string;
}

const users: ISampleUser[] = [
    {
        userId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
        avatarUrl: 'src/rich-text-editor-ui/images/3.png'
    },
    {
        userId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
        avatarUrl: 'src/rich-text-editor-ui/images/1.png'
    },
    {
        userId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
        avatarUrl: 'src/rich-text-editor-ui/images/9.png'
    }
];

/** User template for the dropdown. The initials show behind the image, and the image is removed if it fails to load. */
const userTemplate: string = '<div class="vh-user">' +
    '<span class="vh-avatar" style="background: ${theme}">' +
    '<span class="vh-initials">${initials}</span><img src="${avatarUrl}" alt="" onerror="this.remove()" /></span>' +
    '<span>${displayName}</span></div>';

export class VersionHistory extends SampleBase<{}, {}> {
    private editorRef: React.RefObject<RichTextEditorUIComponent> = React.createRef<RichTextEditorUIComponent>();
    private storage: IndexedDbVersionHistoryStorage = new IndexedDbVersionHistoryStorage('rte-version-history-sample');

    /**
     * Records the selected user as the creator of new versions. The editor is not re-created.
     *
     * @param {DropDownChangeEventArgs} args - Change event of the user dropdown.
     * @returns {void}
     */
    private onUserChange = (args: DropDownChangeEventArgs): void => {
        const selected: ISampleUser = users.filter((item: ISampleUser): boolean => item.userId === String(args.value))[0];
        const editor: RichTextEditorUIComponent = this.editorRef.current;
        editor.versionHistorySettings.user = { id: selected.userId, name: selected.displayName };
        editor.dataBind();
    };

    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="sample-container">
                        <div className="default-section">
                            <div className="vh-options">
                                <label htmlFor="user">User</label>
                                <DropDownListComponent
                                    id="user"
                                    dataSource={users}
                                    fields={{ text: 'displayName', value: 'userId' }}
                                    value={users[0].userId}
                                    valueTemplate={userTemplate}
                                    itemTemplate={userTemplate}
                                    width={240}
                                    change={this.onUserChange}
                                />
                            </div>
                            <RichTextEditorUIComponent
                                id="editor"
                                ref={this.editorRef}
                                value={VERSION_HISTORY_CONTENT}
                                toolbarSettings={{
                                    items: [
                                        'VersionHistory', '|', 'Bold', 'Italic', 'Underline', '|',
                                        'FontColor', 'BackgroundColor', '|',
                                        'Formats', 'Alignment', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|',
                                        'Link', 'Image', 'Table', '|',
                                        'ClearFormat', '|',
                                        'Undo', 'Redo'
                                    ]
                                }}
                                height={560}
                                extensions={[basicExtension,
                                alignmentExtension, backgroundColorExtension, clearFormatExtension,
                                fontColorExtension, imageExtension, tableExtension, checklistExtension, versionHistoryExtension]}
                                versionHistorySettings={{
                                    storage: this.storage,
                                    documentId: 'release-notes',
                                    user: { id: users[0].userId, name: users[0].displayName }
                                }}
                            />
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to save and restore versions of a document in the Rich Text Editor UI component. Select the <b>VersionHistory</b> toolbar item to open the History panel.</p>
                </div>
                <div id="description">
                    <p>The Modern Rich Text Editor saves versions of the document when the <code>versionHistoryExtension</code> is loaded. Use the <b>VersionHistory</b> toolbar item to open the History panel, where you can save the current revision, view an earlier version and restore it.</p>
                    <p>The <code>versionHistorySettings.storage</code> property keeps the saved versions. This sample uses <code>IndexedDbVersionHistoryStorage</code>, and <code>versionHistorySettings.documentId</code> identifies the document whose history is shown.</p>
                    <p>Choose a user in the <b>User</b> dropdown. The selected user is recorded as the creator of new versions.</p>
                </div>
            </div>
        );
    }
}
