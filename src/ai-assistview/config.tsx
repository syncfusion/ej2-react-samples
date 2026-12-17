export const AIAssistViewSampleOrder: Object = [
{ 'path': 'ai-assistview/ai-overview',
    'component': 'Overview',
    'name': 'Overview',
    'description':'Combines streaming, generative UI, attachments, speech, agent modes, citations, history, plans, diagrams and skills and MCP connectors in one overview UI.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'update',
    'api':'{"AIAssistViewComponent":["enableStreaming", "promptSuggestions", "footerToolbarSettings", "responseToolbarSettings", "attachmentSettings", "speechToTextSettings", "bannerTemplate", "uiTemplates", "promptRequest", "agentModeSettings", "showCitations", "contextWindowSettings", "conversationHistory", "showCheckpoints", "voiceSettings", "connectors", "skills", "allowCustomConnectors"] }',
    'sourceFiles': [
      { 'displayName': 'ai-overview.tsx', 'path': 'src/ai-assistview/ai-overview.tsx' },
      { 'displayName': 'ai-overview.jsx', 'path': 'src/ai-assistview/ai-overview.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-default',
    'component': 'Default',
    'name': 'Default Functionalities',
    'description':'Displays the default setups for the AiAssistView component, offering a clear view of initial configurations and preset options available.',
    'order': '01',
    'category': 'AI AssistView',
    'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-default.tsx', 'path': 'src/ai-assistview/ai-default.tsx' },
      { 'displayName': 'ai-default.jsx', 'path': 'src/ai-assistview/ai-default.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-streaming',
    'component': 'Streaming',
    'name': 'Streaming Response',
    'description':'Showcases the AI AssistView component in React, highlighting the streaming support how response is updated in chunks.',
    'order': '01',
    'category': 'AI AssistView',
    'api':'{"AIAssitView": ["promptRequest", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-streaming.tsx', 'path': 'src/ai-assistview/ai-streaming.tsx' },
      { 'displayName': 'ai-streaming.jsx', 'path': 'src/ai-assistview/ai-streaming.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-attachments',
    'component': 'Attachments',
    'name': 'File Attachments',
    'description':'Shows the AiAssistView component integrated with attachments, demonstrating how it interacts and fits within a larger system.',
    'order': '01',
    'category': 'Integration',
    'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate", "attachmentSettings", "enableAttachments"] }',
    'sourceFiles': [
      { 'displayName': 'ai-attachments.tsx', 'path': 'src/ai-assistview/ai-attachments.tsx' },
      { 'displayName': 'ai-attachments.jsx', 'path': 'src/ai-assistview/ai-attachments.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-generative-ui',
    'component': 'GenerativeUI',
    'name': 'Generative UI Responses',
    'description':'Renders interactive UI tools like weather cards, charts, and data grids within AI responses for enhanced data visualization and interactivity.',
    'order': '01',
    'category': 'AI AssistView',
    'api':'{"AIAssistViewComponent":["conversationStorage", "uiTemplates", "addPromptResponse", "bannerTemplate", "promptSuggestions", "promptRequest"] }',
    'sourceFiles': [
      { 'displayName': 'ai-generative-ui.tsx', 'path': 'src/ai-assistview/ai-generative-ui.tsx' },
      { 'displayName': 'ai-generative-ui.jsx', 'path': 'src/ai-assistview/ai-generative-ui.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-thinking',
    'component': 'Thinking',
    'name': 'Chain of Thoughts',
    'description': 'Demonstrates the AI thinking workflow in AIAssistView, visualizing stages like searching, processing, analyzing, and summarizing in real time.',
    'order': '01',
    'category': 'AI AssistView',
    'api':'{"AIAssistViewComponent":["provider", "showToolCalls", "bannerTemplate", "promptSuggestions"] }',
    'sourceFiles': [
      { 'displayName': 'ai-thinking.tsx', 'path': 'src/ai-assistview/ai-thinking.tsx' },
      { 'displayName': 'ai-thinking.jsx', 'path': 'src/ai-assistview/ai-thinking.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-model-picker',
    'component': 'ModelPicker',
    'name': 'Model Picker',
    'description': 'Showcases the model picker of the AiAssistView control, used to choose the model that answers the next prompt.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["models", "selectedModel", "conversationStorage", "promptRequest", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-model-picker.tsx', 'path': 'src/ai-assistview/ai-model-picker.tsx' },
      { 'displayName': 'ai-model-picker.jsx', 'path': 'src/ai-assistview/ai-model-picker.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-agent-modes',
    'component': 'AgentModes',
    'name': 'Agent Modes',
    'description': 'Showcases the agent modes of the AiAssistView control, used to choose Ask, Plan, Agent, or a custom agent for the next prompt.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["agentModeSettings", "conversationStorage", "promptRequest", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-agent-modes.tsx', 'path': 'src/ai-assistview/ai-agent-modes.tsx' },
      { 'displayName': 'ai-agent-modes.jsx', 'path': 'src/ai-assistview/ai-agent-modes.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-citations',
    'component': 'Citations',
    'name': 'Citations',
    'description': 'Showcases citations in the AiAssistView control, rendering source references in a response as citation chips.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["showCitations", "addPromptResponse", "promptRequest", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-citations.tsx', 'path': 'src/ai-assistview/ai-citations.tsx' },
      { 'displayName': 'ai-citations.jsx', 'path': 'src/ai-assistview/ai-citations.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-context-window',
    'component': 'ContextWindow',
    'name': 'Context Window',
    'description': 'Showcases the context window of the AiAssistView control, which shows how much of the models context window the conversation uses.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["promptRequest", "promptSuggestions", "conversationStorage", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-context-window.tsx', 'path': 'src/ai-assistview/ai-context-window.tsx' },
      { 'displayName': 'ai-context-window.jsx', 'path': 'src/ai-assistview/ai-context-window.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-conversation-history',
    'component': 'ConversationHistory',
    'name': 'Conversation History',
    'description': 'Showcases the conversation history of the AiAssistView control, which keeps earlier conversations available from the history panel.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["promptRequest", "promptSuggestions", "conversationStorage", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-conversation-history.tsx', 'path': 'src/ai-assistview/ai-conversation-history.tsx' },
      { 'displayName': 'ai-conversation-history.jsx', 'path': 'src/ai-assistview/ai-conversation-history.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
  { 'path': 'ai-assistview/ai-quote',
    'component': 'QuoteReply',
    'name': 'Quote Reply',
    'description':'This sample demonstrates the quote reply feature of the AI AssistView component.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-quote.tsx', 'path': 'src/ai-assistview/ai-quote.tsx' },
      { 'displayName': 'ai-quote.jsx', 'path': 'src/ai-assistview/ai-quote.jsx' }
    ]
  },
  { 'path': 'ai-assistview/ai-agent',
    'component': 'AgentPlans',
    'name': 'Agent Plans',
    'description':'This sample demonstrates agent plans with quote reply in the AI AssistView component.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "showPlanProgress", "promptRequest", "planChanged", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-agent.tsx', 'path': 'src/ai-assistview/ai-agent.tsx' },
      { 'displayName': 'ai-agent.jsx', 'path': 'src/ai-assistview/ai-agent.jsx' }
    ]
  },
  { 'path': 'ai-assistview/ai-checkpoints',
    'component': 'Checkpoints',
    'name': 'Checkpoints',
    'description':'This sample demonstrates checkpoints in the AI AssistView component.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "showCheckpoints", "promptRequest", "checkpointRestore", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-checkpoints.tsx', 'path': 'src/ai-assistview/ai-checkpoints.tsx' },
      { 'displayName': 'ai-checkpoints.jsx', 'path': 'src/ai-assistview/ai-checkpoints.jsx' }
    ]
  },
  { 'path': 'ai-assistview/ai-math',
    'component': 'MathEquations',
    'name': 'Math Equations',
    'description':'This sample demonstrates math equations in the AI AssistView component.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-math.tsx', 'path': 'src/ai-assistview/ai-math.tsx' },
      { 'displayName': 'ai-math.jsx', 'path': 'src/ai-assistview/ai-math.jsx' }
    ]
  },
  { 'path': 'ai-assistview/ai-diagrams',
    'component': 'MermaidDiagrams',
    'name': 'Mermaid Diagrams',
    'description':'This sample demonstrates Mermaid diagrams in the AI AssistView component.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-diagrams.tsx', 'path': 'src/ai-assistview/ai-diagrams.tsx' },
      { 'displayName': 'ai-diagrams.jsx', 'path': 'src/ai-assistview/ai-diagrams.jsx' }
    ]
  },
{
      'path': 'ai-assistview/ai-loading-indicator',
      'component': 'LoadingIndicator',
      'name': 'Loading Indicator',
      'description': 'Demonstrates the AIAssistView component with customizable loading indicator templates, including dot, spinner, text, and text-with-indicator animations displayed while AI-generated responses are being processed.',
      'order': '01',
      'category': 'AI AssistView',
      'type': 'new',
      'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "bannerTemplate", "promptSuggestions"] }',
      'sourceFiles': [
          { 'displayName': 'ai-loading-indicator.tsx', 'path': 'src/ai-assistview/ai-loading-indicator.tsx' },
          { 'displayName': 'ai-loading-indicator.jsx', 'path': 'src/ai-assistview/ai-loading-indicator.jsx' },
          { 'displayName': 'ai-loading-indicator.css', 'path': 'src/ai-assistview/ai-loading-indicator.css' }
      ]
  },
{
      'path': 'ai-assistview/ai-telemetry',
      'component': 'Telemetry',
      'name': 'Telemetry',
      'description': 'Showcases the telemetry feature of the AiAssistView control.',
      'order': '01',
      'category': 'AI AssistView',
      'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate", "showResponseMetrics"] }',
      'sourceFiles': [
          { 'displayName': 'ai-telemetry.tsx', 'path': 'src/ai-assistview/ai-telemetry.tsx' },
          { 'displayName': 'ai-telemetry.jsx', 'path': 'src/ai-assistview/ai-telemetry.jsx' },
          { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
      ]
  },
{ 'path': 'ai-assistview/ai-template',
    'component': 'Template',
    'name': 'Template',
    'description':'Displays the template properties of the AiAssistView component, highlighting its key features and configuration options for customization.',
    'order': '01',
    'category': 'AI AssistView',
    'api':'{"AIAssistViewComponent":["bannerTemplate", "promptItemTemplate", "responseItemTemplate", "promptSuggestions", "promptRequest"] }',
    'sourceFiles': [
      { 'displayName': 'ai-template.tsx', 'path': 'src/ai-assistview/ai-template.tsx' },
      { 'displayName': 'ai-template.jsx', 'path': 'src/ai-assistview/ai-template.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
  { 'path': 'ai-assistview/ai-connector',
    'component': 'SkillsConnectors',
    'name': 'Skills & Connectors',
    'description':'This sample demonstrates Skills and MCP connectors in the AI AssistView component.',
    'order': '01',
    'category': 'AI AssistView',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "connectors", "skills", "mcpServers", "tools", "allowCustomConnectors", "promptRequest", "customConnectorAdd"] }',
    'sourceFiles': [
      { 'displayName': 'ai-connector.tsx', 'path': 'src/ai-assistview/ai-connector.tsx' },
      { 'displayName': 'ai-connector.jsx', 'path': 'src/ai-assistview/ai-connector.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-custom-views',
    'component': 'CustomViews',
    'name': 'Custom Views',
    'description':'Displays various views of the AI AssistView component in React, highlighting different configurations and layout options available.',
    'order': '01',
    'category': 'AI AssistView',
    'api':'{"AIAssistViewComponent":["views", "promptRequest"] }',
    'sourceFiles': [
      { 'displayName': 'ai-custom-views.tsx', 'path': 'src/ai-assistview/ai-custom-views.tsx' },
      { 'displayName': 'ai-custom-views.jsx', 'path': 'src/ai-assistview/ai-custom-views.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-agent-activity',
    'component': 'AgentActivity',
    'name': 'Agent Activity',
    'description': 'Demonstrates the Agent Activity primitive showing the live status, steps and progress of an agent run, with an approval card for review.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"AgentActivityPrimitive":["status","steps","queuePosition","waitReason","allowPause","allowStop","allowRetry","pause","resume","stop","retry","review"],"ApprovalCardPrimitive":["title","risk","preview","decision"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-agent-activity.tsx', 'path': 'src/ai-assistview/ai-primitives-agent-activity.tsx' },
      { 'displayName': 'ai-primitives-agent-activity.jsx', 'path': 'src/ai-assistview/ai-primitives-agent-activity.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-agent-selector',
    'component': 'AgentSelector',
    'name': 'Agent Selector',
    'description': 'Demonstrates the Agent Selector primitive, a dropdown for choosing the agent that handles a message, shown next to the model selector in a composer.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"ModelSelectorPrimitive":["models","value"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-agent-selector.tsx', 'path': 'src/ai-assistview/ai-primitives-agent-selector.tsx' },
      { 'displayName': 'ai-primitives-agent-selector.jsx', 'path': 'src/ai-assistview/ai-primitives-agent-selector.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-agent-trace',
    'component': 'AgentTrace',
    'name': 'Agent Trace',
    'description': 'Demonstrates the Agent Trace primitive showing completed, failed and live agent runs as a span tree with timeline, tokens and cost.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"AgentTracePrimitive":["traceId","title","spans","live","upsertSpans","nextError"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-agent-trace.tsx', 'path': 'src/ai-assistview/ai-primitives-agent-trace.tsx' },
      { 'displayName': 'ai-primitives-agent-trace.jsx', 'path': 'src/ai-assistview/ai-primitives-agent-trace.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-approval-card',
    'component': 'ApprovalCard',
    'name': 'Approval Card',
    'description': 'Demonstrates the Approval Card primitive for approving, editing or rejecting an agent action with Fields, Diff and Command previews.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"ApprovalCardPrimitive":["title","risk","preview","editMode","state","resolution","decision","edit"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-approval-card.tsx', 'path': 'src/ai-assistview/ai-primitives-approval-card.tsx' },
      { 'displayName': 'ai-primitives-approval-card.jsx', 'path': 'src/ai-assistview/ai-primitives-approval-card.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-citation-viewer',
    'component': 'CitationViewer',
    'name': 'Citation Viewer',
    'description': 'Demonstrates the Citation Viewer primitive turning [n] markers in an answer into citation chips with source details.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"CitationViewerPrimitive":["attach","sources"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-citation-viewer.tsx', 'path': 'src/ai-assistview/ai-primitives-citation-viewer.tsx' },
      { 'displayName': 'ai-primitives-citation-viewer.jsx', 'path': 'src/ai-assistview/ai-primitives-citation-viewer.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-conversation-manager',
    'component': 'ConversationManager',
    'name': 'Conversation Manager',
    'description': 'Demonstrates the Conversation Manager primitive, a chat history sidebar with search, pin, archive, delete with undo, branch, import and export.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"ConversationManagerPrimitive":["conversations","activeId","navItems","footerItems","select","create","rename","pin","archive","delete","search","import","export"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-conversation-manager.tsx', 'path': 'src/ai-assistview/ai-primitives-conversation-manager.tsx' },
      { 'displayName': 'ai-primitives-conversation-manager.jsx', 'path': 'src/ai-assistview/ai-primitives-conversation-manager.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-model-selector',
    'component': 'ModelSelector',
    'name': 'Model Selector',
    'description': 'Demonstrates the Model Selector primitive, a dropdown trigger for choosing the model and thinking level in a chat composer.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"ModelSelectorPrimitive":["models","value","thinking"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-model-selector.tsx', 'path': 'src/ai-assistview/ai-primitives-model-selector.tsx' },
      { 'displayName': 'ai-primitives-model-selector.jsx', 'path': 'src/ai-assistview/ai-primitives-model-selector.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-prompt-input',
    'component': 'PromptInput',
    'name': 'Prompt Input',
    'description': 'Demonstrates the Prompt Input primitive, a chat composer with attachments, dictation and a send-to-stop cycle.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"PromptInputPrimitive":["status","allowAttachments","allowDictation","beforeSend","beforeStop","attachmentAdd"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-prompt-input.tsx', 'path': 'src/ai-assistview/ai-primitives-prompt-input.tsx' },
      { 'displayName': 'ai-primitives-prompt-input.jsx', 'path': 'src/ai-assistview/ai-primitives-prompt-input.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-primitives-tool-call',
    'component': 'ToolCall',
    'name': 'Tool Call',
    'description': 'Demonstrates the Tool Call primitive showing an agent tool call through approval, progress, result, error and denied states.',
    'order': '02',
    'category': 'Primitives',
    'type': 'new',
    'api':'{"ToolCallPrimitive":["toolName","status","input","output","approval","allowRetry","allowCancel","approvalResponse","statusChange","retry","cancel"]}',
    'sourceFiles': [
      { 'displayName': 'ai-primitives-tool-call.tsx', 'path': 'src/ai-assistview/ai-primitives-tool-call.tsx' },
      { 'displayName': 'ai-primitives-tool-call.jsx', 'path': 'src/ai-assistview/ai-primitives-tool-call.jsx' }
    ]
  },
{ 'path': 'ai-assistview/ai-speech-to-text',
    'component': 'SpeechToText',
    'name': 'Speech to Text',
    'description': 'Demonstrates the AI AssistView component integrated with the built-in Speech-to-Text functionality, enabling users to interact using voice input transcribed into text.',
    'order': '03',
    'category': 'Speech',
    'api':'{ "AIAssistViewComponent": ["conversationStorage", "promptRequest", "speechToTextSettings", "bannerTemplate", "attachmentSettings", "promptToolbarSettings", "stopRespondingClick"] }',
    'sourceFiles': [
      { 'displayName': 'ai-speech-to-text.tsx', 'path': 'src/ai-assistview/ai-speech-to-text.tsx' },
      { 'displayName': 'ai-speech-to-text.jsx', 'path': 'src/ai-assistview/ai-speech-to-text.jsx' },
      { 'displayName': 'ai-service.ts', 'path': 'src/ai-assistview/ai-service.ts' }
    ]
  },
{ 'path': 'ai-assistview/ai-text-to-speech',
    'component': 'TextToSpeech',
    'name': 'Text to Speech',
    'description':'Demonstrates the AiAssistView component integrated with Text-to-Speech functionality, allowing AI-generated responses to be vocalized for voice-based interaction.',
    'order': '03',
    'category': 'Speech',
    'api':'{"AIAssistViewComponent":["promptRequest", "bannerTemplate", "responseToolbarSettings", "stopRespondingClick"] }',
    'sourceFiles': [
      { 'displayName': 'ai-text-to-speech.tsx', 'path': 'src/ai-assistview/ai-text-to-speech.tsx' },
      { 'displayName': 'ai-text-to-speech.jsx', 'path': 'src/ai-assistview/ai-text-to-speech.jsx' },
      { 'displayName': 'ai-service.ts', 'path': 'src/ai-assistview/ai-service.ts' }
    ]
  },
{ 'path': 'ai-assistview/ai-voice-mode',
    'component': 'VoiceMode',
    'name': 'Voice Mode',
    'description': 'Showcases voice mode of the AiAssistView control, a live voice conversation from the prompt input.',
    'order': '03',
    'category': 'Speech',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["voiceSettings", "conversationStorage", "promptRequest", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-voice-mode.tsx', 'path': 'src/ai-assistview/ai-voice-mode.tsx' },
      { 'displayName': 'ai-voice-mode.jsx', 'path': 'src/ai-assistview/ai-voice-mode.jsx' },
      { 'displayName': 'promptResponseData.json', 'path': 'src/ai-assistview/promptResponseData.json' }
    ]
  },
  { 'path': 'ai-assistview/ai-split-view',
    'component': 'SplitView',
    'name': 'Split View',
    'description':'This sample demonstrates split view with a maximum of 6 conversations arranged in 3 rows and 3 columns.',
    'order': '04',
    'category': 'Use Cases',
    'type': 'new',
    'api':'{"AIAssistViewComponent":["conversationStorage", "promptRequest", "promptSuggestions", "bannerTemplate"] }',
    'sourceFiles': [
      { 'displayName': 'ai-split-view.tsx', 'path': 'src/ai-assistview/ai-split-view.tsx' },
      { 'displayName': 'ai-split-view.jsx', 'path': 'src/ai-assistview/ai-split-view.jsx' }
    ]
  }
]
