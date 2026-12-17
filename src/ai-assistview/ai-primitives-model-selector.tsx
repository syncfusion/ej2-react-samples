import * as React from 'react';
import { ModelSelectorPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-model-selector.css';

function setup(): () => void {
    const selector: any = new ModelSelectorPrimitive({
        models: [
            { id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced', thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
            { id: 'opus', name: 'Claude Opus', info: 'Most capable', thinkingLevels: ['Low', 'High'] }
        ],
        value: 'sonnet',
        thinking: 'Med'
    });
    selector.appendTo('#model');

    const send: HTMLElement = document.getElementById('send');
    const onSend: () => void = (): void => {
        const prompt: HTMLTextAreaElement = document.getElementById('prompt') as HTMLTextAreaElement;
        prompt.value = '';
    };
    send.addEventListener('click', onSend);

    return (): void => {
        send.removeEventListener('click', onSend);
        selector.destroy();
    };
}

export class ModelSelector extends SampleBase<{}, {}> {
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
                    <div className="primitive-model-selector">
                        <section className="demo-section">
                            <h4>Model selector in a composer</h4>
                            <div className="demo-composer">
                                <textarea id="prompt" rows={3} placeholder="Ask anything" aria-label="Message" />
                                <div className="demo-composer-footer">
                                    <div id="model"></div>
                                    <button type="button" className="e-btn" id="send">Send</button>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Model Selector primitive, a dropdown trigger for choosing the model and thinking level in a chat composer.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>ModelSelectorPrimitive</code> lists models with a short <code>info</code> line and per-model <code>thinkingLevels</code>, and the application owns <code>value</code>. Choose a model and thinking level, type a message and select Send.</p>
                </div>
            </div>
        );
    }
}
