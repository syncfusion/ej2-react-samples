import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import { NumericTextBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import './search-navigation-style.css';

export class SearchNavigation extends SampleBase<{}, { searchDelay: number }> {
    constructor(props: {}) {
        super(props);
        this.state = { searchDelay: 200 };
    }

    private onDelayChange = (args: ChangeEventArgs): void => {
        this.setState({ searchDelay: args.value as number });
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section row'>
                    <div className='col-lg-8'>
                        <div className='datepicker-control-section'>
                            <DatePickerComponent placeholder='Type a date to navigate' format='M/d/yyyy' enableSearchNavigation={true} searchNavigationDelay={this.state.searchDelay}></DatePickerComponent>
                            <div id='searchStatus' className='searchStatus' aria-live='polite'>For example: 12/25/2026</div>
                        </div>
                    </div>
                    <div className='col-lg-4 property-section'>
                        <div className='property-panel-header'>Properties</div>
                        <div>
                            <label className='example-label' htmlFor='searchDelay'>Search navigation delay (ms)</label>
                            <NumericTextBoxComponent id='searchDelay' value={200} min={0} step={100} format='###.## ms' change={this.onDelayChange}></NumericTextBoxComponent>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the search navigation feature in the DatePicker. Type a complete date in the input, and the popup opens and navigates to that date without changing the selected value. Use the properties panel to change the delay before the calendar navigates.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The DatePicker has an <code>enableSearchNavigation</code> property. When it is enabled, the calendar follows the date typed in the input. Use <code>searchNavigationDelay</code> to set the delay, in milliseconds, between the last keystroke and the navigation. Navigation only moves the calendar view and highlights the date; the value is committed when you press Enter or select a date. The <code>searchNavigating</code> event triggers before the calendar navigates and can cancel it, and the <code>searchNavigated</code> event triggers after it navigates.
                    </p>
                </div>
            </div>
        )
    }
}
