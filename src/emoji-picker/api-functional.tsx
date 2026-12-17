import * as React from 'react';
import { closest } from '@syncfusion/ej2-base';
import { EmojiPickerComponent, EmojiSearchEventArgs, EmojiSelectEventArgs, EmojiPickerBeforeOpenCloseEventArgs } from '@syncfusion/ej2-react-emoji-picker';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { updateSampleSection } from '../common/sample-base';
import './api.css';

const iconOptions: string[] = ['Smile', 'Heart', 'Star'];

interface LogEntry { id: number; name: string; description: string; detail?: string; time: string; }

let entryId: number = 0;

const Api = () => {
    const pickerRef = React.useRef<EmojiPickerComponent>(null);
    const [events, setEvents] = React.useState<LogEntry[]>([]);
    const [selection, setSelection] = React.useState<string>('No emoji selected yet');
    const [destroyed, setDestroyed] = React.useState<boolean>(false);
    const [enableSearch, setEnableSearch] = React.useState<boolean>(true);
    const [showRecent, setShowRecent] = React.useState<boolean>(true);
    const [disabled, setDisabled] = React.useState<boolean>(false);
    const [enableRtl, setEnableRtl] = React.useState<boolean>(false);
    const [enablePersistence, setEnablePersistence] = React.useState<boolean>(false);
    const [iconCss, setIconCss] = React.useState<string>('e-icons e-emoji');
    const [popupWidth, setPopupWidth] = React.useState<string>('auto');
    const [popupHeight, setPopupHeight] = React.useState<string>('auto');

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    // Event logging
    const logEvent = (name: string, description: string, detail?: string): void => {
        const entry: LogEntry = { id: entryId++, name: name, description: description, detail: detail, time: new Date().toLocaleTimeString() };
        setEvents((previous: LogEntry[]) => [entry].concat(previous).slice(0, 20));
    };

    const callMethod = (method: string): void => {
        if (destroyed) {
            return;
        }
        logEvent(method, 'action is called');
        const picker: any = pickerRef.current;
        picker[method]();
        logEvent(method, 'action is completed');
    };

    const toggleLifecycle = (): void => {
        if (destroyed) {
            setDestroyed(false);
            logEvent('create', 'action is completed');
        } else {
            logEvent('destroy', 'action is called');
            setDestroyed(true);
            logEvent('destroy', 'action is completed');
        }
    };

    const checkboxes: Array<{ id: string, label: string, value: boolean, set: (value: boolean) => void }> = [
        { id: 'enableSearch', label: 'Enable search', value: enableSearch, set: setEnableSearch },
        { id: 'showRecent', label: 'Show recent', value: showRecent, set: setShowRecent },
        { id: 'disabled', label: 'Disabled', value: disabled, set: setDisabled },
        { id: 'enableRtl', label: 'Right to left', value: enableRtl, set: setEnableRtl },
        { id: 'enablePersistence', label: 'Persistence', value: enablePersistence, set: setEnablePersistence }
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
                            {!destroyed && <EmojiPickerComponent id="api-picker" ref={pickerRef} aria-label="Choose an emoji"
                                enableSearch={enableSearch} showRecent={showRecent} disabled={disabled} enableRtl={enableRtl}
                                enablePersistence={enablePersistence} iconCss={iconCss} popupWidth={popupWidth}
                                popupHeight={popupHeight}
                                created={() => logEvent('created', 'event is called')}
                                beforeOpen={() => logEvent('beforeOpen', 'event is called')}
                                open={() => logEvent('open', 'event is called')}
                                search={(args: EmojiSearchEventArgs) => logEvent('search', 'event is called', '"' + args.query + '", ' + args.items.length + ' results')}
                                select={(args: EmojiSelectEventArgs) => {
                                    setSelection(args.item.value + ' ' + args.item.name);
                                    logEvent('select', 'event is called', args.item.value + ', ' + args.item.name + ', source: ' + args.source);
                                }}
                                beforeClose={(args: EmojiPickerBeforeOpenCloseEventArgs) => {
                                    const target: EventTarget = args.event && args.event.target;
                                    args.cancel = target instanceof Element && !!closest(target, '.api-sidebar');
                                    logEvent('beforeClose', 'event is called');
                                }}
                                close={() => logEvent('close', 'event is called')}
                                destroyed={() => logEvent('destroyed', 'event is called')}></EmojiPickerComponent>}
                            <p id="api-selection" aria-live="polite">{selection}</p>
                        </div>
                    </section>
                    <section className="api-event-log">
                        <div className="api-log-heading">
                            <div>
                                <h4>Event log</h4>
                                <p className="api-hint">Latest 20 entries</p>
                            </div>
                            <button id="api-clear" type="button" className="e-btn e-primary" onClick={() => setEvents([])}>Clear</button>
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
                                change={(args: { value: string }) => setIconCss(args.value === 'Heart' ? 'e-icons e-heart' : args.value === 'Star' ? 'e-icons e-star' : 'e-icons e-emoji')}></DropDownListComponent>
                        </div>
                        <div className="api-property">
                            <label htmlFor="api-popupWidth">Popup width (px)</label>
                            <NumericTextBoxComponent id="api-popupWidth" min={240} max={480} format="n0" decimals={0} validateDecimalOnType={true}
                                placeholder="auto" showClearButton={true}
                                change={(args: { value: number }) => setPopupWidth(args.value == null ? 'auto' : args.value + 'px')}></NumericTextBoxComponent>
                        </div>
                        <div className="api-property">
                            <label htmlFor="api-popupHeight">Popup height (px)</label>
                            <NumericTextBoxComponent id="api-popupHeight" min={200} max={400} format="n0" decimals={0} validateDecimalOnType={true}
                                placeholder="auto" showClearButton={true}
                                change={(args: { value: number }) => setPopupHeight(args.value == null ? 'auto' : args.value + 'px')}></NumericTextBoxComponent>
                        </div>
                    </section>
                    <section className="api-methods-section">
                        <h3>Methods</h3>
                        <div className="api-methods">
                            <button id="api-show" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => callMethod('show')}>Show</button>
                            <button id="api-hide" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => callMethod('hide')}>Hide</button>
                            <button id="api-toggle" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => callMethod('toggle')}>Toggle</button>
                            <button id="api-focusIn" type="button" className="e-btn e-primary" disabled={destroyed} onClick={() => callMethod('focusIn')}>Focus in</button>
                            <button id="api-lifecycle" type="button" className="e-btn e-primary" onClick={toggleLifecycle}>{destroyed ? 'Re-create' : 'Destroy'}</button>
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
};
export default Api;
