import * as React from 'react';
import { ConversationManagerPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-conversation-manager.css';

function setup(): () => void {
    var HOUR = 3600000;
    var DAY = 24 * HOUR;
    var messages: any = {};
    var store: any[] = [
        { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
        { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
        { id: 'c3', title: 'Debug the login redirect', updatedAt: Date.now() - DAY, running: true },
        { id: 'c4', title: 'Weekly report draft', updatedAt: Date.now() - 3 * DAY },
        { id: 'c5', title: 'Recipe ideas for dinner', updatedAt: Date.now() - 12 * DAY },
        { id: 'c6', title: 'Branch: launch copy', updatedAt: Date.now() - 4 * HOUR, parentId: 'c1' },
        { id: 'c7', title: 'Old budget notes', updatedAt: Date.now() - 40 * DAY, archived: true }
    ];
    messages.c1 = ['Draft the launch checklist.', 'Fushimi Inari opens at dawn, so plan the trip around it.'];
    messages.c2 = ['# Trip to Japan', '- Visit Fushimi Inari at dawn to avoid the crowds.', '- Book the rail pass before you travel.', '- Plan the Kyoto and Tokyo days around the train times.'];
    var nextId = 8;
    var manager: any;

    function find(id: any): any {
        return store.filter(function (item) { return item.id === id; })[0];
    }

    function copyOf(item: any): any {
        var copy: any = {};
        Object.keys(item).forEach(function (key) { copy[key] = item[key]; });
        return copy;
    }

    function apply(ids: any, change: any) {
        store = store.map(function (item) {
            if (ids.indexOf(item.id) === -1) {
                return item;
            }
            var copy = copyOf(item);
            change(copy);
            copy.updatedAt = Date.now();
            return copy;
        });
        manager.conversations = store.slice();
    }

    function showChat(id: any) {
        var item = find(id);
        document.getElementById('title').textContent = item ? item.title : 'No conversation open';
        var chat = document.getElementById('chat');
        chat.textContent = '';
        if (!item) {
            chat.textContent = 'Select a conversation.';
            return;
        }
        var list: any = null;
        (messages[id] || ['(no messages yet)']).forEach(function (text) {
            var node: any;
            if (text.indexOf('- ') === 0) {
                if (!list) {
                    list = document.createElement('ul');
                    chat.appendChild(list);
                }
                node = document.createElement('li');
                node.textContent = text.substring(2);
                list.appendChild(node);
                return;
            }
            list = null;
            if (text.indexOf('# ') === 0) {
                node = document.createElement('h5');
                node.textContent = text.substring(2);
            } else {
                node = document.createElement('p');
                node.textContent = text;
            }
            chat.appendChild(node);
        });
    }

    function toMarkdown(items: any): string {
        return items.map(function (item) { return '# ' + item.title + '\n\n' + (messages[item.id] || []).join('\n\n'); }).join('\n\n---\n\n');
    }

    manager = new ConversationManagerPrimitive({
        conversations: store.slice(),
        activeId: 'c2',
        headerTitle: 'Contoso Copilot',
        navItems: [{ id: 'projects', text: 'Projects' }, { id: 'library', text: 'Library', badge: '3' }],
        footerItems: [{ id: 'account', text: 'User 1', description: 'Pro plan', avatarText: 'U1',
            menuItems: [{ id: 'settings', text: 'Settings' }, { id: 'sign-out', text: 'Sign out' }] }],
        select: function (args) {
            showChat(args.id);
        },
        create: function () {
            var id = 'c' + nextId++;
            store = [{ id: id, title: 'New chat', updatedAt: Date.now() }].concat(store);
            manager.conversations = store.slice();
            manager.activeId = id;
            showChat(id);
        },
        rename: function (args) {
            apply([args.id], function (item) { item.title = args.title; });
        },
        pin: function (args) {
            apply(args.ids, function (item) { item.pinned = !!args.pinned; });
        },
        archive: function (args) {
            apply(args.ids, function (item) { item.archived = true; });
        },
        restore: function (args) {
            if (args.source === 'Undo') {
                store = store.concat(args.items);
                manager.conversations = store.slice();
            } else {
                apply(args.ids, function (item) { item.archived = false; });
            }
        },
        delete: function (args) {
            store = store.filter(function (item) { return args.ids.indexOf(item.id) === -1; });
            manager.conversations = store.slice();
        },
        deleteCommit: function (args) {
            delete messages[args.ids[0]];
        },
        branch: function (args) {
            var source = find(args.ids[0]);
            var id = 'c' + nextId++;
            store = [{ id: id, title: 'Branch: ' + source.title, parentId: source.id, updatedAt: Date.now() }].concat(store);
            manager.conversations = store.slice();
        },
        search: function (args) {
            var query = args.query.toLowerCase();
            Object.keys(messages).forEach(function (id) {
                var hit = messages[id].filter(function (text) { return text.toLowerCase().indexOf(query) !== -1; })[0];
                if (hit) {
                    args.results.push({ id: id, snippet: hit });
                }
            });
        },
        import: function (args) {
            var list = args.json.conversations;
            if (!list || !list.length) {
                args.error = 'Missing "conversations" array';
                return;
            }
            store = store.concat(list.map(function (entry) {
                return { id: 'i' + nextId++, title: entry.title || 'Imported', updatedAt: Date.now() };
            }));
            manager.conversations = store.slice();
        },
        export: function (args) {
            args.content = args.format === 'Json' ? JSON.stringify({ conversations: args.items.map(function (item) {
                return { id: item.id, title: item.title, messages: messages[item.id] || [] };
            }) }, null, 2) : toMarkdown(args.items);
            args.fileName = args.ids.length === 1 ? args.ids[0] + (args.format === 'Json' ? '.json' : '.md') : '';
        }
    });
    manager.appendTo('#history');
    showChat('c2');

    // The application renders the button that opens the panel in its own header and calls toggle(true).
    var openButton = document.getElementById('open');
    var onOpen = function (): void { manager.toggle(true); };
    openButton.addEventListener('click', onOpen);

    return function (): void {
        openButton.removeEventListener('click', onOpen);
        manager.destroy();
    };
}

export class ConversationManager extends SampleBase<{}, {}> {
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
                    <div className="primitive-conversation-manager">
                        <div className="demo-shell" id="shell">
                            <div id="history"></div>
                            <div className="e-main-content">
                                <div className="demo-bar">
                                    <button type="button" className="e-btn" id="open" aria-controls="history">Chats</button>
                                    <strong id="title">No conversation open</strong>
                                </div>
                                <div className="demo-chat" id="chat" aria-live="polite">Select a conversation.</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Conversation Manager primitive, a chat history sidebar with search, pin, archive, delete, branch, import and export.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>ConversationManagerPrimitive</code> is a Sidebar that is docked on wide screens and opens over the content on narrow ones. The application owns the data: an in-memory store applies every <code>select</code>, <code>rename</code>, <code>pin</code>, <code>archive</code>, <code>restore</code>, <code>delete</code> (with undo), <code>branch</code>, <code>search</code>, <code>import</code> and <code>export</code> that the control reports. Use the Chats button to open the panel on a small screen.</p>
                </div>
            </div>
        );
    }
}
