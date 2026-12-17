import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';
import { NumericTextBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-inputs';
import './search-navigation-style.css';

const SearchNavigation = () => {
    const [searchDelay, setSearchDelay] = useState<number>(200);

    useEffect(() => {
        updateSampleSection();
    }, [])

    const onDelayChange = (args: ChangeEventArgs): void => {
        setSearchDelay(args.value as number);
    };

    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <div className='col-lg-8'>
                    <div className='datetimepicker-control-section'>
                        <DateTimePickerComponent placeholder='Type a date to navigate' format='M/d/yyyy h:mm a' enableSearchNavigation={true} searchNavigationDelay={searchDelay}></DateTimePickerComponent>
                        <div id='searchStatus' className='searchStatus' aria-live='polite'>For example: 12/25/2026 10:30 AM</div>
                    </div>
                </div>
                <div className='col-lg-4 property-section'>
                    <div className='property-panel-header'>Properties</div>
                    <div>
                        <label className='example-label' htmlFor='searchDelay'>Search navigation delay (ms)</label>
                        <NumericTextBoxComponent id='searchDelay' value={200} min={0} step={100} format='###.## ms' change={onDelayChange}></NumericTextBoxComponent>
                    </div>
                </div>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates the search navigation feature in the DateTimePicker. Type a complete date in the input, and the popup opens and navigates to that date without changing the selected value. Use the properties panel to change the delay before the calendar navigates.
                </p>
            </div>
            <div id='description'>
                <p>
                    The DateTimePicker has an <code>enableSearchNavigation</code> property. When it is enabled, the calendar follows the date typed in the input. Use <code>searchNavigationDelay</code> to set the delay, in milliseconds, between the last keystroke and the navigation. Navigation only moves the calendar view and highlights the date; the value is committed when you press Enter or select a date. The <code>searchNavigating</code> event triggers before the calendar navigates and can cancel it, and the <code>searchNavigated</code> event triggers after it navigates. Only the date portion of the typed text is used to navigate; pick the time from the time list.
                </p>
            </div>
        </div>
    )
}
export default SearchNavigation;
