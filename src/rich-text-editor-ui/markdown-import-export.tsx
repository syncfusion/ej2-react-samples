import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, importExportExtension, markdownExtension, sourceCodeExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from '../common/sample-base';

const MARKDOWN_IMPORT_EXPORT_CONTENT: string =
    '### Software Development Guidelines\n\n' +
    'This document outlines essential guidelines for building reliable, maintainable, and scalable software applications. Following these practices helps development teams maintain code quality and improve collaboration.\n\n' +
    '#### 1. Coding Standards\n\n' +
    'Writing **clean and consistent code** is essential for long-term maintainability. Developers should follow established coding conventions and use *meaningful names* for variables, functions, and components.\n\n' +
    '- Follow consistent naming conventions throughout the project.\n' +
    '- Write modular and reusable components.\n' +
    '- Keep functions focused on a single responsibility.\n' +
    '- Document complex logic with meaningful comments.\n\n' +
    '#### 2. Development Workflow\n\n' +
    'A structured development workflow helps teams deliver features efficiently while maintaining application stability.\n\n' +
    '1. Analyze the requirements and define the implementation approach.\n' +
    '2. Create a dedicated branch for the feature or bug fix.\n' +
    '3. Implement the changes following project coding standards.\n' +
    '4. Write unit tests and verify the functionality.\n' +
    '5. Submit the changes for code review before merging.\n\n' +
    '#### 3. Code Examples\n\n' +
    'Use `const` and `let` appropriately when declaring variables in JavaScript.\n\n' +
    '```javascript\n' +
    'function greetUser(name) {\n' +
    '    return `Hello, ${name}!`;\n' +
    '}\n\n' +
    'console.log(greetUser("Developer"));\n' +
    '```\n\n' +
    '#### 4. Testing and Quality Assurance\n\n' +
    'Testing is an important part of the development lifecycle. Developers should validate functionality, handle edge cases, and ensure that existing features continue to work as expected.\n\n' +
    '- **Unit Testing:** Verify individual functions and components.\n' +
    '- **Integration Testing:** Ensure different modules work together correctly.\n' +
    '- **Code Review:** Identify potential issues and improve code quality.\n\n' +
    '#### 5. Additional Resources\n\n' +
    'For more information about JavaScript development practices, refer to the [MDN JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript).\n\n' +
    '*Consistent development practices contribute to better software quality, improved collaboration, and easier maintenance.*';

export class MarkdownImportExport extends SampleBase<{}, {}> {
    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        valueFormat="markdown"
                        value={MARKDOWN_IMPORT_EXPORT_CONTENT}
                        importExportSettings={{ exportMarkdown: { fileName: 'rich-text-editor-ui.md' } }}
                        toolbarSettings={{
                            items: [
                                'Undo', 'Redo', 'ImportMarkdown', 'ExportMarkdown', '|', 'Bold', 'Italic', 'Strikethrough', '|', 'Link', 'Image', 'Table', 'CodeBlock', '|', 'Formats', '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'SourceCode'
                            ]
                        }}
                        extensions={[basicExtension, importExportExtension, markdownExtension, sourceCodeExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension]}
                    />
                </div>

                <div id="action-description">
                    <p>This sample demonstrates importing Markdown files into the Rich Text Editor UI component and exporting the editor content as a Markdown file.</p>
                </div>
                <div id="description">
                    <p>Use the <code>Import Markdown</code> toolbar item to select a Markdown file and insert its content into the editor. Use <code>Export Markdown</code> to download the current editor content as a Markdown file.</p>
                    <p>The downloaded file name is configured with the <code>importExportSettings.exportMarkdown.fileName</code> property.</p>
                    <p>This sample uses the <code>basicExtension</code> for essential editing features and the <code>importExportExtension</code> for Markdown import and export functionality, along with additional extensions for formatting and content editing.</p>
                </div>
            </div>
        );
    }
}
