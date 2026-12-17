import * as React from 'react';
import './events.css';
import { ToolbarItemClickedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/richtexteditor-ui/model/toolbar-settings';
import { BeforeCommandExecuteEventArgs, CommandExecutedEventArgs, BeforeKeyActionEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';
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
import { updateSampleSection } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';

function Events() {
    const rteRef = React.useRef<RichTextEditorUIComponent | null>(null);

    const hostUrl: string = 'https://services.syncfusion.com/js/production/';

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    const appendElement = (html: string): void => {
        if (typeof document === 'undefined') { return; }
        const log = document.getElementById('EventLog');
        if (!log) { return; }
        const span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        log.insertBefore(span, log.firstChild);
    };

    const onCreated = (): void => {
        appendElement('Rich Text Editor UI <b>create</b> event called<hr>');
    };
    const onDestroyed = (): void => {
        appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>');
    };
    const onFocus = (_args: FocusEventArgs): void => {
        appendElement('Rich Text Editor UI <b>focus</b> event called<hr>');
    };
    const onBlur = (_args: BlurEventArgs): void => {
        appendElement('Rich Text Editor UI <b>blur</b> event called<hr>');
    };
    const onBeforeCommandExecute = (args: BeforeCommandExecuteEventArgs): void => {
        appendElement('<b>' + args.command + '</b> command is about to execute<hr>');
    };
    const onCommandExecuted = (args: CommandExecutedEventArgs): void => {
        appendElement('<b>' + args.command + '</b> command is executed with status <b>' + args.status + '</b><hr>');
    };
    const onBeforeKeyAction = (args: BeforeKeyActionEventArgs): void => {
        appendElement('<b>' + args.key + '</b> key action is about to run<hr>');
    };
    const onChange = (_args: ChangeEventArgs): void => {
        appendElement('Rich Text Editor UI <b>change</b> event called<hr>');
    };
    const onItemClick = (args:ToolbarItemClickedEventArgs): void => {
        appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + (args.item?.id || '') + ')<hr>');
    };
    const onBeforeDialogOpen = (_args: BeforeDialogOpenEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called <hr>');
    };
    const onBeforeDialogClose = (_args: BeforeDialogCloseEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called <hr>');
    };
    const onBeforeFileUpload = (_args: BeforeFileUploadEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>');
    };
    const onBeforeFileDrop = (_args: BeforeFileDropEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>');
    };
    const onSlashCommandItemSelect = (_args: SlashCommandItemSelectArgs): void => {
        appendElement('Rich Text Editor UI <b>slashCommanditemSelect</b> event called<hr>');
    };
    const onFileSelected = (_args: FileSelectedEventArgs): void => {
        appendElement('Rich Text Editor UI <b>fileSelected</b> event called<hr>');
    };
    const onFileUploading = (_args: FileUploadingEventArgs): void => {
        appendElement('Rich Text Editor UI <b>fileUploading</b> event called<hr>');
    };
    const onFileUploadSuccess = (_args: FileUploadSuccessEventArgs): void => {
        appendElement('Rich Text Editor UI <b>fileUploadSuccess</b> event called<hr>');
    };
    const onFileUploadFailed = (_args: FileUploadFailedEventArgs): void => {
        appendElement('Rich Text Editor UI <b>fileUploadFailed</b> event called<hr>');
    };
    const onFileRemoving = (_args: FileRemovingEventArgs): void => {
        appendElement('Rich Text Editor UI <b>fileRemoving</b> event called<hr>');
    };

    const onResizeStart = (): void => {
        appendElement('Rich Text Editor UI <b>resizeStart</b> event called<hr>');
    };
    const onResizing = (): void => {
        appendElement('Rich Text Editor UI <b>resizing</b> event called<hr>');
    };
    const onResizeStop = (): void => {
        appendElement('Rich Text Editor UI <b>resizeStop</b> event called<hr>');
    };
    const onBeforePasteCleanup = (): void => {
        appendElement('Rich Text Editor UI <b>beforePasteCleanup</b> event called<hr>');
    };
    const onAfterPasteCleanup = (): void => {
        appendElement('Rich Text Editor UI <b>afterPasteCleanup</b> event called<hr>');
    };

    const onClearClick = (): void => {
        const log = document.getElementById('EventLog');
        if (log) { log.innerHTML = ''; }
    };

    return (
        <div className="control-pane">
            <div className="control-section">
                <div className="col-lg-9">
                   <RichTextEditorUIComponent
                       id="editor"
                       ref={rteRef}
                       toolbarSettings={{
                           items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Video', 'Audio', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|', 'Formats', 'Alignment', 'LineHeight', 'Callout', '|', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'ClearFormat'],
                           itemClicked: onItemClick as any
                       }}
                       slashCommandSettings={{ itemSelect: onSlashCommandItemSelect as any }}
                       created={onCreated}
                       destroyed={onDestroyed}
                       focus={onFocus}
                       blur={onBlur}
                       change={onChange}
                       beforeCommandExecute={onBeforeCommandExecute}
                       commandExecuted={onCommandExecuted}
                       beforeKeyAction={onBeforeKeyAction}
                       beforeDialogOpen={onBeforeDialogOpen}
                       beforeDialogClose={onBeforeDialogClose}
                       beforeFileUpload={onBeforeFileUpload}
                       beforeFileDrop={onBeforeFileDrop}
                       fileSelected={onFileSelected}
                       fileUploading={onFileUploading}
                       fileUploadSuccess={onFileUploadSuccess}
                       fileUploadFailed={onFileUploadFailed}
                       fileRemoving={onFileRemoving}
                       resizeStart={onResizeStart}
                       resizing={onResizing}
                       resizeStop={onResizeStop}
                       beforePasteCleanup={onBeforePasteCleanup}
                       afterPasteCleanup={onAfterPasteCleanup}
                       imageSettings={{
                           uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
                           removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
                           imageUrl: hostUrl + 'RichTextEditor/'
                       }}
                       extensions={[standardExtension]}
                   />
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
                                        <div
                                            className="evtbtn"
                                            style={{
                                                paddingBottom: '10px'
                                            }}
                                        >
                                            <ButtonComponent
                                                id="clear"
                                                cssClass="e-primary"
                                                onClick={onClearClick}
                                                style={{ marginTop: '10px' }}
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

export default Events;
