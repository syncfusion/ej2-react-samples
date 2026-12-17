import * as React from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-connector.css';

const skillInstructions = [
    { name: 'Explain simply', instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.' },
    { name: 'Code reviewer', instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.' },
    { name: 'Diagrammer', instructions: 'Answer with a Mermaid diagram in a mermaid code block and a two-sentence explanation.' }
];

export class SkillsConnectors extends SampleBase<{}, {}> {
    suggestion: string[] = [
        '@World clock what time is it in Tokyo and Lima?',
        '/Explain simply what is an MCP connector?',
        '@DeepWiki how does routing work in the vercel/next.js repository?'
    ];
    assistInstance: AIAssistViewComponent;
    abortController: AbortController | undefined;

    bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-assistview-icon"></div>
        <h3>AI Assistance</h3>
        <p>Type @ for connectors or / for skills to get started.</p>
    </div>`;

    connectors = [
        {
            id: 'clock',
            name: 'World clock',
            glyph: 'WC',
            color: '#0369a1',
            description: 'Local time in any IANA time zone',
            status: 'connected' as 'connected',
            enabled: true,
            transport: 'In browser',
            tools: [
                {
                    id: 'get_local_time',
                    description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
                    permission: 'allow' as 'allow'
                }
            ]
        }
    ];

    skillItems = [
        {
            id: 'explain',
            name: 'Explain simply',
            description: 'Explains a topic for a newcomer.',
            instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.',
            sample: 'Explain what an MCP connector is'
        },
        {
            id: 'code-review',
            name: 'Code reviewer',
            description: 'Reviews code for bugs, security and readability.',
            instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.',
            sample: 'Review this function for bugs'
        },
        {
            id: 'diagram',
            name: 'Diagrammer',
            description: 'Turns processes into Mermaid diagrams.',
            instructions: 'Answer with a Mermaid diagram in a mermaid code block and a two-sentence explanation.',
            sample: 'Diagram how a prompt reaches an MCP server'
        }
    ];

    mcpServers = [
        {
            id: 'deepwiki',
            name: 'DeepWiki',
            url: 'https://mcp.deepwiki.com/mcp',
            glyph: 'DW',
            color: '#2563eb',
            description: 'Documentation of public GitHub repositories'
        }
    ];

    tools = [
        {
            name: 'get_local_time',
            connector: 'clock',
            description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
            parameters: {
                type: 'object',
                properties: { timeZone: { type: 'string' } },
                required: ['timeZone']
            },
            permission: 'allow' as 'allow',
            execute: (args: any) => {
                const zone = (args && args.timeZone) ? String(args.timeZone) : 'UTC';
                let text: string;
                try {
                    text = new Date().toLocaleString('en-US', {
                        timeZone: zone,
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    }) + ' (' + zone + ')';
                } catch (e) {
                    text = 'Unknown time zone "' + zone + '". Use an IANA name such as Asia/Tokyo.';
                }
                return { kind: 'text', text: text };
            }
        }
    ];

    mentionedNames = (args: any) => {
        const names: string[] = [];
        const list = (args && (args.mentions || args.mentionedItems)) || [];
        list.forEach((item: any) => {
            let name = item && (item.name || item.text || item.id || item.connectorName);
            if (typeof item === 'string') {
                name = item;
            }
            if (name && names.indexOf(name) < 0) {
                names.push(name);
            }
        });
        ['World clock', 'DeepWiki', 'Explain simply', 'Code reviewer', 'Diagrammer'].forEach((name) => {
            if (args && args.prompt && args.prompt.indexOf(name) > -1 && names.indexOf(name) < 0) {
                names.push(name);
            }
        });
        return names;
    };

    buildSystemPrompt = (args: any) => {
        const mentions = this.mentionedNames(args);
        const parts = [
            'You are an AI assistant that uses skills and connectors.',
            'World clock is a local connector. Its get_local_time tool returns the current time in an IANA time zone.',
            'DeepWiki is a remote MCP connector at https://mcp.deepwiki.com/mcp for public GitHub documentation.',
            'When a skill is mentioned, follow its instructions. When a connector is mentioned, answer using that connector context and name it in the response.'
        ];
        skillInstructions.forEach((skill) => {
            if (mentions.indexOf(skill.name) > -1) {
                parts.push('Skill ' + skill.name + ': ' + skill.instructions);
            }
        });
        if (mentions.length) {
            parts.push('Selected in this prompt: ' + mentions.join(', ') + '.');
        }
        return parts.join('\n');
    };

    customConnectorAdd = (args: any) => {
        args.status = 'connected';
    };

    promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        const result = await getOpenAIModelAssistview({
            prompt: args.prompt,
            systemPrompt: this.buildSystemPrompt(args)
        } as any, this.abortController);
        this.assistInstance.addPromptResponse(result && result.response ? result.response : result, true);
        this.assistInstance.promptSuggestions = [
            '@World clock what time is it in London?',
            '/Diagrammer show how a connector is used',
            '@DeepWiki which transports does modelcontextprotocol/typescript-sdk support?'
        ];
    };

    stopResponse = () => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className="control-section">
                    <div className="connector-aiassistview">
                        <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={(assistView) => { this.assistInstance = assistView; }} promptPlaceholder="Type @ for connectors or / for skills" promptSuggestions={this.suggestion} bannerTemplate={this.bannerTemplate} stopRespondingClick={this.stopResponse} allowCustomConnectors={true} connectors={this.connectors} skills={this.skillItems} mcpServers={this.mcpServers} tools={this.tools} promptRequest={this.promptRequest} customConnectorAdd={this.customConnectorAdd} showConversationHistory={true}></AIAssistViewComponent>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates Skills and MCP connectors in the AI AssistView. Type <code>@</code> to mention a connector or <code>/</code> to apply a skill, and open the Skills & connectors view to enable connectors and set tool permissions.</p>
                </div>
                <div id="description">
                    <p>In this example, connectors are tool groups the assistant can use. They appear in the <code>@</code> menu and in the Skills & connectors view. Skills are instruction sets applied with <code>/</code>.</p>
                    <ul>
                    <li><code>connectors</code> lists local tool groups. The World clock connector runs <code>get_local_time</code> in the browser.</li>
                    <li><code>skills</code> lists instruction sets such as Explain simply and Code reviewer.</li>
                    <li><code>mcpServers</code> lists remote MCP servers. DeepWiki is a public documentation server and needs no sign-in.</li>
                    <li><code>allowCustomConnectors</code> lets users add their own remote MCP server from the Skills & connectors view.</li>
                    <li><code>customConnectorAdd</code> confirms a user-added MCP server. <code>promptRequest</code> sends the prompt to the AI service with the selected skill and connector context.</li>
                    </ul>
                                </div>
            </div>
        );
    }
}
