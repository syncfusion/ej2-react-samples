import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, importExportExtension, sourceCodeExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

const HTML_IMPORT_EXPORT_CONTENT: string =
    '<h3>Modern Web Development Best Practices</h3>' +
    '<p>Building modern web applications requires a combination of clean code, responsive design, and performance optimization. Following established development practices helps teams deliver reliable and maintainable applications.</p>' +
    '<h4>Core Development Principles</h4>' +
    '<p>Developers should focus on writing <strong>semantic HTML</strong>, maintaining consistent styling, and ensuring that applications are accessible across different devices and browsers.</p>' +
    '<ul>' +
    '<li><strong>Semantic Structure:</strong> Use appropriate HTML elements to improve readability and accessibility.</li>' +
    '<li><strong>Responsive Design:</strong> Create layouts that adapt to different screen sizes.</li>' +
    '<li><strong>Performance:</strong> Optimize images, scripts, and stylesheets to reduce loading times.</li>' +
    '<li><strong>Accessibility:</strong> Follow accessibility guidelines to support all users.</li>' +
    '</ul>' +
    '<h4>Recommended Workflow</h4>' +
    '<ol>' +
    '<li>Plan the application structure and requirements.</li>' +
    '<li>Develop reusable components using modern web technologies.</li>' +
    '<li>Test functionality across browsers and devices.</li>' +
    '<li>Review performance and accessibility before deployment.</li>' +
    '</ol>' +
    '<h4>Additional Resources</h4>' +
    '<p>For detailed information about web standards and development techniques, visit the <a href="https://developer.mozilla.org/">MDN Web Docs</a>.</p>' +
    '<p><em>Following these practices helps create scalable, accessible, and user-friendly web applications.</em></p>';

export class HtmlImportExport extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        valueFormat="html"
                        value={HTML_IMPORT_EXPORT_CONTENT}
                        importExportSettings={{ exportHTML: { fileName: 'rich-text-editor-ui.html' } }}
                        toolbarSettings={{
                            items: ['Undo', 'Redo', 'ImportHTML', 'ExportHTML', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'SourceCode']
                        }}
                        extensions={[basicExtension, importExportExtension, sourceCodeExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, checklistExtension]}
                    />
                </div>

                <div id="action-description">
                    <p>This sample demonstrates importing HTML files into the Rich Text Editor UI component and exporting the editor content as an HTML file.</p>
                </div>
                <div id="description">
                    <p>Use the <code>Import HTML</code> toolbar item to select an HTML file and insert its markup into the editor. Use <code>Export HTML</code> to download the current editor content as an HTML file.</p>
                    <p>The downloaded file name is configured with the <code>importExportSettings.exportHTML.fileName</code> property.</p>
                    <p>This sample uses the <code>basicExtension</code> for essential editing features and the <code>importExportExtension</code> for html import and export functionality, along with additional extensions for formatting and content editing.</p>
                </div>
            </div>
        );
    }
}
