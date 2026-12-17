import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { PropertyPane } from '../common/property-pane';
import { PASTE_CLEANUP_CONTENT } from './paste-cleanup-content';
import { SampleBase } from '../common/sample-base';

const formatData = [
    { text: 'Prompt', value: 'prompt' },
    { text: 'Plain Text', value: 'plainText' },
    { text: 'Keep Format', value: 'keepFormat' },
    { text: 'Clean Format', value: 'cleanFormat' }
];

const parseList = (value: string): string[] =>
    value.split(',').map((item: string) => item.trim().replace(/^['"]|['"]$/g, '')).filter((item: string) => item !== '');

export class PasteCleanup extends SampleBase<{}, {}> {
    private editorObj: RichTextEditorUIComponent | null = null;

    private onBefore = (): void => { /* beforePasteCleanup */ };
    private onAfter = (): void => { /* afterPasteCleanup */ };

    private formatChange = (args: any): void => {
        const settings: any = this.editorObj && this.editorObj.pasteCleanupSettings;
        if (!settings) { return; }
        const selected: string = args.value;
        if (selected === 'prompt') {
            settings.prompt = true;
            settings.plainText = false;
        } else if (selected === 'plainText') {
            settings.prompt = false;
            settings.plainText = true;
        } else if (selected === 'keepFormat') {
            settings.prompt = false;
            settings.plainText = false;
            settings.keepFormat = true;
        } else if (selected === 'cleanFormat') {
            settings.prompt = false;
            settings.plainText = false;
            settings.keepFormat = false;
        }
    };
    private bind = (key: string) => (e: React.FocusEvent<HTMLInputElement>): void => {
        const value: string = e.target.value.trim();
        const settings: any = this.editorObj && this.editorObj.pasteCleanupSettings;
        if (value !== '' && settings) { settings[key] = parseList(value); }
    };

    render() {
        const onBefore = this.onBefore;
        const onAfter = this.onAfter;
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className="col-lg-9 control-section">
                        <RichTextEditorUIComponent
                            id="defaultRTE"
                            ref={(r: RichTextEditorUIComponent | null) => { this.editorObj = r; }}
                            value={PASTE_CLEANUP_CONTENT}
                        pasteCleanupSettings={{ prompt: true, plainText: false, keepFormat: false }}
                        beforePasteCleanup={onBefore}
                        afterPasteCleanup={onAfter}
                        toolbarSettings={{
                            items: [
                                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
                            ]
                        }}
                        extensions={[standardExtension]}
                        />
                    </div>
                <div className="col-lg-3 property-section">
                    <PropertyPane title="Properties">
                    <table id="property" title="Properties" style={{ width: '100%', margin: '10px' }}>
                        <tbody>
                            <tr>
                                <td><div>Format Option</div></td>
                                <td><div style={{ paddingLeft: '10px' }}>
                                    <DropDownListComponent id="formattingOption" dataSource={formatData} fields={{ text: 'text', value: 'value' }} value="prompt" popupHeight="200px" change={this.formatChange} />
                                </div></td>
                            </tr>
                            <tr>
                                <td><div>Denied Tags</div></td>
                                <td><div><input id="deniedTags" type="text" className="e-input" placeholder="'img[!href]', 'h1'" onBlur={this.bind('deniedTags')} /></div></td>
                            </tr>
                            <tr>
                                <td><div>Denied Attributes</div></td>
                                <td><div><input id="deniedAttributes" type="text" className="e-input" placeholder="'id', 'title'" onBlur={this.bind('deniedAttrs')} /></div></td>
                            </tr>
                        </tbody>
                    </table>
                    </PropertyPane>
                </div>
                </div>
                <div id="action-description">
                    <p>This example demonstrates the paste cleanup feature of the Rich Text Editor UI component. Copy your content from MS Word, Visual Studio Code, or another website, and paste it within the editor to clean it up.</p>
                </div>
                <div id="description">
    <p>The Rich Text Editor UI allows to paste the HTML content from MS Word or other websites. The editor cleans up the pasted HTML content by considering the following items.</p>
    <ul>
        <li>The unformatted HTML element (MOS XML format) content is converted to standard HTML elements.</li>
        <li>The MS Office prefixed style properties are converted to proper CSS style properties.</li>
        <li>The unwanted tags, CSS styles, and comments are removed from the copied content.</li>
    </ul>
    <p>The following settings are available to clean up the content in the <code>pasteCleanupSettings</code> property:</p>
    <ul>
        <li>Select any option in the <code>Format Option</code> drop-down list for the pasted content.
            <ul>
                <li>Select the <code>Prompt</code> option to invoke a prompt dialog with paste options on pasting the content in the editor.</li>
                <li>Select the <code>Plain Text</code> option to paste the content as plain text.</li>
                <li>Select the <code>Keep Format</code> option to keep the same format in the copied content.</li>
                <li>Select the <code>Clean Format</code> option to remove the style format in the copied content.</li>
            </ul>
        </li>
        <li>Fill the <code>Denied Tags</code> text box to ignore the tags when pasting HTML content. For example:
            <ul>
                <li><code>['a[!href]']</code> - paste the content by filtering anchor tags that do not have the 'href' attribute.</li>
                <li><code>['a[href, target]']</code> - paste the content by filtering anchor tags that have the 'href' and 'target' attributes.</li>
            </ul>
        </li>
        <li>Fill the <code>Denied Attributes</code> text box to paste the content by filtering out these attributes from the content. For example:
            <ul>
                <li><code>['id', 'title']</code> - this will remove the attributes 'id' and 'title' from all tags.</li>
            </ul>
        </li>
    </ul>
    <p>Paste cleanup is included in the <code>standardExtension</code> loaded through the <code>extensions</code> property, and raises the <code>beforePasteCleanup</code> and <code>afterPasteCleanup</code> events.</p>
</div>
            </div>
        );
    }
}
