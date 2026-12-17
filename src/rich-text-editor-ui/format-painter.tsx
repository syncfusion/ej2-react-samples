import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
    imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension, fontColorExtension,
    backgroundColorExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { FORMAT_PAINTER_CONTENT } from './format-painter-content';
import { SampleBase } from '../common/sample-base';
import './format-painter.css';

interface IFilterSettings {
    include: Object;
    exclude: Object;
}

interface IFormatPainterState {
    editorKey: number;
    content: any;
    formatPainterSettings: IFilterSettings;
    includeMarks: string;
    includeBlocks: string;
    includeAttributes: string;
    excludeMarks: string;
    excludeBlocks: string;
    excludeAttributes: string;
}

type TextKey = 'includeMarks' | 'includeBlocks' | 'includeAttributes' | 'excludeMarks' | 'excludeBlocks' | 'excludeAttributes';

const parseList = (value: string): string[] =>
    value.split(',').map((item: string) => item.trim()).filter((item: string) => item !== '');

const parseAttributes = (value: string): Record<string, string[]> => {
    const attributes: Record<string, string[]> = {};
    parseList(value).forEach((entry: string) => {
        const separator: number = entry.indexOf(':');
        if (separator > 0) {
            const name: string = entry.substring(0, separator).trim();
            attributes[name] = (attributes[name] || []).concat(entry.substring(separator + 1).trim());
        }
    });
    return attributes;
};

const buildFilter = (marks: string, blocks: string, attributes: string): Object => {
    const filter: Record<string, Object> = {};
    const markList: string[] = parseList(marks);
    const blockList: string[] = parseList(blocks);
    const attributeMap: Record<string, string[]> = parseAttributes(attributes);
    if (markList.length > 0) {
        filter.marks = markList;
    }
    if (blockList.length > 0) {
        filter.blocks = blockList;
    }
    if (Object.keys(attributeMap).length > 0) {
        filter.attributes = attributeMap;
    }
    return filter;
};

export class FormatPainter extends SampleBase<{}, IFormatPainterState> {
    private editorRef: React.RefObject<RichTextEditorUIComponent> = React.createRef<RichTextEditorUIComponent>();

    constructor(props: {}) {
        super(props);
        this.state = {
            editorKey: 0,
            content: FORMAT_PAINTER_CONTENT,
            formatPainterSettings: { include: {}, exclude: {} },
            includeMarks: '',
            includeBlocks: '',
            includeAttributes: '',
            excludeMarks: '',
            excludeBlocks: '',
            excludeAttributes: ''
        };
    }

    private bind = (key: TextKey) => (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ [key]: e.target.value } as Pick<IFormatPainterState, TextKey>);
    };

    private applySettings = (): void => {
        // The Format Painter settings are read when the extension is bound, so the editor is re-created with the current content.
        const content: any = this.editorRef.current.getDocument();
        const state: IFormatPainterState = this.state;
        this.setState({
            editorKey: state.editorKey + 1,
            content: content,
            formatPainterSettings: {
                include: buildFilter(state.includeMarks, state.includeBlocks, state.includeAttributes),
                exclude: buildFilter(state.excludeMarks, state.excludeBlocks, state.excludeAttributes)
            }
        });
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className="col-lg-9 control-section">
                        <RichTextEditorUIComponent
                            key={this.state.editorKey}
                            id="defaultRTE"
                            ref={this.editorRef}
                            value={this.state.content}
                            formatPainterSettings={this.state.formatPainterSettings}
                            toolbarSettings={{
                                items: [
                                    'FormatPainter', '|', 'Undo', 'Redo', '|',
                                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                    'Formats', 'Alignment', '|', 'Quote', 'BulletList', 'NumberedList', 'Checklist', '|',
                                    'Indent', 'Outdent', '|', 'Link', 'Image', 'Table', '|', 'InlineCode', 'SourceCode', '|',
                                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor'
                                ]
                            }}
                            extensions={[
                                basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
                                imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension,
                                fontColorExtension, backgroundColorExtension
                            ]}
                        />
                    </div>
                    <div className="col-lg-3 property-section">
                        <div className="property-title">Properties</div>
                        <div className="property-row"><label htmlFor="includeMarks">Include Marks</label><input id="includeMarks" type="text" className="e-input" placeholder="bold, italic, textStyle" value={this.state.includeMarks} onChange={this.bind('includeMarks')} /></div>
                        <div className="property-row"><label htmlFor="includeBlocks">Include Blocks</label><input id="includeBlocks" type="text" className="e-input" placeholder="heading, blockquote" value={this.state.includeBlocks} onChange={this.bind('includeBlocks')} /></div>
                        <div className="property-row"><label htmlFor="includeAttributes">Include Attributes</label><input id="includeAttributes" type="text" className="e-input" placeholder="textStyle:color, textStyle:fontSize" value={this.state.includeAttributes} onChange={this.bind('includeAttributes')} /></div>
                        <div className="property-row"><label htmlFor="excludeMarks">Exclude Marks</label><input id="excludeMarks" type="text" className="e-input" placeholder="underline, strikethrough" value={this.state.excludeMarks} onChange={this.bind('excludeMarks')} /></div>
                        <div className="property-row"><label htmlFor="excludeBlocks">Exclude Blocks</label><input id="excludeBlocks" type="text" className="e-input" placeholder="blockquote" value={this.state.excludeBlocks} onChange={this.bind('excludeBlocks')} /></div>
                        <div className="property-row"><label htmlFor="excludeAttributes">Exclude Attributes</label><input id="excludeAttributes" type="text" className="e-input" placeholder="textStyle:fontSize" value={this.state.excludeAttributes} onChange={this.bind('excludeAttributes')} /></div>
                        <button id="applySettings" className="e-btn e-primary property-apply" type="button" onClick={this.applySettings}>Apply</button>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Format Painter feature of the Modern Rich Text Editor. Copy the formatting of a selection and apply it to other text in the editor, with the copy filtered by the include and exclude settings.</p>
                </div>
                <div id="description">
                    <p>Select the text with the formatting you want to copy, then click the <code>FormatPainter</code> toolbar item. Click and drag over the text where you want to apply the copied format, and release the mouse button.</p>
                    <p>The following settings are available in the <code>formatPainterSettings</code> property:</p>
                    <ul>
                        <li><code>include</code> - Limits what the Format Painter copies and applies. Fill <code>Include Marks</code> and <code>Include Blocks</code> with comma separated names, for example <code>bold, italic</code> and <code>heading</code>.</li>
                        <li><code>exclude</code> - Removes marks, blocks and attributes from copying and applying. Fill <code>Exclude Marks</code> and <code>Exclude Blocks</code> with comma separated names.</li>
                        <li><code>attributes</code> - Fill the <code>Include Attributes</code> or <code>Exclude Attributes</code> text box with <code>mark:attribute</code> pairs, for example <code>textStyle:color</code>.</li>
                    </ul>
                    <p>The settings are read when the editor is created, so click <code>Apply</code> to re-create the editor with the new settings. The current content is kept.</p>
                    <p>This sample uses the <code>basicExtension</code> for essential editing features and the <code>formatPainterExtension</code> to enable the Format Painter. It also loads the <code>alignmentExtension</code>, <code>indentOutdentExtension</code>, <code>checklistExtension</code>, <code>imageExtension</code>, <code>tableExtension</code>, <code>sourceCodeExtension</code>, <code>fontFamilyExtension</code>, <code>fontSizeExtension</code>, <code>fontColorExtension</code> and <code>backgroundColorExtension</code> for the additional toolbar items.</p>
                </div>
            </div>
        );
    }
}
