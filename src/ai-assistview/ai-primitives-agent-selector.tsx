import * as React from 'react';
import { AgentSelectorPrimitive, ModelSelectorPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-agent-selector.css';

function setup(): () => void {
    const agents: any = new AgentSelectorPrimitive({
        agents: [
            { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
            { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus',
                capabilities: ['Web search', 'Files', 'Charts'] },
            { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy',
                availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
        ],
        value: 'general'
    });
    agents.appendTo('#agent');

    const model: any = new ModelSelectorPrimitive({
        models: [{ id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced' }, { id: 'opus', name: 'Claude Opus', info: 'Most capable' }],
        value: 'sonnet'
    });
    model.appendTo('#model');

    const send: HTMLElement = document.getElementById('send');
    const onSend: () => void = (): void => {
        const prompt: HTMLTextAreaElement = document.getElementById('prompt') as HTMLTextAreaElement;
        prompt.value = '';
    };
    send.addEventListener('click', onSend);

    return (): void => {
        send.removeEventListener('click', onSend);
        agents.destroy();
        model.destroy();
    };
}

export class AgentSelector extends SampleBase<{}, {}> {
    private cleanup: () => void;

    componentDidMount(): void {
        this.cleanup = setup();
    }

    componentWillUnmount(): void {
        if (this.cleanup) {
            this.cleanup();
            this.cleanup = null;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className="col-lg-12 control-section">
                    <div className="primitive-agent-selector">
                        <section className="demo-section">
                            <h4>Agent selector in a composer, next to the model selector</h4>
                            <div className="demo-composer">
                                <textarea id="prompt" rows={3} placeholder="Ask anything" aria-label="Message" />
                                <div className="demo-composer-footer">
                                    <div className="demo-pickers"><div id="agent"></div><div id="model"></div></div>
                                    <button type="button" className="e-btn" id="send">Send</button>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Agent Selector primitive, a dropdown that lets users choose which agent handles a chat message.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>AgentSelectorPrimitive</code> lists agents with their role, model, capabilities and availability. The application owns the selection through <code>value</code> and receives the <code>change</code> event. Here it sits in a composer next to a <code>ModelSelectorPrimitive</code>; both triggers share the same height and radius. Pick an agent, type a message and select Send.</p>
                </div>
            </div>
        );
    }
}
