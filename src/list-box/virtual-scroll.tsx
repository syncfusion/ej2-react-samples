/**
 * ListBox Virtualization Sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ListBoxComponent, Inject, VirtualScroll } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from '../common/sample-base';
import './virtual-scroll.css';

const firstNames: string[] = [
    'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
    'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
    'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
    'Liam', 'Ella', 'Mason'
];

const lastNames: string[] = [
    'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
    'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
    'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
    'Allen', 'Young', 'King', 'Scott'
];

export class Virtualization extends SampleBase<{}, {}> {
    // define the array of employee records
    public records: { [key: string]: Object }[] = [];
    // maps the appropriate column to fields property
    public fields: { [key: string]: string } = { text: 'text', value: 'id' };

    constructor(props: {}) {
        super(props);
        for (let i: number = 1; i <= 150; i++) {
            this.records.push({
                id: 'emp' + i,
                text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
            });
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='listbox-virtual-content'>
                        <ListBoxComponent dataSource={this.records} fields={this.fields} enableVirtualization={true} height='300px'>
                            <Inject services={[VirtualScroll]} />
                        </ListBoxComponent>
                    </div>
                </div>
                <div id='action-description'>
                    <p>This example demonstrates the virtualization support of the ListBox. The ListBox contains a large number of employee records; however, only the items that fit the ListBox height are rendered, and the remaining items are loaded while scrolling.</p>
                </div>
                <div id='description'>
                    <p>The <code>ListBox</code> component supports virtualization, which improves UI performance for large amounts of data. To enable virtualization, set the <code>enableVirtualization</code> property to true and specify the <code>height</code> property. When virtualization is enabled, the ListBox doesn't render the entire data source on initial rendering. It loads only the number of items that fit the ListBox height, and the remaining items are loaded while scrolling.</p>
                    <p>To use the virtualization feature in the ListBox, the <code>VirtualScroll</code> module has to be injected at the application level.</p>
                </div>
            </div>
        );
    }
}
