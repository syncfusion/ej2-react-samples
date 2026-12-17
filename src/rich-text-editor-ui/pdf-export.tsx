import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, importExportExtension, sourceCodeExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

const PDF_EXPORT_CONTENT: string =
    '<h3 style="text-align: center;">Quarterly Business Performance Report</h3>' +
    '<p style="text-align: center;"><strong>Q3 2026 | Business Operations</strong></p>' +
    '<h4>Executive Summary</h4>' +
    '<p>This report provides an overview of business performance during the third quarter of 2026. It highlights key achievements, operational improvements, and strategic priorities for the upcoming quarter.</p>' +
    '<h4>Key Performance Indicators</h4>' +
    '<table style="width: 100%; border-collapse: collapse;" border="1">' +
    '<tbody>' +
    '<tr><th>Metric</th><th>Q2 2026</th><th>Q3 2026</th></tr>' +
    '<tr><td>Revenue</td><td>$120,000</td><td>$145,000</td></tr>' +
    '<tr><td>New Customers</td><td>320</td><td>410</td></tr>' +
    '<tr><td>Customer Retention</td><td>88%</td><td>92%</td></tr>' +
    '<tr><td>Project Completion</td><td>85%</td><td>94%</td></tr>' +
    '</tbody>' +
    '</table>' +
    '<h4>Major Achievements</h4>' +
    '<ul>' +
    '<li>Increased quarterly revenue through improved customer engagement.</li>' +
    '<li>Launched new product enhancements and performance improvements.</li>' +
    '<li>Improved customer retention through proactive support initiatives.</li>' +
    '<li>Completed major development milestones ahead of schedule.</li>' +
    '</ul>' +
    '<h4>Challenges and Opportunities</h4>' +
    '<p>While overall performance improved, the organization identified opportunities to optimize resource allocation, strengthen customer onboarding, and enhance operational efficiency.</p>' +
    '<h4>Next Quarter Priorities</h4>' +
    '<ol>' +
    '<li>Expand customer acquisition initiatives.</li>' +
    '<li>Improve product usability and accessibility.</li>' +
    '<li>Strengthen internal workflows and reporting processes.</li>' +
    '<li>Monitor key performance indicators to support strategic decisions.</li>' +
    '</ol>' +
    '<h4>Conclusion</h4>' +
    '<p>The third quarter demonstrated positive business growth and operational progress. Continued investment in innovation and customer experience will support sustainable performance in the upcoming quarter.</p>' +
    '<p><strong>Prepared by:</strong> Business Operations Team<br>' +
    '<strong>Reporting Period:</strong> July - September 2026</p>';

const hostUrl: string = 'https://services.syncfusion.com/js/production/';

export class PdfExport extends SampleBase<{}, {}> {
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <RichTextEditorUIComponent
                        valueFormat='html'
                        value={PDF_EXPORT_CONTENT}
                        extensions={[basicExtension, importExportExtension, sourceCodeExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension,checklistExtension]}
                        toolbarSettings={{ items: ['Undo', 'Redo', 'ExportPDF', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor', '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table', '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'SourceCode'] }}
                        importExportSettings={{ exportPDF: { serviceUrl: hostUrl + 'api/RichTextEditor/ExportToPdf', fileName: 'rich-text-editor-ui.pdf' } }}
                    />
                </div>
                <div id="action-description">
                    <p>This sample demonstrates exporting Rich Text Editor UI content as a PDF document.</p>
                </div>
                <div id="description">
            <p>Use the <code>Export PDF</code> toolbar item to convert the current editor content to a PDF document and download it.</p>
            <p>The PDF conversion service and downloaded file name are configured with the <code>importExportSettings.exportPDF.serviceUrl</code> and <code>importExportSettings.exportPDF.fileName</code> properties.</p>
            <p>This sample uses the <code>basicExtension</code> for essential editing features and the <code>importExportExtension</code> for pdf export functionality, along with additional extensions for formatting and content editing.</p>
                </div>
            </div>
        );
    }
}
