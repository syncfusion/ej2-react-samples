import * as React from 'react';
import { closest } from '@syncfusion/ej2-base';
import { EmojiPickerComponent, EmojiSearchEventArgs, EmojiSelectEventArgs, EmojiPickerBeforeOpenCloseEventArgs } from '@syncfusion/ej2-react-emoji-picker';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import './api.css';

const iconOptions: string[] = ['Smile', 'Heart', 'Star'];

interface LogEntry { id: number; name: string; description: string; detail?: string; time: string; }

let entryId: number = 0;

interface ApiState {
    events: LogEntry[];
    selection: string;
    destroyed: boolean;
    enableSearch: boolean;
    showRecent: boolean;
    disabled: boolean;
    enableRtl: boolean;
    enablePersistence: boolean;
    iconCss: string;
    popupWidth: string;
    popupHeight: string;
}

export class Api extends SampleBase<{}, ApiState> {
    private pickerRef: React.RefObject<EmojiPickerComponent> = React.createRef<EmojiPickerComponent>();

    constructor(props: {}) {
        super(props);
        this.state = {
            events: [],
            selection: 'No emoji selected yet',
            destroyed: false,
            enableSearch: true,
            showRecent: true,
            disabled: false,
            enableRtl: false,
            enablePersistence: false,
            iconCss: 'e-icons e-emoji',
            popupWidth: 'auto',
            popupHeight: 'auto'
        };
    }

    // Event logging
    private logEvent = (name: string, description: string, detail?: string): void => {
        const entry: LogEntry = { id: entryId++, name: name, description: description, detail: detail, time: new Date().toLocaleTimeString() };
        this.setState((previous: ApiState) => ({ events: [entry].concat(previous.events).slice(0, 20) }));
    };

    private callMethod = (method: string): void => {
        if (this.state.destroyed) {
            return;
        }
        this.logEvent(method, 'action is called');
        const picker: any = this.pickerRef.current;
        picker[method]();
        this.logEvent(method, 'action is completed');
    };

    private toggleLifecycle = (): void => {
        if (this.state.destroyed) {
            this.setState({ destroyed: false });
            this.logEvent('create', 'action is completed');
        } else {
            this.logEvent('destroy', 'action is called');
            this.setState({ destroyed: true });
            this.logEvent('destroy', 'action is completed');
        }
    };

    render() {
        const { events, selection, destroyed, enableSearch, showRecent, disabled, enableRtl, enablePersistence, iconCss, popupWidth, popupHeight } = this.state;
        const checkboxes: Array<{ id: string, label: string, value: boolean, set: (value: boolean) => void }> = [
            { id: 'enableSearch', label: 'Enable search', value: enableSearch, set: (value: boolean) => this.setState({ enableSearch: value }) },
            { id: 'showRecent', label: 'Show recent', value: showRecent, set: (value: boolean) => this.setState({ showRecent: value }) },
            { id: 'disabled', label: 'Disabled', value: disabled, set: (value: boolean) => this.setState({ disabled: value }) },
            { id: 'enableRtl', label: 'Right to left', value: enableRtl, set: (value: boolean) => this.setState({ enableRtl: value }) },
            { id: 'enablePersistence', label: 'Persistence', value: enablePersistence, set: (value: boolean) => this.setState({ enablePersistence: value }) }
        ];
        return (
            <div className="control-section" id="emoji-api">
                <div className="api-layout">
                    <div className="api-left-column">
                        <section className="api-preview">
                            <div className="api-preview-header">
                                <h3>Emoji Picker playground</h3>
                                <p>Open the picker, then adjust its properties to see the changes live.</p>
                            </div>
                            <div className="api-picker-actions">
                                {!destroyed && <EmojiPickerComponent id="api-picker" ref={this.pickerRef} aria-label="Choose an emoji"
                                    enableSearch={enableSearch} showRecent={showRecent} disabled={disabled} enableRtl={enableRtl}
                                    enablePersistence={enablePersistence} iconCss={iconCss} popupWidth={popupWidth}
                                    popupHeight={popupHeight}
                                    created={() => this.logEvent('created', 'event is called')}
                                    beforeOpen={() => this.logEvent('beforeOpen', 'event is called')}
                                    open={() => this.logEvent('open', 'event is called')}
                                    search={(args: EmojiSearchEventArgs) => this.logEvent('search', 'event is called', '"' + args.query + '", ' + args.items.length + ' results')}
                                    select={(args: EmojiSelectEventArgs) => {
                                        this.setState({ selection: args.item.value + ' ' + args.item.name });
                                        this.logEvent('select', 'event is called', args.item.value + ', ' + args.item.name + ', source: ' + args.source);
                                    }}
                                    beforeClose={(args: EmojiPickerBeforeOpenCloseEventArgs) => {
                                        const target: EventTarget = args.event && args.event.target;
                                        args.cancel = target instanceof Element && !!closest(target, '.api-sidebar');
                                        this.logEvent('beforeClose', 'event is called');
                                    }}
                                    close={() => this.logEvent('close', 'event is called')}
                                    destroyed={() => this.logEvent('destroyed', 'event is called')}></EmojiPickerComponent>}
                                <p id="api-selection" aria-live="polite">{selection}</p>
                            </div>
                        </section>
                        <section className="api-event-log">
                            <div className="api-log-heading">
                                <div>
                                    <h4>Event log</h4>
                                    <p className="api-hint">Latest 20 entries</p>
                                </div>
                                <button id="api-clear" type="button" className="e-btn e-primary" onClick={() => this.setState({ events: [] })}>Clear</button>
                            </div>
                            <ol id="api-events" aria-label="Picker events" aria-live="polite" aria-relevant="additions">
                                {events.map((entry: LogEntry) => (
                                    <li key={entry.id} title={entry.time}>
                                        <strong className="api-event-name">{entry.name}</strong>
                                        <span className="api-event-description">{' ' + entry.description}</span>
                                        {entry.detail ? <span className="api-event-detail">{' — ' + entry.detail}</span> : null}
                                    </li>
                                ))}
                            </ol>
                        </section>
                    </div>
                    <aside className="api-sidebar">
                        <section className="api-properties">
                            <h3>Properties</h3>
                            {checkboxes.map((box) => (
                                <div className="api-property" key={box.id}>
                                    <label htmlFor={'api-' + box.id}>{box.label}</label>
                                    <input id={'api-' + box.id} type="checkbox" checked={box.value} onChange={(e: React.ChangeEvent<HTMLInputElement>) => box.set(e.target.checked)} />
                                </div>
                            ))}
                            <div className="api-property">
                                <label htmlFor="api-icon">Icon</label>
                                <DropDownListComponent id="api-icon" cssClass="emoji-api-options" dataSource={iconOptions} value="Smile"
                                    change={(args: { value: string }) => this.setState({ iconCss: args.value === 'Heart' ? 'e-icons e-api-heart' : args.value === 'Star' ? 'e-icons e-api-star' : 'e-icons e-emoji' })}></DropDownListComponent>
                            </div>
                            <div className="api-property">
                                <label htmlFor="api-popupWidth">Popup width (px)</label>
                                <NumericTextBoxComponent id="api-popupWidth" min={240} max={480} format="n0" decimals={0} validateDecimalOnType={true}
                                    placeholder="auto" showClearButton={true}
                                    change={(args: { value: number }) => this.setState({ popupWidth: args.value == null ? 'auto' : args.value + 'px' })}></NumericTextBoxComponent>
                            </div>
                            <div className="api-property">
                                <label htmlFor="api-popupHeight">Popup height (px)</label>
                                <NumericTextBoxComponent id="api-popupHeight" min={200} max={400} format="n0" decimals={0} validateDecimalOnType={true}
                                    placeholder="auto" showClearButton={true}
                                    change={(args: { value: number }) => this.setState({ popupHeight: args.value == null ? 'auto' : args.value + 'px' })}></NumericTextBoxComponent>
                            </div>
                        </section>
                        <section className="api-methods-section">
                            <h3>Methods</h3>
                            <div className="api-methods">
                                <button id="api-show" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => this.callMethod('show')}>Show</button>
                                <button id="api-hide" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => this.callMethod('hide')}>Hide</button>
                                <button id="api-toggle" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => this.callMethod('toggle')}>Toggle</button>
                                <button id="api-focusIn" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => this.callMethod('focusIn')}>Focus in</button>
                                <button id="api-lifecycle" type="button" className="e-btn e-primary" onClick={this.toggleLifecycle}>{destroyed ? 'Re-create' : 'Destroy'}</button>
                            </div>
                        </section>
                    </aside>
                </div>
                <div id="action-description">
        <p>This sample demonstrates the Emoji Picker properties, methods, and events through an interactive playground with options to configure the component and monitor its events.</p>
    </div>

    <div id="description">
        <ul>
            <li>Demonstrates dynamic configuration of properties, including <code>enableSearch</code>, <code>showRecent</code>, <code>disabled</code>, <code>enableRtl</code>, and <code>enablePersistence</code>.</li>
            <li>Demonstrates trigger icon customization using <code>iconCss</code> and popup sizing using <code>popupWidth</code> and <code>popupHeight</code>.</li>
            <li>Demonstrates the <code>show()</code>, <code>hide()</code>, <code>toggle()</code>, and <code>focusIn()</code> methods.</li>
            <li>Provides options to destroy and recreate the Emoji Picker instance.</li>
            <li>Displays component lifecycle and interaction events, including <code>created</code>, <code>beforeOpen</code>, <code>open</code>, <code>search</code>, <code>select</code>, <code>beforeClose</code>, <code>close</code>, and <code>destroyed</code>.</li>
            <li>Displays selected emoji details and search query results in the event log.</li>
            <li>Maintains the latest 20 event entries and provides an option to clear the event log.</li>
        </ul>
    </div>
            </div>
        );
    }
}
