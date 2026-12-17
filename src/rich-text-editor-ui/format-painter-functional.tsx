import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
    imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension, fontColorExtension,
    backgroundColorExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { FORMAT_PAINTER_CONTENT } from './format-painter-content';
import { updateSampleSection } from '../common/sample-base';
import './format-painter.css';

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

function FormatPainter() {
    const editorRef = React.useRef<RichTextEditorUIComponent>(null);
    const [editorKey, setEditorKey] = React.useState<number>(0);
    const [content, setContent] = React.useState<any>(FORMAT_PAINTER_CONTENT);
    const [formatPainterSettings, setFormatPainterSettings] = React.useState<{ include: Object; exclude: Object }>({ include: {}, exclude: {} });
    const [includeMarks, setIncludeMarks] = React.useState<string>('');
    const [includeBlocks, setIncludeBlocks] = React.useState<string>('');
    const [includeAttributes, setIncludeAttributes] = React.useState<string>('');
    const [excludeMarks, setExcludeMarks] = React.useState<string>('');
    const [excludeBlocks, setExcludeBlocks] = React.useState<string>('');
    const [excludeAttributes, setExcludeAttributes] = React.useState<string>('');

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    const applySettings = (): void => {
        // The Format Painter settings are read when the extension is bound, so the editor is re-created with the current content.
        setContent(editorRef.current.getDocument());
        setFormatPainterSettings({
            include: buildFilter(includeMarks, includeBlocks, includeAttributes),
            exclude: buildFilter(excludeMarks, excludeBlocks, excludeAttributes)
        });
        setEditorKey(editorKey + 1);
    };

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className="col-lg-9 control-section">
                    <RichTextEditorUIComponent
                        key={editorKey}
                        id="defaultRTE"
                        ref={editorRef}
                        value={content}
                        formatPainterSettings={formatPainterSettings}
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
                    <div className="property-row"><label htmlFor="includeMarks">Include Marks</label><input id="includeMarks" type="text" className="e-input" placeholder="bold, italic, textStyle" value={includeMarks} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIncludeMarks(e.target.value)} /></div>
                    <div className="property-row"><label htmlFor="includeBlocks">Include Blocks</label><input id="includeBlocks" type="text" className="e-input" placeholder="heading, blockquote" value={includeBlocks} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIncludeBlocks(e.target.value)} /></div>
                    <div className="property-row"><label htmlFor="includeAttributes">Include Attributes</label><input id="includeAttributes" type="text" className="e-input" placeholder="textStyle:color, textStyle:fontSize" value={includeAttributes} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIncludeAttributes(e.target.value)} /></div>
                    <div className="property-row"><label htmlFor="excludeMarks">Exclude Marks</label><input id="excludeMarks" type="text" className="e-input" placeholder="underline, strikethrough" value={excludeMarks} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExcludeMarks(e.target.value)} /></div>
                    <div className="property-row"><label htmlFor="excludeBlocks">Exclude Blocks</label><input id="excludeBlocks" type="text" className="e-input" placeholder="blockquote" value={excludeBlocks} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExcludeBlocks(e.target.value)} /></div>
                    <div className="property-row"><label htmlFor="excludeAttributes">Exclude Attributes</label><input id="excludeAttributes" type="text" className="e-input" placeholder="textStyle:fontSize" value={excludeAttributes} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExcludeAttributes(e.target.value)} /></div>
                    <button id="applySettings" className="e-btn e-primary property-apply" type="button" onClick={applySettings}>Apply</button>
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

export default FormatPainter;
