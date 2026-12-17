import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, importExportExtension, sourceCodeExtension,
    alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension,
    subscriptExtension, superscriptExtension, tableExtension, checklistExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

const WORD_IMPORT_EXPORT_CONTENT: string =
    '<h3 style="text-align: center;">Software Development Project Proposal</h3>' +
    '<p><strong>Project:</strong> Customer Management Portal<br>' +
    '<strong>Prepared By:</strong> Development Team<br>' +
    '<strong>Department:</strong> Software Engineering</p>' +
    '<h4>1. Project Overview</h4>' +
    '<p>This proposal outlines the development of a centralized Customer Management Portal designed to simplify customer information management, improve team collaboration, and streamline daily business operations.</p>' +
    '<h4>2. Project Objectives</h4>' +
    '<ul>' +
    '<li>Develop a user-friendly interface for managing customer records.</li>' +
    '<li>Implement secure authentication and role-based access control.</li>' +
    '<li>Provide reporting and analytics capabilities.</li>' +
    '<li>Ensure responsive design across desktop and mobile devices.</li>' +
    '</ul>' +
    '<h4>3. Project Timeline</h4>' +
    '<table style="width: 100%; border-collapse: collapse;" border="1">' +
    '<tbody>' +
    '<tr><th>Phase</th><th>Activity</th><th>Duration</th></tr>' +
    '<tr><td>Phase 1</td><td>Requirement Analysis</td><td>2 Weeks</td></tr>' +
    '<tr><td>Phase 2</td><td>UI/UX Design</td><td>3 Weeks</td></tr>' +
    '<tr><td>Phase 3</td><td>Development</td><td>6 Weeks</td></tr>' +
    '<tr><td>Phase 4</td><td>Testing and Deployment</td><td>3 Weeks</td></tr>' +
    '</tbody>' +
    '</table>' +
    '<h4>4. Expected Deliverables</h4>' +
    '<ol>' +
    '<li>Fully functional customer management application.</li>' +
    '<li>Technical documentation and user guides.</li>' +
    '<li>Test reports and deployment instructions.</li>' +
    '</ol>' +
    '<h4>5. Conclusion</h4>' +
    '<p>The proposed solution will improve operational efficiency, enhance data accessibility, and provide a scalable foundation for future business requirements.</p>' +
    '<p><strong>Prepared by:</strong><br>Software Development Team<br>Technology Solutions</p>';

const hostUrl: string = 'https://services.syncfusion.com/js/production/';

export class WordImportExport extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        valueFormat="html"
                        value={WORD_IMPORT_EXPORT_CONTENT}
                        extensions={[
                            basicExtension, importExportExtension, sourceCodeExtension,
                            alignmentExtension, backgroundColorExtension, fontColorExtension,
                            imageExtension, subscriptExtension, superscriptExtension,
                            tableExtension, checklistExtension
                        ]}
                        toolbarSettings={{
                            items: [
                                'Undo', 'Redo', 'ImportWord', 'ExportWord', '|',
                                'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'Formats', 'Alignment', '|',
                                'Link', 'Image', 'Table', '|',
                                'NumberedList', 'BulletList', 'Checklist', '|',
                                'SourceCode'
                            ]
                        }}
                        importExportSettings={{
                            importWord: {
                                serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord'
                            },
                            exportWord: {
                                serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx',
                                fileName: 'rich-text-editor-ui.docx'
                            }
                        }}
                    />
                </div>

                <div id="action-description">
                    <p>This sample demonstrates importing Word documents into the Rich Text Editor UI component and exporting the editor content as a Word document.</p>
                </div>

                <div id="description">
                    <p>Use the <code>Import Word</code> toolbar item to upload a Word document and insert its converted content into the editor. Use <code>Export Word</code> to download the current editor content as a Word document.</p>
                    <p>The Word import and export services are configured through the <code>importExportSettings.importWord.serviceUrl</code> and <code>importExportSettings.exportWord.serviceUrl</code> properties.</p>
                    <p>This sample uses the <code>basicExtension</code> for essential editing features and the <code>importExportExtension</code> for Word import and export functionality, along with additional extensions for formatting and content editing.</p>
                </div>
            </div>
        );
    }
}