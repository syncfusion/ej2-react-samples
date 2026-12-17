import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, alignmentExtension, mentionExtension, trackChangesExtension,
    tableExtension, imageExtension, fontColorExtension, backgroundColorExtension, checklistExtension,
    calloutExtension, codeBlockExtension, fontSizeExtension, fontFamilyExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { DropDownListComponent, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent, ChangeEventArgs as CheckBoxChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from '../common/sample-base';
import { TRACK_CHANGES_CONTENT } from './track-changes-content';
import { CommandExecutedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';
import './track-changes.css';

/** An author of the sample. Names, profile images and colours are resolved through the mention data source. */
interface ISampleAgent {
    [key: string]: Object;
    agentId: string;
    displayName: string;
    initials: string;
    theme: string;
    avatarUrl: string;
}

interface ITrackChangesState {
    editorKey: number;
    content: any;
    author: string;
    readOnly: boolean;
    canDiscard: boolean;
}

const agents: ISampleAgent[] = [
    {
        agentId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
        avatarUrl: 'src/rich-text-editor-ui/images/3.png'
    },
    {
        agentId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
        avatarUrl: 'src/rich-text-editor-ui/images/1.png'
    },
    {
        agentId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
        avatarUrl: 'src/rich-text-editor-ui/images/9.png'
    }
];

/** Author template for the dropdown. The initials show behind the image, and the image is removed if it fails to load. */
const userTemplate: string = '<div class="tc-user"><span class="tc-avatar" style="background: ${theme}">' +
    '<span class="tc-initials">${initials}</span><img src="${avatarUrl}" alt="" onerror="this.remove()" /></span>' +
    '<span>${displayName}</span></div>';

/**
 * Returns the sample author with the given id.
 *
 * @param {string} id - Author id.
 * @returns {ISampleAgent} The author.
 */
const agentOf = (id: string): ISampleAgent => agents.filter((item: ISampleAgent): boolean => item.agentId === id)[0];

export class TrackChanges extends SampleBase<{}, ITrackChangesState> {
    private editorRef: React.RefObject<RichTextEditorUIComponent> = React.createRef<RichTextEditorUIComponent>();
    // Re-creating the editor on an author switch closes its sidebar, so the open state is kept here.
    private isChangesPanelOpen: boolean = false;
    // Re-creating the editor on an author switch resets tracking, so the on/off state is kept here.
    // It is updated only from the commandExecuted event, so it always matches the editor.
    private isTrackingOn: boolean = false;
    // Set when the editor is re-created, so the kept state is applied once the new editor is mounted.
    private restorePending: boolean = false;

    constructor(props: {}) {
        super(props);
        this.state = {
            editorKey: 0,
            content: TRACK_CHANGES_CONTENT,
            author: 'selma-rose',
            readOnly: false,
            canDiscard: true
        };
    }

    componentDidUpdate(): void {
        if (this.restorePending) {
            this.restorePending = false;
            const editor: RichTextEditorUIComponent = this.editorRef.current;
            if (this.isTrackingOn) {
                editor.ui.trackChanges.enableTrackChanges();
            }
            // Read-only is applied after tracking is restored, because the editor ignores enable while read-only.
            editor.readOnly = this.state.readOnly;
            if (this.isChangesPanelOpen) {
                editor.ui.trackChanges.showChangesPanel();
            }
        }
    }

    /**
     * Allows accepting any change, and discarding only when the reviewer option is ticked.
     *
     * @param {Object} change - Change being resolved.
     * @param {string} action - Requested action.
     * @returns {boolean} Whether the action is allowed.
     */
    private canResolve = (change: Object, action: string): boolean => action === 'accept' || this.state.canDiscard;

    private onAuthorChange = (args: DropDownChangeEventArgs): void => {
        // The author is read when the extension is bound, so switching the author re-creates the editor from the current document.
        const editor: RichTextEditorUIComponent = this.editorRef.current;
        this.restorePending = true;
        this.setState({
            editorKey: this.state.editorKey + 1,
            content: editor.getDocument(),
            author: args.value as string
        });
    };

    private onReadOnlyChange = (args: CheckBoxChangeEventArgs): void => {
        const checked: boolean = args.checked as boolean;
        this.setState({ readOnly: checked });
        this.editorRef.current.readOnly = checked;
    };

    private onDiscardChange = (args: CheckBoxChangeEventArgs): void => {
        const checked: boolean = args.checked as boolean;
        this.setState({ canDiscard: checked }, (): void => {
            // A new canResolve function refreshes the Discard buttons on the cards.
            const editor: RichTextEditorUIComponent = this.editorRef.current;
            editor.trackChangesSettings.canResolve = this.canResolve;
            editor.dataBind();
        });
    };

    private onBeforeSidebarOpen = (args: { panelId?: string }): void => {
        if (args.panelId === 'trackChanges') {
            this.isChangesPanelOpen = true;
        }
    };

    private onBeforeSidebarClose = (args: { panelId?: string }): void => {
        if (args.panelId === 'trackChanges') {
            this.isChangesPanelOpen = false;
        }
    };

    private onCommandExecuted = (args: CommandExecutedEventArgs): void => {
        if (args.command === 'enableTrackChanges' || args.command === 'disableTrackChanges') {
            this.isTrackingOn = args.command === 'enableTrackChanges';
        }
    };

    render() {
        const agent: ISampleAgent = agentOf(this.state.author);
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="sample-container">
                        <div className="default-section">
                            <div className="tc-options">
                                <label htmlFor="user">User</label>
                                <DropDownListComponent
                                    id="user"
                                    dataSource={agents}
                                    fields={{ text: 'displayName', value: 'agentId' }}
                                    value={this.state.author}
                                    valueTemplate={userTemplate}
                                    itemTemplate={userTemplate}
                                    width={240}
                                    change={this.onAuthorChange}
                                />
                                <CheckBoxComponent id="readonly" label="Read-only" checked={this.state.readOnly} change={this.onReadOnlyChange} />
                                <CheckBoxComponent id="reviewer" label="Can discard changes" checked={this.state.canDiscard} change={this.onDiscardChange} />
                            </div>
                            <RichTextEditorUIComponent
                                key={this.state.editorKey}
                                id="editor"
                                ref={this.editorRef}
                                value={this.state.content}
                                height={560}
                                toolbarSettings={{
                                    items: [
                                        'TrackChanges', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                        'Formats', 'Alignment', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Table', 'Image', '|',
                                        'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'Callout', 'Quote', 'CodeBlock'
                                    ]
                                }}
                                extensions={[
                                    basicExtension, alignmentExtension, mentionExtension, trackChangesExtension, tableExtension, imageExtension,
                                    fontColorExtension, backgroundColorExtension, checklistExtension, calloutExtension, codeBlockExtension,
                                    fontSizeExtension, fontFamilyExtension
                                ]}
                                beforeSidebarOpen={this.onBeforeSidebarOpen}
                                beforeSidebarClose={this.onBeforeSidebarClose}
                                commandExecuted={this.onCommandExecuted}
                                mentionSettings={{
                                    dataSource: agents,
                                    fields: { text: 'displayName', value: 'agentId', color: 'theme', avatarUrl: 'avatarUrl' }
                                }}
                                trackChangesSettings={{
                                    user: { id: agent.agentId, name: agent.displayName, color: agent.theme, avatarUrl: agent.avatarUrl },
                                    canResolve: this.canResolve
                                }}
                            />
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates how to review tracked changes in the Rich Text Editor UI component. The editor opens with pending insertions, deletions, replacements, formatting, alignment and block changes by three authors.</p>
                </div>
                <div id="description">
                    <p>The Modern Rich Text Editor records edits as Track Changes when the <code>trackChangesExtension</code> is loaded. Use the <b>TrackChanges</b> toolbar item to turn tracking on or off, accept or discard all changes, or only selected suggestions, or open and close the Changes panel with <b>View Changes</b>. Each change card lists its author, type and description, and provides Accept and Discard actions.</p>
                    <p>The <code>trackChangesSettings.user</code> property identifies the current author. Choose an author in the <b>User</b> dropdown to switch to that author. Tracking on or off, the pending changes with their original authors, and the open or closed Changes panel are kept, and new edits are recorded under the selected author. The <b>Read-only</b> option locks the document, and <b>Can discard changes</b> controls whether reviewers can discard changes.</p>
                </div>
            </div>
        );
    }
}
