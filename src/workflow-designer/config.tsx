export const WorkflowDesignerSampleOrder: Object = [
    {
        'path': 'workflow-designer/form-input-trigger', 'component': 'FormInputTrigger', 'name': 'Form Input Trigger', 'order': '01',
        'description': 'Collect structured input with a Form Input trigger. Nine field types capture the data and route each registration to the right confirmation.',
        'category': 'Triggers'
    },
    {
        'path': 'workflow-designer/scheduled-trigger', 'component': 'ScheduledTrigger', 'name': 'Scheduled Trigger', 'order': '01',
        'description': 'Automate recurring work with a Scheduled trigger. A reminder repeats every minute, pauses on a Delay step and then posts a follow-up.',
        'category': 'Triggers'
    },
    {
        'path': 'workflow-designer/webhook-trigger', 'component': 'WebhookTrigger', 'name': 'Webhook Trigger', 'order': '01',
        'description': 'Start a workflow from an incoming webhook. Send an order payload and a Switch step routes it to the Europe, Americas or operations team.',
        'category': 'Triggers'
    },
    {
        'path': 'workflow-designer/manual-trigger', 'component': 'ManualTrigger', 'name': 'Manual Trigger', 'order': '01',
        'description': 'Run a workflow on demand with a Manual trigger. One click fetches a random quote, formats it as a table and composes the final message.',
        'category': 'Triggers'
    },
    {
        'path': 'workflow-designer/step-types', 'component': 'StepTypes', 'name': 'Step Types', 'order': '02',
        'description': 'Explore all 18 step types in one realistic restock review that combines triggers, requests, data shaping, approvals, AI and notifications.',
        'category': 'Default Functionalities'
    },
    {
        'path': 'workflow-designer/toolbar-and-panels', 'component': 'ToolbarAndPanels', 'name': 'Toolbar and Panels', 'order': '02',
        'description': 'Tailor the designer to your audience. Show or hide toolbar commands and panels, and drive the canvas from your own action buttons.',
        'category': 'Default Functionalities'
    },
    {
        'path': 'workflow-designer/workflow-validation', 'component': 'WorkflowValidation', 'name': 'Workflow Validation', 'order': '02',
        'description': 'Catch problems before a workflow runs. Validation lists every error with the step it belongs to and refreshes as you correct them.',
        'category': 'Default Functionalities'
    },
    {
        'path': 'workflow-designer/read-only-mode', 'component': 'ReadOnlyMode', 'name': 'Read-only Mode', 'order': '02',
        'description': 'Share workflows safely in a locked, read-only view. People can inspect and run a workflow without being able to change it.',
        'category': 'Default Functionalities'
    },
    {
        'path': 'workflow-designer/data-mapping-with-expressions', 'component': 'DataMappingWithExpressions', 'name': 'Data Mapping with Expressions', 'order': '03',
        'description': 'Pass data between steps with expressions. Filter, sort and loop over an API response, then price an order with calculated variables.',
        'category': 'Actions and Flow Steps'
    },
    {
        'path': 'workflow-designer/api-request-and-branching', 'component': 'ApiRequestAndBranching', 'name': 'API Request and Branching', 'order': '03',
        'description': 'Combine an API Request with Condition and Switch steps. Customer feedback is stored, checked for dissatisfaction and routed to the right team.',
        'category': 'Actions and Flow Steps'
    },
    {
        'path': 'workflow-designer/step-template', 'component': 'StepTemplate', 'name': 'Step Template', 'order': '04',
        'description': 'Replace the built-in step cards with your own design. Switch between two template styles at run time without reloading the workflow.',
        'category': 'Appearance'
    },
    {
        'path': 'workflow-designer/step-and-connection-defaults', 'component': 'StepAndConnectionDefaults', 'name': 'Step and Connection Defaults', 'order': '04',
        'description': 'Apply a consistent look to every step and connection from one place. Change the connection type or colour coding and the canvas follows.',
        'category': 'Appearance'
    },
    {
        'path': 'workflow-designer/api-and-ai-request-handling', 'component': 'ApiAndAiRequestHandling', 'name': 'API and AI Request Handling', 'order': '05',
        'description': 'Control every outgoing request. Add headers, block untrusted hosts, update a request body and route AI calls through your own service.',
        'category': 'Events'
    },
    {
        'path': 'workflow-designer/execution-events', 'component': 'ExecutionEvents', 'name': 'Execution Events', 'order': '05',
        'description': 'Follow a run as it happens. Every event the designer raises is listed under the step that raised it, with the newest highlighted.',
        'category': 'Events'
    },
    {
        'path': 'workflow-designer/custom-event-handling', 'component': 'CustomEventHandling', 'name': 'Custom Event Handling', 'order': '05',
        'description': 'Connect workflows to your own services. Custom steps hand work to the application, which returns results that later steps can use.',
        'category': 'Events'
    },
    {
        'path': 'workflow-designer/save-and-load', 'component': 'SaveAndLoad', 'name': 'Save and Load', 'order': '06',
        'description': 'Persist workflows as JSON. Save a snapshot, revert changes, download the file, or load a workflow from pasted JSON or a file.',
        'category': 'Serialization'
    },
    {
        'path': 'workflow-designer/keyboard-accessibility', 'component': 'KeyboardAccessibility', 'name': 'Keyboard Accessibility', 'order': '07',
        'description': 'Build and run workflows entirely from the keyboard. A live reference lists every shortcut and highlights the one you press.',
        'category': 'Accessibility and Localization'
    },
    {
        'path': 'workflow-designer/localization', 'component': 'Localization', 'name': 'Localization', 'order': '07',
        'description': 'Customize the designer’s interface text in a single default language (French). Every caption, tooltip and message is read from the locale strings.',
        'category': 'Accessibility and Localization'
    }
];