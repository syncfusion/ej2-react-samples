import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChatUIComponent, MessageModel, UserModel, MessageToolbarItemClickedEventArgs, MessageToolbarSettingsModel } from '@syncfusion/ej2-react-interactive-chat';
import { EmojiPickerComponent, EmojiSelectEventArgs } from '@syncfusion/ej2-react-emoji-picker';
import { updateSampleSection } from '../common/sample-base';
import './chat-ui.css';

const currentUser: UserModel = { id: 'user1', user: 'You' };
const charlie: UserModel = { id: 'user2', user: 'Charlie', avatarUrl: 'src/emoji-picker/images/4.png' };
const michale: UserModel = { id: 'user3', user: 'Michale Suyama', avatarUrl: 'src/emoji-picker/images/5.png' };

type ReactionEntry = { count: number; mine: boolean };
type MessageReactions = { [emoji: string]: ReactionEntry };

const ChatUI = () => {
    const chatRef = React.useRef<ChatUIComponent>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const anchorRef = React.useRef<HTMLDivElement>(null);
    const reactionPickerRef = React.useRef<EmojiPickerComponent>(null);
    const [composerHost, setComposerHost] = React.useState<HTMLElement | null>(null);
    const reactionStateRef = React.useRef<{ [messageId: string]: MessageReactions }>({
        'message-1': { '👍': { count: 2, mine: false }, '🎉': { count: 1, mine: false } },
        'message-2': {},
        'message-3': { '❤️': { count: 1, mine: true } },
        'message-4': {}
    });
    const nextMessageIdRef = React.useRef<number>(5);
    const inputStartRef = React.useRef<number>(0);
    const inputEndRef = React.useRef<number>(0);
    const activeMessageIdRef = React.useRef<string>('');

    const messagesRef = React.useRef<MessageModel[]>([
        { id: 'message-1', author: charlie, text: "Great idea! Let's discuss it in the next meeting.", timeStamp: new Date(2026, 9, 26, 12, 30) },
        { id: 'message-2', author: currentUser, text: 'Sounds good! This community is so inspiring.', timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-3', author: michale, text: "Agreed! Excited to see everyone's ideas.", timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-4', author: charlie, text: 'I am looking forward to the design challenge.', timeStamp: new Date(2026, 10, 28, 13, 55) }
    ]);

    const getChatElement = (): HTMLElement | null => containerRef.current?.querySelector('#chat-ui-reactions') as HTMLElement | null;
    const getInput = (): HTMLTextAreaElement | null => getChatElement()?.querySelector('#chat-composer-input') as HTMLTextAreaElement | null;

    const saveSelection = (): void => {
        const input = getInput();
        if (input) {
            inputStartRef.current = input.selectionStart;
            inputEndRef.current = input.selectionEnd;
        }
    };

    const insertAtCaret = (value: string): void => {
        const input = getInput();
        if (!input) {
            return;
        }
        input.setRangeText(value, inputStartRef.current, inputEndRef.current, 'end');
        saveSelection();
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    const sendMessage = (): void => {
        const input = getInput();
        const text = input?.value.trim();
        if (!input || !text) {
            input?.focus();
            return;
        }
        const messageId = 'message-' + nextMessageIdRef.current++;
        reactionStateRef.current[messageId] = {};
        chatRef.current?.addMessage({ id: messageId, author: currentUser, text, timeStamp: new Date() });
        input.value = '';
        inputStartRef.current = inputEndRef.current = 0;
        input.focus();
    };

    const toggleReaction = (messageId: string, emoji: string): void => {
        const reactions = reactionStateRef.current[messageId];
        const entry = reactions?.[emoji];
        if (!entry) {
            return;
        }
        entry.mine ? entry.count-- : entry.count++;
        entry.mine = !entry.mine;
        if (entry.count <= 0) {
            delete reactions[emoji];
        }
        renderReactionBar(messageId);
    };

    const renderReactionBar = (messageId: string): void => {
        const bar = getChatElement()?.querySelector(`.chat-reaction-bar[data-message-id="${messageId}"]`) as HTMLElement | null;
        if (!bar) {
            return;
        }
        const reactions = reactionStateRef.current[messageId] || {};
        bar.replaceChildren(...Object.entries(reactions).map(([emoji, { count, mine }]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `chat-reaction-chip${mine ? ' e-pressed' : ''}`;
            button.dataset.emoji = emoji;
            button.setAttribute('aria-pressed', String(mine));
            button.setAttribute('aria-label', `${emoji}, ${count} reactions${mine ? ', you reacted' : ''}`);
            button.innerHTML = `<span class="chat-reaction-emoji">${emoji}</span><span class="chat-reaction-count">${count}</span>`;
            return button;
        }));
    };

    const openReactionPicker = (event?: Event): void => {
        const target = event?.target as HTMLElement;
        const toolbarButton = target?.closest('.e-toolbar-item, .e-btn') as HTMLElement;
        const rect = toolbarButton?.getBoundingClientRect() || getChatElement()?.getBoundingClientRect();
        const anchor = anchorRef.current;
        if (!rect || !anchor || !reactionPickerRef.current) {
            return;
        }
        anchor.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 270)) + 'px';
        anchor.style.top = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 100)) + 'px';
        reactionPickerRef.current.show();
    };

    const onReactionSelect = (args: EmojiSelectEventArgs): void => {
        const messageId = activeMessageIdRef.current;
        if (messageId) {
            const reactions = reactionStateRef.current[messageId] || (reactionStateRef.current[messageId] = {});
            const entry = reactions[args.item.value] || (reactions[args.item.value] = { count: 0, mine: false });
            if (!entry.mine) {
                entry.count++;
                entry.mine = true;
                renderReactionBar(messageId);
            }
        }
        reactionPickerRef.current?.hide();
        activeMessageIdRef.current = '';
    };

    const onComposerSelect = (args: EmojiSelectEventArgs): void => {
        insertAtCaret(args.item.value);
        getInput()?.focus();
    };

    const onComposerClose = (): void => getInput()?.focus();

    const configRef = React.useRef<{ toolbarSettings: MessageToolbarSettingsModel; messageTemplate: Function; footerTemplate: Function } | null>(null);

    if (!configRef.current) {
        configRef.current = {
            toolbarSettings: {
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
                    activeMessageIdRef.current = String(args.message.id);
                    (args as MessageToolbarItemClickedEventArgs & { cancel?: boolean }).cancel = true;
                    openReactionPicker((args as MessageToolbarItemClickedEventArgs & { event?: Event }).event);
                }
            },
            messageTemplate: ({ message }: { message: MessageModel; index: number }): React.ReactElement => {
                const author = message.author;
                const messageId = String(message.id);
                const isOwn = author.id === currentUser.id;
                const timeStamp = message.timeStamp instanceof Date ? message.timeStamp : new Date(message.timeStamp as string);
                const timeText = timeStamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                const reactions = reactionStateRef.current[messageId] || {};

                return (
                    <div className={`chat-message-layout${isOwn ? ' is-own' : ''}`}>
                        {!isOwn && (
                            <div className="chat-avatar-wrapper">
                                <img className="chat-message-avatar" src={author.avatarUrl || ''} alt={author.user} />
                                <span className={`chat-avatar-status ${author.id === michale.id ? 'online' : 'busy'}`}></span>
                            </div>
                        )}
                        <div className="chat-message-main">
                            <div className="chat-message-meta">
                                {!isOwn && <span className="chat-message-author">{author.user}</span>}
                                <span className="chat-message-time">{timeText}</span>
                            </div>
                            <div className="chat-message-bubble">
                                <div className="chat-message-text">{message.text}</div>
                                <div className="chat-reaction-bar" data-message-id={messageId}>
                                    {Object.entries(reactions).map(([emoji, { count, mine }]) => (
                                        <button key={emoji} type="button" className={`chat-reaction-chip${mine ? ' e-pressed' : ''}`}
                                            data-emoji={emoji} aria-pressed={mine}
                                            aria-label={`${emoji}, ${count} reactions${mine ? ', you reacted' : ''}`}
                                            onClick={() => toggleReaction(messageId, emoji)}>
                                            <span className="chat-reaction-emoji">{emoji}</span>
                                            <span className="chat-reaction-count">{count}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            },
            footerTemplate: (): React.ReactElement => (
                <div className="chat-custom-footer">
                    <button id="chat-composer-emoji" className="chat-composer-emoji e-btn" type="button" aria-label="Insert emoji"></button>
                    <textarea id="chat-composer-input" className="chat-composer-input e-input" rows={1} placeholder="Type a message" aria-label="Type a message"></textarea>
                    <button id="chat-composer-send" className="e-btn e-primary chat-composer-send" type="button" aria-label="Send message">
                        <span className="e-icons e-send"></span>
                    </button>
                </div>
            )
        };
    }

    React.useEffect(() => {
        updateSampleSection();
        const container = containerRef.current;
        if (!container) {
            return;
        }

        const initializeChat = (): (() => void) | undefined => {
            const chatElement = getChatElement();
            const input = getInput();
            const sendButton = chatElement?.querySelector('#chat-composer-send') as HTMLButtonElement | null;
            const composerButton = chatElement?.querySelector('#chat-composer-emoji') as HTMLElement | null;

            if (!chatElement || !input || !sendButton || !composerButton) {
                return;
            }

            const handleKeyDown = (event: KeyboardEvent): void => {
                if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                }
            };

            input.addEventListener('click', saveSelection);
            input.addEventListener('keyup', saveSelection);
            input.addEventListener('select', saveSelection);
            input.addEventListener('input', saveSelection);
            input.addEventListener('blur', saveSelection);
            input.addEventListener('keydown', handleKeyDown);
            sendButton.addEventListener('click', sendMessage);
            setComposerHost(composerButton);

            return (): void => {
                input.removeEventListener('click', saveSelection);
                input.removeEventListener('keyup', saveSelection);
                input.removeEventListener('select', saveSelection);
                input.removeEventListener('input', saveSelection);
                input.removeEventListener('blur', saveSelection);
                input.removeEventListener('keydown', handleKeyDown);
                sendButton.removeEventListener('click', sendMessage);
            };
        };

        let cleanup: (() => void) | undefined;
        const observer = new MutationObserver(() => {
            if (!cleanup) {
                cleanup = initializeChat();
                if (cleanup) {
                    observer.disconnect();
                }
            }
        });

        observer.observe(container, { childList: true, subtree: true });
        cleanup = initializeChat();
        if (cleanup) {
            observer.disconnect();
        }

        return (): void => {
            observer.disconnect();
            cleanup?.();
        };
    }, []);

    const config = configRef.current;

    return (
        <div className="control-section">
            <div className="chat-ui-reactions-section" ref={containerRef}>
                <ChatUIComponent id="chat-ui-reactions" ref={chatRef} user={currentUser} messages={messagesRef.current}
                    headerText="Design Community" showTimeStamp={true} messageToolbarSettings={config.toolbarSettings}
                    messageTemplate={config.messageTemplate} footerTemplate={config.footerTemplate}></ChatUIComponent>
            </div>
            {composerHost && ReactDOM.createPortal(
                <EmojiPickerComponent enablePersistence={true} select={onComposerSelect} close={onComposerClose}></EmojiPickerComponent>,
                composerHost)}
            {ReactDOM.createPortal(
                <div className="chat-reaction-picker-anchor" ref={anchorRef}>
                    <EmojiPickerComponent ref={reactionPickerRef} showButton={false} enableSearch={false} showRecent={false}
                        popupWidth={260} popupHeight={250} select={onReactionSelect}></EmojiPickerComponent>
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
};

export default ChatUI;