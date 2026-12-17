export const RichTextEditorUISampleOrder: Object = [
    {
        'path': 'rich-text-editor-ui/basic-editing',
        'component': 'BasicEditing',
        'name': 'Basic Editing',
        'description': 'This demo showcases basic editing in the React Rich Text Editor UI with formatting and content editing tools.',
        'order': '01',
        'category': 'Editor',
        'sourceFiles': [
            { 'displayName': 'basic-editing.tsx', 'path': 'src/rich-text-editor-ui/basic-editing.tsx' },
            { 'displayName': 'basic-editing.jsx', 'path': 'src/rich-text-editor-ui/basic-editing.jsx' },
            { 'displayName': 'basic-editing-content.ts', 'path': 'src/rich-text-editor-ui/basic-editing-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/full-featured-editing',
        'component': 'FullFeaturedEditing',
        'name': 'Full-Featured Editing',
        'description': 'This demo showcases advanced editing with formatting, media, tables, and Find and Replace in the React Rich Text Editor UI, using the standard extension set.',
        'order': '01',
        'category': 'Editor',
        'type':  'update',
        'sourceFiles': [
            { 'displayName': 'full-featured-editing.tsx', 'path': 'src/rich-text-editor-ui/full-featured-editing.tsx' },
            { 'displayName': 'full-featured-editing.jsx', 'path': 'src/rich-text-editor-ui/full-featured-editing.jsx' },
            { 'displayName': 'full-featured-editing-content.ts', 'path': 'src/rich-text-editor-ui/full-featured-editing-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/inline-editing',
        'component': 'InlineEditing',
        'name': 'Inline Editing',
        'description': 'This demo showcases inline editing in the React Rich Text Editor UI with quick access to formatting and editing tools.',
        'order': '01',
        'category': 'Editor',
        'type':  'update',
        'sourceFiles': [
            { 'displayName': 'inline-editing.tsx', 'path': 'src/rich-text-editor-ui/inline-editing.tsx' },
            { 'displayName': 'inline-editing.jsx', 'path': 'src/rich-text-editor-ui/inline-editing.jsx' },
            { 'displayName': 'inline-editing-content.ts', 'path': 'src/rich-text-editor-ui/inline-editing-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/markdown-editor',
        'component': 'MarkdownEditor',
        'name': 'Markdown Editor',
        'description': 'This demo showcases Markdown editing in the React Rich Text Editor UI with real-time source preview and Markdown import and export support.',
        'order': '01',
        'category': 'Editor',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'markdown-editor.tsx', 'path': 'src/rich-text-editor-ui/markdown-editor.tsx' },
            { 'displayName': 'markdown-editor.css', 'path': 'src/rich-text-editor-ui/markdown-editor.css' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/ai-assistant',
        'component': 'AIAssistant',
        'name': 'AI Assistant',
        'description': 'This demo shows how to add an AI Assistant to the React Rich Text Editor UI with AI chat, AI commands, document and selection context, and Insert or Replace of responses, using your own AI backend.',
        'order': '02',
        'category': 'AI & Productivity',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'ai-assistant.tsx', 'path': 'src/rich-text-editor-ui/ai-assistant.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/find-replace',
        'component': 'FindReplace',
        'name': 'Find and Replace',
        'description': 'This demo shows how to find and replace text using Match Case, Match Whole Word, and Find in Selection.',
        'order': '03',
        'category': 'Editing & Productivity',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'find-replace.tsx', 'path': 'src/rich-text-editor-ui/find-replace.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/slash-commands',
        'component': 'SlashCommandSample',
        'name': 'Slash Commands',
        'description': 'This demo showcases slash commands in the React Rich Text Editor UI for quick formatting, content insertion, and actions.',
        'order': '03',
        'category': 'Editing & Productivity',
        'type':  'update'
    },
    {
        'path': 'rich-text-editor-ui/paste-cleanup',
        'component': 'PasteCleanup',
        'name': 'Paste Cleanup',
        'description': 'This demo explains how to clean up HTML when pasting content from Microsoft Word, Visual Studio Code, or a web page in the React Rich Text Editor UI component.',
        'order': '03',
        'category': 'Editing & Productivity',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'paste-cleanup.tsx', 'path': 'src/rich-text-editor-ui/paste-cleanup.tsx' },
            { 'displayName': 'paste-cleanup-content.ts', 'path': 'src/rich-text-editor-ui/paste-cleanup-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/format-painter',
        'component': 'FormatPainter',
        'name': 'Format Painter',
        'description': 'This demo shows how to copy the formatting of a selection with the Format Painter in the React Rich Text Editor UI. Include and exclude settings limit what is copied.',
        'order': '03',
        'category': 'Editing & Productivity',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'format-painter.tsx', 'path': 'src/rich-text-editor-ui/format-painter.tsx' },
            { 'displayName': 'format-painter-content.ts', 'path': 'src/rich-text-editor-ui/format-painter-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/comments',
        'component': 'Comments',
        'name': 'Comments & Review',
        'description': 'This demo explains how to add collaborative comments to selected content in the React Rich Text Editor UI component.',
        'order': '04',
        'category': 'Collaboration & Review',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'comments.tsx', 'path': 'src/rich-text-editor-ui/comments.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/mention',
        'component': 'Mention',
        'name': 'Mention',
        'description': 'This demo shows how to mention users in the React Rich Text Editor UI by typing @ and selecting a user from the suggestion list with avatars.',
        'order': '04',
        'category': 'Collaboration & Review',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'mention.tsx', 'path': 'src/rich-text-editor-ui/mention.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/track-changes',
        'component': 'TrackChanges',
        'name': 'Track Changes',
        'description': 'This demo shows how to review tracked changes in the React Rich Text Editor, including insertions, deletions, formatting, and other edits by multiple authors.',
        'order': '04',
        'category': 'Collaboration & Review',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'track-changes.tsx', 'path': 'src/rich-text-editor-ui/track-changes.tsx' },
            { 'displayName': 'track-changes-content.ts', 'path': 'src/rich-text-editor-ui/track-changes-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/version-history',
        'component': 'VersionHistory',
        'name': 'Version History',
        'description': 'This demo shows how to save and restore document versions in the Modern Rich Text Editor. Open the History panel and select a user to save each version.',
        'order': '04',
        'category': 'Collaboration & Review',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'version-history.tsx', 'path': 'src/rich-text-editor-ui/version-history.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/word-import-export',
        'component': 'WordImportExport',
        'name': 'Word Import & Export',
        'description': 'This demo shows how to import Word documents into the React Rich Text Editor UI component and export its content as a Word document.',
        'order': '05',
        'category': 'Import & Export',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'word-import-export.tsx', 'path': 'src/rich-text-editor-ui/word-import-export.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/html-import-export',
        'component': 'HtmlImportExport',
        'name': 'HTML Import & Export',
        'description': 'This demo shows how to import HTML files into the React Rich Text Editor UI component and export its content as an HTML file.',
        'order': '05',
        'category': 'Import & Export',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'html-import-export.tsx', 'path': 'src/rich-text-editor-ui/html-import-export.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/markdown-import-export',
        'component': 'MarkdownImportExport',
        'name': 'Markdown Import & Export',
        'description': 'This demo shows how to import Markdown files into the React Rich Text Editor UI component and export its content as a Markdown file.',
        'order': '05',
        'category': 'Import & Export',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'markdown-import-export.tsx', 'path': 'src/rich-text-editor-ui/markdown-import-export.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/pdf-export',
        'component': 'PdfExport',
        'name': 'PDF Export',
        'description': 'This demo shows how to export the content of the React Rich Text Editor UI component as a PDF document using the PDF export toolbar item.',
        'order': '05',
        'category': 'Import & Export',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'pdf-export.tsx', 'path': 'src/rich-text-editor-ui/pdf-export.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/insert-media',
        'component': 'InsertMedia',
        'name': 'Insert Media',
        'description': 'This demo shows how to insert video and audio into the React Rich Text Editor UI and customize them using the quick toolbar.',
        'order': '06',
        'category': 'Content Insertion',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'insert-media.tsx', 'path': 'src/rich-text-editor-ui/insert-media.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/insert-special-characters',
        'component': 'InsertSpecialCharacters',
        'name': 'Insert Special Characters',
        'description': 'This demo shows how to add a custom command to the React Rich Text Editor UI toolbar that opens a character picker and inserts the character using the insertContent command.',
        'order': '06',
        'category': 'Content Insertion',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'insert-special-characters.tsx', 'path': 'src/rich-text-editor-ui/insert-special-characters.tsx' },
            { 'displayName': 'insert-special-characters.jsx', 'path': 'src/rich-text-editor-ui/insert-special-characters.jsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/toolbar',
        'component': 'ToolbarConfiguration',
        'name': 'Toolbar',
        'description': 'This demo demonstrates customizing the React Rich Text Editor UI toolbar with types, positions, and floating behavior.',
        'order': '07',
        'category': 'UI Customization & Layout',
        'sourceFiles': [
            { 'displayName': 'toolbar.tsx', 'path': 'src/rich-text-editor-ui/toolbar.tsx' },
            { 'displayName': 'toolbar.jsx', 'path': 'src/rich-text-editor-ui/toolbar.jsx' },
            { 'displayName': 'toolbar-content.ts', 'path': 'src/rich-text-editor-ui/toolbar-content.ts' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/resizable-editor',
        'component': 'ResizableEditor',
        'name': 'Resizable Editor',
        'description': 'This demo shows how to enable resizing in the React Rich Text Editor UI, letting users resize the editor by dragging the handle at its bottom corner.',
        'order': '07',
        'category': 'UI Customization & Layout',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'resizable-editor.tsx', 'path': 'src/rich-text-editor-ui/resizable-editor.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/properties',
        'component': 'Properties',
        'name': 'Properties',
        'description': 'This demo demonstrates key React Rich Text Editor UI properties including value format, enabled state, read-only mode, and RTL.',
        'order': '08',
        'category': 'API Reference',
        'type':  'update'
    },
    {
        'path': 'rich-text-editor-ui/methods',
        'component': 'Methods',
        'name': 'Methods',
        'description': 'This demo demonstrates React Rich Text Editor UI methods for retrieving content, accessing data, and controlling editor focus.',
        'order': '08',
        'category': 'API Reference',
        'type':  'update'
    },
    {
        'path': 'rich-text-editor-ui/events',
        'component': 'Events',
        'name': 'Events',
        'description': 'This demo demonstrates React Rich Text Editor UI events and displays event details as users interact with the editor.',
        'order': '08',
        'category': 'API Reference',
        'type':  'update'
    },
    {
        'path': 'rich-text-editor-ui/email-composer',
        'component': 'EmailCompose',
        'name': 'Email Composer',
        'description': 'This demo demonstrates using the React Rich Text Editor UI in an email composer to create and format rich text messages.',
        'order': '09',
        'category': 'Use Cases'
    },
    {
        'path': 'rich-text-editor-ui/form-validation',
        'component': 'FormValidation',
        'name': 'Form Validation',
        'description': 'This demo shows how the React Rich Text Editor UI integrates with HTML forms using the `enableFormSupport` property and the Syncfusion FormValidator.',
        'order': '09',
        'category': 'Use Cases',
        'type': 'new'
    },
    {
        'path': 'rich-text-editor-ui/forum-discussion',
        'component': 'ForumDiscussion',
        'name': 'Forum Post Editor',
        'description': 'This demo demonstrates using the React Rich Text Editor UI in a forum post editor to compose and format discussions.',
        'order': '09',
        'category': 'Use Cases'
    },
    {
        'path': 'rich-text-editor-ui/html-preview',
        'component': 'HtmlPreview',
        'name': 'HTML Preview',
        'description': 'This demo combines the React Rich Text Editor UI with CodeMirror to display live HTML source in a read-only preview.',
        'order': '09',
        'category': 'Use Cases'
    },
    {
        'path': 'rich-text-editor-ui/custom-extension',
        'component': 'CustomExtension',
        'name': 'Custom Extensions',
        'description': 'This demo renders an interactive Syncfusion Chart in the editor content and inserts additional charts using a custom toolbar button.',
        'order': '09',
        'category': 'Use Cases',
        'type': 'new',
        'sourceFiles': [
            { 'displayName': 'custom-extension.tsx', 'path': 'src/rich-text-editor-ui/custom-extension.tsx' }
        ]
    },
    {
        'path': 'rich-text-editor-ui/editing-in-dialog',
        'component': 'EditingInDialog',
        'name': 'Editor in Dialog',
        'description': 'This demo demonstrates using the React Rich Text Editor UI inside a dialog to compose, edit, and submit rich text content.',
        'order': '10',
        'category': 'Integration'
    },
    {
        'path': 'rich-text-editor-ui/chat-ui',
        'component': 'ChatUI',
        'name': 'Chat UI',
        'description': 'This demo demonstrates integrating the React Rich Text Editor UI with Chat UI as a custom editor for rich text messages.',
        'order': '10',
        'category': 'Integration'
    },
    {
        'path': 'rich-text-editor-ui/tab',
        'component': 'Tab',
        'name': 'Tab',
        'description': 'This demo demonstrates integrating the React Rich Text Editor UI into tabs for creating and editing rich text within sections.',
        'order': '10',
        'category': 'Integration'
    }
];
