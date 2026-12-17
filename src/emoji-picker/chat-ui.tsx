import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChatUIComponent, MessageModel, UserModel, MessageToolbarItemClickedEventArgs, MessageToolbarSettingsModel } from '@syncfusion/ej2-react-interactive-chat';
import { EmojiPickerComponent, EmojiSelectEventArgs } from '@syncfusion/ej2-react-emoji-picker';
import { SampleBase } from '../common/sample-base';
import './chat-ui.css';

const currentUser: UserModel = { id: 'user1', user: 'You' };
const charlie: UserModel = { id: 'user2', user: 'Charlie', avatarUrl: 'src/emoji-picker/images/4.png' };
const michale: UserModel = { id: 'user3', user: 'Michale Suyama', avatarUrl: 'src/emoji-picker/images/5.png' };

type ReactionEntry = { count: number; mine: boolean };
type MessageReactions = { [emoji: string]: ReactionEntry };

function escapeHtml(value: string): string {
    return value.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

interface ChatUIState { composerHost: HTMLElement | null; }

export class ChatUI extends SampleBase<{}, ChatUIState> {
    private chatRef: React.RefObject<ChatUIComponent> = React.createRef<ChatUIComponent>();
    private containerRef: React.RefObject<HTMLDivElement> = React.createRef<HTMLDivElement>();
    private anchorRef: React.RefObject<HTMLDivElement> = React.createRef<HTMLDivElement>();
    private reactionPickerRef: React.RefObject<EmojiPickerComponent> = React.createRef<EmojiPickerComponent>();
    private composerPickerRef: React.RefObject<EmojiPickerComponent> = React.createRef<EmojiPickerComponent>();

    // Mutable sample state read by the string templates (kept out of React state so the
    // templates always see the latest reactions without re-rendering the chat).
    private messages: MessageModel[] = [
        { id: 'message-1', author: charlie, text: "Great idea! Let's discuss it in the next meeting.", timeStamp: new Date(2026, 9, 26, 12, 30) },
        { id: 'message-2', author: currentUser, text: 'Sounds good! This community is so inspiring.', timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-3', author: michale, text: "Agreed! Excited to see everyone's ideas.", timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-4', author: charlie, text: 'I am looking forward to the design challenge.', timeStamp: new Date(2026, 10, 28, 13, 55) }
    ];
    private reactionState: { [messageId: string]: MessageReactions } = {
        'message-1': { '👍': { count: 2, mine: false }, '🎉': { count: 1, mine: false } },
        'message-2': {},
        'message-3': { '❤️': { count: 1, mine: true } },
        'message-4': {}
    };
    private nextMessageId: number = 5;
    private inputStart: number = 0;
    private inputEnd: number = 0;
    private activeMessageId: string = '';

    constructor(props: {}) {
        super(props);
        this.state = { composerHost: null };
    }

    componentDidMount(): void {
        const chatElement: HTMLElement = this.getChatElement();
        const input: HTMLTextAreaElement = this.getInput();
        const sendButton: HTMLButtonElement = chatElement.querySelector('#chat-composer-send') as HTMLButtonElement;

        input.addEventListener('click', this.saveSelection);
        input.addEventListener('keyup', this.saveSelection);
        input.addEventListener('select', this.saveSelection);
        input.addEventListener('input', this.saveSelection);
        input.addEventListener('blur', this.saveSelection);
        sendButton.addEventListener('click', this.sendMessage);
        input.addEventListener('keydown', (event: KeyboardEvent) => {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                this.sendMessage();
            }
        });
        chatElement.addEventListener('click', this.onReactionChipClick);

        // The composer emoji button exists once the footer template is rendered.
        this.setState({ composerHost: chatElement.querySelector('#chat-composer-emoji') as HTMLElement });
    }

    private getChatElement(): HTMLElement {
        return this.containerRef.current.querySelector('#chat-ui-reactions') as HTMLElement;
    }

    private getInput(): HTMLTextAreaElement {
        return this.getChatElement().querySelector('#chat-composer-input') as HTMLTextAreaElement;
    }

    private saveSelection = (): void => {
        const input: HTMLTextAreaElement = this.getInput();
        this.inputStart = input.selectionStart;
        this.inputEnd = input.selectionEnd;
    };

    private insertAtCaret = (value: string): void => {
        const input: HTMLTextAreaElement = this.getInput();
        input.setRangeText(value, this.inputStart, this.inputEnd, 'end');
        this.saveSelection();
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    private sendMessage = (): void => {
        const input: HTMLTextAreaElement = this.getInput();
        const text: string = input.value.trim();
        if (!text) {
            input.focus();
            return;
        }
        const messageId: string = 'message-' + this.nextMessageId++;
        this.reactionState[messageId] = {};
        this.chatRef.current.addMessage({ id: messageId, author: currentUser, text, timeStamp: new Date() });
        input.value = '';
        this.inputStart = this.inputEnd = 0;
        input.focus();
    };

    private onComposerSelect = (args: EmojiSelectEventArgs): void => {
        this.insertAtCaret(args.item.value);
        this.getInput().focus();
    };

    private onComposerClose = (): void => {
        this.getInput().focus();
    };

    private onReactionSelect = (args: EmojiSelectEventArgs): void => {
        if (this.activeMessageId) {
            this.addReaction(this.activeMessageId, args.item.value);
        }
        this.reactionPickerRef.current.hide();
        this.activeMessageId = '';
    };

    private openReactionPicker = (event?: Event): void => {
        const target: HTMLElement = event?.target as HTMLElement;
        const toolbarButton: HTMLElement = target?.closest('.e-toolbar-item, .e-btn') as HTMLElement;
        const rect: DOMRect = toolbarButton?.getBoundingClientRect() || this.getChatElement().getBoundingClientRect();
        const anchor: HTMLDivElement = this.anchorRef.current;
        anchor.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 270)) + 'px';
        anchor.style.top = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 100)) + 'px';
        this.reactionPickerRef.current.show();
    };

    private addReaction = (messageId: string, emoji: string): void => {
        const reactions: MessageReactions = this.reactionState[messageId] || (this.reactionState[messageId] = {});
        const entry: ReactionEntry = reactions[emoji] || (reactions[emoji] = { count: 0, mine: false });
        if (entry.mine) {
            return;
        }
        entry.count++;
        entry.mine = true;
        this.renderReactionBar(messageId);
    };

    private toggleReaction = (messageId: string, emoji: string): void => {
        const reactions: MessageReactions = this.reactionState[messageId];
        const entry: ReactionEntry = reactions?.[emoji];
        if (!entry) {
            return;
        }
        entry.mine ? entry.count-- : entry.count++;
        entry.mine = !entry.mine;
        if (entry.count <= 0) {
            delete reactions[emoji];
        }
        this.renderReactionBar(messageId);
    };

    private renderReactionBar = (messageId: string): void => {
        const bar: HTMLElement = this.getChatElement().querySelector(`.chat-reaction-bar[data-message-id="${messageId}"]`) as HTMLElement;
        if (bar) {
            bar.innerHTML = this.getReactionMarkup(messageId);
        }
    };

    private getReactionMarkup(messageId: string): string {
        const reactions: MessageReactions = this.reactionState[messageId] || {};

        return Object.keys(reactions).map((emoji: string) => {
            const { count, mine } = reactions[emoji];

            return `<button type="button" class="chat-reaction-chip${mine ? ' e-pressed' : ''}"
                data-emoji="${escapeHtml(emoji)}" aria-pressed="${mine}"
                aria-label="${escapeHtml(emoji)}, ${count} reactions${mine ? ', you reacted' : ''}">
                <span class="chat-reaction-emoji">${escapeHtml(emoji)}</span>
                <span class="chat-reaction-count">${count}</span>
            </button>`;
        }).join('');
    }

    private onReactionChipClick = (event: MouseEvent): void => {
        const chip: HTMLButtonElement = (event.target as HTMLElement).closest('.chat-reaction-chip') as HTMLButtonElement;
        if (!chip) {
            return;
        }
        const bar: HTMLElement = chip.closest('.chat-reaction-bar') as HTMLElement;
        const messageId: string = bar?.getAttribute('data-message-id');
        const emoji: string = chip.getAttribute('data-emoji');
        if (messageId && emoji) {
            this.toggleReaction(messageId, emoji);
        }
    };

    private toolbarSettings: MessageToolbarSettingsModel = {
        items: [
            { type: 'Button', iconCss: 'chat-reaction-icon', cssClass: 'chat-reaction-toolbar-item' },
            { type: 'Button', iconCss: 'e-icons e-chat-copy' },
            { type: 'Button', iconCss: 'e-icons e-chat-reply' },
            { type: 'Button', iconCss: 'e-icons e-chat-pin' },
            { type: 'Button', iconCss: 'e-icons e-chat-trash' }
        ],
        itemClicked: (args: MessageToolbarItemClickedEventArgs): void => {
            if (args.item?.cssClass !== 'chat-reaction-toolbar-item' || !args.message) {
                return;
            }
            this.activeMessageId = String(args.message.id);
            (args as MessageToolbarItemClickedEventArgs & { cancel?: boolean }).cancel = true;
            this.openReactionPicker((args as MessageToolbarItemClickedEventArgs & { event?: Event }).event);
        }
    };

    private messageTemplate = ({ message }: { message: MessageModel; index: number }): string => {
        const author: UserModel = message.author;
        const messageId: string = String(message.id);
        const isOwn: boolean = author.id === currentUser.id;
        const timeStamp: Date = message.timeStamp instanceof Date ? message.timeStamp : new Date(message.timeStamp as string);
        const timeText: string = timeStamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        const avatar: string = isOwn ? '' :
            `<div class="chat-avatar-wrapper">
                    <img class="chat-message-avatar" src="${escapeHtml(author.avatarUrl || '')}" alt="${escapeHtml(author.user)}">
                    <span class="chat-avatar-status ${author.id === michale.id ? 'online' : 'busy'}"></span>
                </div>`;

        const meta: string = `
                <div class="chat-message-meta">
                    ${isOwn ? '' : `<span class="chat-message-author">${escapeHtml(author.user)}</span>`}
                    <span class="chat-message-time">${escapeHtml(timeText)}</span>
                </div>`;

        return `
                <div class="chat-message-layout${isOwn ? ' is-own' : ''}">
                    ${avatar}
                    <div class="chat-message-main">
                        ${meta}
                        <div class="chat-message-bubble">
                            <div class="chat-message-text">${escapeHtml(message.text || '')}</div>
                            <div class="chat-reaction-bar" data-message-id="${escapeHtml(messageId)}">
                                ${this.getReactionMarkup(messageId)}
                            </div>
                        </div>
                    </div>
                </div>`;
    };

    private footerTemplate = (): string => `
            <div class="chat-custom-footer">
                <button id="chat-composer-emoji" class="chat-composer-emoji e-btn" type="button" aria-label="Insert emoji"></button>
                <textarea id="chat-composer-input" class="chat-composer-input e-input" rows="1" placeholder="Type a message" aria-label="Type a message"></textarea>
                <button id="chat-composer-send" class="e-btn e-primary chat-composer-send" type="button" aria-label="Send message">
                    <span class="e-icons e-send"></span>
                </button>
            </div>`;

    render() {
        const { composerHost } = this.state;
        return (
            <div className="control-section">
                <div className="chat-ui-reactions-section" ref={this.containerRef}>
                    <ChatUIComponent id="chat-ui-reactions" ref={this.chatRef} user={currentUser} messages={this.messages}
                        headerText="Design Community" showTimeStamp={true} messageToolbarSettings={this.toolbarSettings}
                        messageTemplate={this.messageTemplate} footerTemplate={this.footerTemplate}></ChatUIComponent>
                </div>
                {composerHost && ReactDOM.createPortal(
                    <EmojiPickerComponent ref={this.composerPickerRef} enablePersistence={true}
                        select={this.onComposerSelect} close={this.onComposerClose}></EmojiPickerComponent>,
                    composerHost)}
                {ReactDOM.createPortal(
                    <div className="chat-reaction-picker-anchor" ref={this.anchorRef}>
                        <EmojiPickerComponent ref={this.reactionPickerRef} showButton={false} enableSearch={false} showRecent={false}
                            popupWidth={260} popupHeight={250} select={this.onReactionSelect}></EmojiPickerComponent>
                    </div>,
                    document.body)}
                <div id="action-description">
                    <p>This sample demonstrates integrating the Syncfusion Emoji Picker with Chat UI. Users can insert emojis into messages and add reactions through the message toolbar.</p>
                </div>
                <div id="description">
                    <p>The Emoji Picker is integrated into the Chat UI message composer, allowing users to insert emojis at the input caret. The message toolbar includes an emoji action that opens the default Emoji Picker. Selecting an emoji adds a reaction to the corresponding message, while clicking an existing reaction toggles the current user's reaction.</p>
                </div>
            </div>
        );
    }
}
