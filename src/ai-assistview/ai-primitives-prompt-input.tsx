import * as React from 'react';
import { PromptInputPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-prompt-input.css';

const SAMPLE_REPLY: string = 'Here is a short summary. APAC grew fastest this quarter, North America stayed on plan and LATAM ' +
    'fell short of its target. I can break it down by month or by product line if that helps.';

function setup(): () => void {
    let replyTimer: any = 0;
    const timers: any[] = [];
    const tickers: any[] = [];
    let prompt: any;

    function byId(id: string): any {
        return document.getElementById(id);
    }

    function addMessage(role: string, text: string, meta?: string): HTMLElement {
        const empty: HTMLElement = byId('empty');
        if (empty) {
            empty.parentNode.removeChild(empty);
        }
        const thread: HTMLElement = byId('thread');
        const message: HTMLElement = document.createElement('div');
        message.className = 'demo-msg';
        message.setAttribute('data-role', role);
        message.textContent = text;
        if (meta) {
            const small: HTMLElement = document.createElement('small');
            small.textContent = meta;
            message.appendChild(small);
        }
        thread.appendChild(message);
        thread.scrollTop = thread.scrollHeight;
        return message;
    }

    function streamReply(): void {
        window.clearInterval(replyTimer);
        const words: string[] = SAMPLE_REPLY.split(' ');
        const message: HTMLElement = addMessage('assistant', '');
        let shown: number = 0;
        prompt.status = 'Streaming';
        replyTimer = window.setInterval((): void => {
            shown++;
            message.textContent = words.slice(0, shown).join(' ');
            byId('thread').scrollTop = byId('thread').scrollHeight;
            if (shown >= words.length) {
                window.clearInterval(replyTimer);
                prompt.status = 'Ready';
            }
        }, 70);
    }

    prompt = new PromptInputPrimitive({
        placeholder: 'Ask about this quarter\'s numbers',
        mode: 'Multi',
        minRows: 2,
        allowAttachments: true,
        allowedTypes: 'image/*,.pdf,.xlsx,.csv',
        maxAttachments: 5,
        maxFileSize: 5242880,
        showCounter: true,
        maxLength: 400,
        beforeSend: (args: any): void => {
            const names: string = args.payload.attachments.map((item: any) => item.name).join(', ');
            addMessage('user', args.payload.text, names ? 'Attached: ' + names : '');
            prompt.status = 'Submitted';
            timers.push(window.setTimeout(streamReply, 400));
        },
        beforeStop: (): void => {
            window.clearInterval(replyTimer);
            prompt.status = 'Ready';
        },
        attachmentAdd: (args: any): void => {
            args.attachment.status = 'Uploading';
            args.attachment.progress = 0;
            const id: string = args.attachment.id;
            let progress: number = 0;
            const ticker: any = window.setInterval((): void => {
                progress += 20;
                if (!prompt.attachments.some((item: any) => item.id === id)) {
                    window.clearInterval(ticker);
                } else if (progress >= 100) {
                    window.clearInterval(ticker);
                    prompt.updateAttachment(id, { status: 'Ready', progress: 100 });
                } else {
                    prompt.updateAttachment(id, { status: 'Uploading', progress: progress });
                }
            }, 300);
            tickers.push(ticker);
        }
    });
    prompt.appendTo('#prompt');

    return (): void => {
        window.clearInterval(replyTimer);
        timers.forEach((id: any): void => window.clearTimeout(id));
        tickers.forEach((id: any): void => window.clearInterval(id));
        prompt.destroy();
    };
}

export class PromptInput extends SampleBase<{}, {}> {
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
                    <div className="primitive-prompt-input">
                        <div className="demo-layout">
                            <section className="demo-chat" aria-label="Chat">
                                <div className="demo-thread" id="thread" aria-live="polite">
                                    <p className="demo-empty" id="empty">Type a message, press Enter, attach a file, drop one on the card or try the microphone.</p>
                                </div>
                                <div id="prompt"></div>
                            </section>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Prompt Input primitive, a chat composer with attachments, dictation and a send-to-stop cycle.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>PromptInputPrimitive</code> is a composer with auto-grow, attachments with upload progress, dictation, drag and drop, a character counter and events such as <code>beforeSend</code>, <code>beforeStop</code> and <code>attachmentAdd</code>. The application owns <code>status</code>: send a message to see it move through Submitted and Streaming and back to Ready.</p>
                </div>
            </div>
        );
    }
}
