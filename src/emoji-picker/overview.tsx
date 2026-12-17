import * as React from 'react';
import { EmojiPickerComponent, EmojiSelectEventArgs, EmojiPickerItemModel } from '@syncfusion/ej2-react-emoji-picker';
import { SampleBase } from '../common/sample-base';
import './overview.css';

function toCodePoints(value: string): string {
    let points: string[] = [];
    for (let i: number = 0; i < value.length; i++) {
        let code: number = value.charCodeAt(i);
        if (code >= 0xD800 && code <= 0xDBFF && i + 1 < value.length) {
            let next: number = value.charCodeAt(i + 1);
            if (next >= 0xDC00 && next <= 0xDFFF) {
                code = (code - 0xD800) * 0x400 + next - 0xDC00 + 0x10000;
                i++;
            }
        }
        let hex: string = code.toString(16).toUpperCase();
        while (hex.length < 4) {
            hex = '0' + hex;
        }
        points.push('U+' + hex);
    }
    return points.join(' ');
}

interface OverviewState { selected: { value: string, name: string, code: string, category: string }; }

export class Overview extends SampleBase<{}, OverviewState> {
    private pickerRef: React.RefObject<EmojiPickerComponent> = React.createRef<EmojiPickerComponent>();

    constructor(props: {}) {
        super(props);
        this.state = { selected: null };
    }

    componentDidMount(): void {
        // The component overwrites the host aria-label at render; reapply a meaningful label.
        if (this.pickerRef.current) {
            this.pickerRef.current.element.setAttribute('aria-label', 'Choose an emoji');
        }
    }

    private onSelect = (args: EmojiSelectEventArgs): void => {
        const item: EmojiPickerItemModel = args.item;
        this.setState({
            selected: {
                value: item.value,
                name: item.name,
                code: toCodePoints(item.value),
                category: item.groupBy ? item.groupBy : 'Category'
            }
        });
    };

    render() {
        return (
                <div className="col-lg-12 control-section">
                    <div id="overview-control">
                        <h3>Emoji Picker</h3>
                        <p>Pick an emoji from categories, search by name or keyword, and reuse recent ones.</p>
                        <div className="overview-card">
                            <div className="overview-picker-area">
                                <EmojiPickerComponent id="overview-picker" ref={this.pickerRef} select={this.onSelect}></EmojiPickerComponent>
                            </div>
                            <div className="overview-result" aria-live="polite">
                                <span id="overview-emoji" className={'overview-emoji' + (this.state.selected ? ' has-value' : '')}>{this.state.selected ? this.state.selected.value : ''}</span>
                                <div className="overview-details">
                                    <span id="overview-name" className="overview-name">{this.state.selected ? this.state.selected.name : 'No emoji selected yet'}</span>
                                    <span id="overview-code" className="overview-code">{this.state.selected ? this.state.selected.code : ''}</span>
                                    <span id="overview-category" className="overview-category">{this.state.selected ? this.state.selected.category : ''}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="action-description">
                        <p>This sample demonstrates the default Emoji Picker with built-in emoji categories, search functionality, and recently used emojis.</p>
                    </div>
                    <div id="description">
                        <ul>
                            <li>Displays the built-in emoji collection organized into seven categories.</li>
                            <li>Provides category navigation to browse emojis.</li>
                            <li>Supports searching emojis by name, keyword, or Unicode code point.</li>
                            <li>Displays the selected emoji's value, name, Unicode code points, and category.</li>
                            <li>Maintains a Recently Used category to access previously selected emojis.</li>
                            <li>Supports keyboard interaction, including Enter, Space, and Escape, with appropriate focus management.</li>
                        </ul>
                    </div>
                </div>
        );
    }
}
