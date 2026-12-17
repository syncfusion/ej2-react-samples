import * as React from 'react';
import { Dialog } from '@syncfusion/ej2-popups';
import { RichTextEditorUIComponent, basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';
import './insert-special-characters.css';

const SPECIAL_CHARACTERS: string[] = [
    'ˆ', 'ˇ', '˘', '{', '|', '}', '~', ' ', '¡', '¢', '£', '¤',
    '¥', '₡', '¦', '§', '¨', '©', 'ª', '«', '¬', '­', '®', '¯',
    '°', '±', '²', '³', '´', 'µ', '¶', '·', '¸', '¹', 'º', '»',
    '¼', '½', '¾', '¿', 'À', 'Á', 'Â', 'Ã', 'Ä', 'Å', 'Æ', 'Ç',
    'È', 'É', 'Ê', 'Ë', 'Ì', 'Í', 'Î', 'Ï', 'Ð', 'Ñ', 'Ò', 'Ó'
];

export class InsertSpecialCharacters extends SampleBase<{}, {}> {
    private editorObj: RichTextEditorUIComponent | null = null;
    private dialogObj: Dialog | null = null;
    private saveSelection: Range | null = null;

    public componentWillUnmount(): void {
        if (this.editorObj) {
            try { this.editorObj.destroy(); } catch { /* noop */ }
            this.editorObj = null;
        }
        if (this.dialogObj) {
            try { this.dialogObj.destroy(); } catch { /* noop */ }
            this.dialogObj = null;
        }
    }

    private onEditorCreated = (): void => {
        if (!this.editorObj) { return; }

        const dialogCtn: HTMLElement | null = document.getElementById('rteSpecial_char');
        if (!dialogCtn) { return; }

        this.dialogObj = new Dialog({
            header: 'Special Characters',
            content: dialogCtn,
            target: document.getElementById('rteSection') as HTMLElement,
            showCloseIcon: false,
            isModal: true,
            width: '45%',
            height: 'auto',
            visible: false,
            overlayClick: this.onDialogOverlay,
            buttons: [
                { buttonModel: { content: 'Insert', isPrimary: true }, click: this.onInsert },
                { buttonModel: { content: 'Cancel' }, click: this.onDialogOverlay }
            ],
            created: this.onDialogCreated
        });
        this.dialogObj.appendTo('#customTbarDialog');
        this.dialogObj.hide();

        const customBtn: HTMLElement | null = this.editorObj.element.querySelector('#custom_tbar') as HTMLElement;
        if (customBtn) {
            customBtn.onclick = (): void => {
                this.editorObj?.focusIn();
                if (this.dialogObj) {
                    this.dialogObj.element.style.display = '';
                }
                const selection: Selection | null = window.getSelection();
                if (selection && selection.rangeCount > 0) {
                    this.saveSelection = selection.getRangeAt(0).cloneRange();
                }
                this.dialogObj?.show();
            };
        }
    };

    private onDialogCreated = (): void => {
        const dialogCtn: HTMLElement | null = document.getElementById('rteSpecial_char');
        if (!dialogCtn) { return; }
        dialogCtn.onclick = (e: MouseEvent): void => {
            const target: Element = e.target as Element;
            const activeEle: HTMLElement | null = this.dialogObj?.element.querySelector('.char_block.e-active') as HTMLElement;
            if (target.classList.contains('char_block')) {
                target.classList.add('e-active');
                if (activeEle) {
                    activeEle.classList.remove('e-active');
                }
            }
        };
    };

    private onInsert = (): void => {
        const activeEle: HTMLElement | null = this.dialogObj?.element.querySelector('.char_block.e-active') as HTMLElement;
        if (activeEle && this.saveSelection && this.editorObj && this.editorObj.inputElement) {
            this.editorObj.focusIn();
            const select: Selection | null = window.getSelection();
            if (select) {
                select.removeAllRanges();
                select.addRange(this.saveSelection);
            }
            this.editorObj.commands().insertContent()
                .content(activeEle.textContent || '')
                .apply();
        }
        this.onDialogOverlay();
    };

    private onDialogOverlay = (): void => {
        const activeEle: HTMLElement | null = this.dialogObj?.element.querySelector('.char_block.e-active') as HTMLElement;
        if (activeEle) {
            activeEle.classList.remove('e-active');
        }
        this.dialogObj?.hide();
    };

    private renderSpecialCharacters(): JSX.Element[] {
        return SPECIAL_CHARACTERS.map((character: string, index: number) => (
            <div
                key={index}
                className="char_block"
                title={character}
            >
                {character}
            </div>
        ));
    }

    public render(): JSX.Element {
        return (
            <div className="control-pane">
                <div className="control-section e-rte-custom-tbar-section" id="rteCustomTool">
                    <div className="sample-container">
                        <div className="default-section" id="rteSection">
                            <RichTextEditorUIComponent
                                ref={(scope) => { this.editorObj = scope; }}
                                value="<p style='margin-right:10px'>The &quot;Insert Special Characters&quot; command is configured as the last item of the toolbar. Click on the command to show the special characters list, and then choose the character to be inserted in the editor through the public insertContent command.</p>"
                                valueFormat="html"
                                toolbarSettings={{
                                    items: [
                                        'Bold', 'Italic', 'Underline', '|',
                                        'Formats', 'Alignment', '|',
                                        'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                                        'Link', 'Image', 'Table', '|',
                                        {
                                            id: 'custom_tbar',
                                            tooltipText: 'Insert Special Characters',
                                            actionId: 'insertSpecialCharacters',
                                            template: '<button class="e-tbar-btn e-btn" tabindex="-1" id="custom_tbar" style="width:100%">' +
                                                '<div class="e-tbar-btn-text" style="font-weight: 400;"> &#937;</div></button>'
                                        } as any,
                                        '|', 'Undo', 'Redo'
                                    ]
                                }}
                                created={this.onEditorCreated}
                                extensions={[basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension]}
                            />
                            <div id="customTbarDialog" style={{ display: 'none' }}>
                                <div id="rteSpecial_char">
                                    {this.renderSpecialCharacters()}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="action-description">
                    <p>
                        This sample shows how to add a custom <strong>Insert Special Characters</strong> command to the
                        toolbar of the Rich Text Editor UI. The <code>&#937;</code> command opens a popup that lists
                        special characters. Click a character and press <strong>Insert</strong> to insert it at the caret
                        position through the public
                        <code> commands().insertContent().content(content).apply() </code> API.
                    </p>
                </div>

                <div id="description">
                    <p>
                        The Modern Rich Text Editor allows you to configure your own commands on its toolbar using the
                        <code> toolbarSettings </code> property. The command can be plain text, icon, or an HTML
                        template. You can also define the order and the group where the command should be included.
                        Bind the action to the command by getting its instance.
                    </p>
                    <p>
                        The custom <code>&#937;</code> button in this sample is wired to the public
                        <code> insertContent </code> command through the command facade. When the user clicks
                        <strong> Insert </strong> in the popup, the selected character is inserted through
                        <code> commands().insertContent().content(content).apply() </code> instead of going through the
                        editor&apos;s underlying core, so the sample demonstrates the public API end to end.
                    </p>
                    <p>
                        The custom command is defined in the <code>toolbarSettings.items</code> collection with an
                        <code> id </code>, a <code> tooltipText </code>, an <code> actionId </code> and an HTML
                        <code> template </code>, and its click handler is bound to the element instance that is
                        retrieved from the editor.
                    </p>
                    <p><b>Enabling Extensions</b></p>
                    <p>
                        The above features are provided as extensions and have to be included in your application. To use them,
                        add the required extensions to the <code>extensions</code> collection of the editor. For example, to use
                        image and link, use <code>standardExtension</code> or list the individual extensions using
                        <code> extensions: [imageExtension, linkExtension] </code>.
                    </p>
                </div>
            </div>
        );
    }
}
