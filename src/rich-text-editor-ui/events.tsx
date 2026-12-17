import * as React from 'react';
import { ToolbarItemClickedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/richtexteditor-ui/model/toolbar-settings';
import { BeforeCommandExecuteEventArgs, CommandExecutedEventArgs, BeforeKeyActionEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';
import './events.css';
import {
    RichTextEditorUIComponent,
    BeforeDialogCloseEventArgs,
    BeforeDialogOpenEventArgs,
    BeforeFileDropEventArgs,
    BeforeFileUploadEventArgs,
    BlurEventArgs,
    ChangeEventArgs,
    FileRemovingEventArgs,
    FileSelectedEventArgs,
    FileUploadFailedEventArgs,
    FileUploadSuccessEventArgs,
    FileUploadingEventArgs,
    FocusEventArgs,
    SlashCommandItemSelectArgs,
    standardExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';

export class Events extends SampleBase<{}, {}> {
    private rteObj: RichTextEditorUIComponent | null = null;

    private hostUrl: string = 'https://services.syncfusion.com/js/production/';

    private setRteObj = (obj: RichTextEditorUIComponent | null): void => {
        this.rteObj = obj;
    };

    private appendElement = (html: string): void => {
        if (typeof document === 'undefined') { return; }
        const log = document.getElementById('EventLog');
        if (!log) { return; }
        const span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        log.insertBefore(span, log.firstChild);
    };

    private onCreated = (): void => {
        this.appendElement('Rich Text Editor UI <b>create</b> event called<hr>');
    };
    private onDestroyed = (): void => {
        this.appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>');
    };
    private onFocus = (_args: FocusEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>focus</b> event called<hr>');
    };
    private onBlur = (_args: BlurEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>blur</b> event called<hr>');
    };
    private onBeforeCommandExecute = (args: BeforeCommandExecuteEventArgs): void => {
        this.appendElement('<b>' + args.command + '</b> command is about to execute<hr>');
    };
    private onCommandExecuted = (args: CommandExecutedEventArgs): void => {
        this.appendElement('<b>' + args.command + '</b> command is executed with status <b>' + args.status + '</b><hr>');
    };
    private onBeforeKeyAction = (args: BeforeKeyActionEventArgs): void => {
        this.appendElement('<b>' + args.key + '</b> key action is about to run<hr>');
    };
    private onChange = (_args: ChangeEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>change</b> event called<hr>');
    };
    private onItemClick = (args: ToolbarItemClickedEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + (args.item?.id || '') + ')<hr>');
    };
    private onBeforeDialogOpen = (_args: BeforeDialogOpenEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called <hr>');
    };
    private onBeforeDialogClose = (_args: BeforeDialogCloseEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called <hr>');
    };
    private onBeforeFileUpload = (_args: BeforeFileUploadEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>');
    };
    private onBeforeFileDrop = (_args: BeforeFileDropEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>');
    };
    private onSlashCommandItemSelect = (_args: SlashCommandItemSelectArgs): void => {
        this.appendElement('Rich Text Editor UI <b>slashCommanditemSelect</b> event called<hr>');
    };
    private onFileSelected = (_args: FileSelectedEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>fileSelected</b> event called<hr>');
    };
    private onFileUploading = (_args: FileUploadingEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>fileUploading</b> event called<hr>');
    };
    private onFileUploadSuccess = (_args: FileUploadSuccessEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>fileUploadSuccess</b> event called<hr>');
    };
    private onFileUploadFailed = (_args: FileUploadFailedEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>fileUploadFailed</b> event called<hr>');
    };
    private onFileRemoving = (_args: FileRemovingEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>fileRemoving</b> event called<hr>');
    };

    private onResizeStart = (): void => {
        this.appendElement('Rich Text Editor UI <b>resizeStart</b> event called<hr>');
    };
    private onResizing = (): void => {
        this.appendElement('Rich Text Editor UI <b>resizing</b> event called<hr>');
    };
    private onResizeStop = (): void => {
        this.appendElement('Rich Text Editor UI <b>resizeStop</b> event called<hr>');
    };
    private onBeforePasteCleanup = (): void => {
        this.appendElement('Rich Text Editor UI <b>beforePasteCleanup</b> event called<hr>');
    };
    private onAfterPasteCleanup = (): void => {
        this.appendElement('Rich Text Editor UI <b>afterPasteCleanup</b> event called<hr>');
    };

    private onClearClick = (): void => {
        const log = document.getElementById('EventLog');
        if (log) { log.innerHTML = ''; }
    };

    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="col-lg-9">
                        <RichTextEditorUIComponent
                            id="editor"
                            ref={this.setRteObj}
                            toolbarSettings={{
                                items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Video', 'Audio', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|', 'Formats', 'Alignment', 'LineHeight', 'Callout', '|', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'ClearFormat'],
                                itemClicked: this.onItemClick as any
                            }}
                            slashCommandSettings={{ itemSelect: this.onSlashCommandItemSelect as any }}
                            created={this.onCreated}
                            destroyed={this.onDestroyed}
                            focus={this.onFocus}
                            blur={this.onBlur}
                            change={this.onChange}
                            beforeCommandExecute={this.onBeforeCommandExecute}
                            commandExecuted={this.onCommandExecuted}
                            beforeKeyAction={this.onBeforeKeyAction}
                            beforeDialogOpen={this.onBeforeDialogOpen}
                            beforeDialogClose={this.onBeforeDialogClose}
                            beforeFileUpload={this.onBeforeFileUpload}
                            beforeFileDrop={this.onBeforeFileDrop}
                            fileSelected={this.onFileSelected}
                            fileUploading={this.onFileUploading}
                            fileUploadSuccess={this.onFileUploadSuccess}
                            fileUploadFailed={this.onFileUploadFailed}
                            fileRemoving={this.onFileRemoving}
                            resizeStart={this.onResizeStart}
                            resizing={this.onResizing}
                            resizeStop={this.onResizeStop}
                            beforePasteCleanup={this.onBeforePasteCleanup}
                            afterPasteCleanup={this.onAfterPasteCleanup}
                            imageSettings={{
                                uploadUrl: this.hostUrl + 'api/RichTextEditor/SaveFile',
                                removeUrl: this.hostUrl + 'api/RichTextEditor/DeleteFile',
                                imageUrl: this.hostUrl + 'RichTextEditor/'
                            }}
                            extensions={[standardExtension]}
                        />
                    </div>
                </div>

                <div className="col-lg-3 property-section">
                    <PropertyPane title="Event Trace">
                        <table
                            id="property"
                            title="Event Trace"
                            style={{
                                width: '100%',
                                margin: '10px'
                            }}
                        >
                            <tbody>
                                <tr>
                                    <td>
                                        <div
                                            className="eventarea"
                                            style={{
                                                height: '245px',
                                                overflow: 'auto'
                                            }}
                                        >
                                            <span
                                                className="EventLog"
                                                id="EventLog"
                                                style={{
                                                    wordBreak: 'normal'
                                                }}
                                            ></span>
                                        </div>
                                    </td>
                                </tr>

                                <tr>
                                    <td>
                                        <div className="evtbtn">
                                            <ButtonComponent
                                                id="clear"
                                                cssClass="e-primary"
                                                onClick={this.onClearClick}
                                            >
                                                Clear
                                            </ButtonComponent>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>

                <div id="action-description">
                    <p>This sample demonstrates the events that trigger on every action of the Rich Text Editor UI. The event details are
                        showcased in the event trace panel.</p>
                </div>
                <div id="description">
                    <p>The Rich Text Editor triggers the events based on its actions.
                        The events can be used as an extension point to perform custom operations.</p>
                    <ul>
                        <li><code>created</code> - Triggers when the control is created.</li>
                        <li><code>destroyed</code> - Triggers when the control is destroyed.</li>
                        <li><code>focus</code> - Triggers when the editor is in focus.</li>
                        <li><code>blur</code> - Triggers when focused out of the editor.</li>
                        <li><code>change</code> - Triggers when the content of the editor is changed.</li>
                        <li><code>beforeCommandExecute</code> - Triggers before every command runs.</li>
                        <li><code>commandExecuted</code> - Triggers after every command that ran, with its status.</li>
                        <li><code>beforeKeyAction</code> - Triggers before the editor handles Enter, Backspace or Delete.</li>
                        <li><code>beforeDialogOpen</code> - Triggers before a built-in dialog is opened.</li>
                        <li><code>beforeDialogClose</code> - Triggers before a built-in dialog is closed.</li>
                        <li><code>beforeFileUpload</code> - Triggers before a file is uploaded.</li>
                        <li><code>beforeFileDrop</code> - Triggers when a file is dropped into the editor.</li>
                        <li><code>fileSelected</code> - Triggers when a file is selected for upload.</li>
                        <li><code>fileUploading</code> - Triggers when the selected file begins to upload.</li>
                        <li><code>fileUploadSuccess</code> - Triggers when the file is successfully uploaded.</li>
                        <li><code>fileUploadFailed</code> - Triggers when there is an error during the file upload.</li>
                        <li><code>fileRemoving</code> - Triggers when the selected file is removed.</li>
<li><code>resizeStart</code> - Triggers when the resize operation starts. The event arguments are of type <code>ResizeStartEventArgs</code>.</li>
<li><code>resizing</code> - Triggers continuously while the editor is being resized. The event arguments are of type <code>ResizingEventArgs</code>.</li>
<li><code>resizeStop</code> - Triggers when the resize operation is completed. The event arguments are of type <code>ResizeStopEventArgs</code>.</li>
<li><code>beforePasteCleanup</code> - Triggers before the pasted content is cleaned up. The event arguments are of type <code>BeforePasteCleanupEventArgs</code>.</li>
<li><code>afterPasteCleanup</code> - Triggers after the pasted content is cleaned up. The event arguments are of type <code>AfterPasteCleanupEventArgs</code>.</li>
                    </ul>
                    <p><b>Enabling Extensions</b></p>
                    <p>The above features are provided as extensions and have to be included in your application. To use them,
                        add the required extensions to the <code>extensions</code> collection of the editor. For example, to use
                        image and link, use <code>standardExtension</code> or list the individual extensions using
                        <code>extensions: [imageExtension, linkExtension]</code>.
                    </p>
                </div>
            </div>
        );
    }
}
