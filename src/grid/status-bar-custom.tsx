import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Filter, Inject, Sort, Selection, StatusBar,
    FilterSettingsModel, SelectionSettingsModel, StatusBarSettingsModel
} from '@syncfusion/ej2-react-grids';
import { Button } from '@syncfusion/ej2-buttons';
import { marketStockData } from './data';
import { SampleBase } from '../common/sample-base';
import './status-custom.css';

function createStatusPanel(label: string, className: string, count: number): HTMLElement {
    const panel: HTMLDivElement = document.createElement('div');
    panel.className = `market-summary-panel ${className}`;

    const panelLabel: HTMLSpanElement = document.createElement('span');
    panelLabel.className = 'panel-label';
    panelLabel.textContent = `${label}:`;

    const panelValue: HTMLSpanElement = document.createElement('span');
    panelValue.className = 'panel-value';
    panelValue.textContent = `${count} Records`;

    panel.appendChild(panelLabel);
    panel.appendChild(panelValue);
    return panel;
}

export class StatusBarSample extends SampleBase<{}, {}> {
    private eventLog: HTMLDivElement | null = null;
    public filterSettings: FilterSettingsModel = { type: 'Excel' };
    public selectionSettings: SelectionSettingsModel = { mode: 'Row', type: 'Multiple' };

    private totalRecordsTemplate = (context: { totalCount: number }): HTMLElement =>
        createStatusPanel('Total Data Count', 'market-summary', context.totalCount);

    private filteredRecordsTemplate = (context: { filteredCount: number }): HTMLElement =>
        createStatusPanel('Filtered Records', 'filtered-records', context.filteredCount);

    private selectedRecordsTemplate = (context: { selectedCount: number }): HTMLElement => {
        const panel: HTMLDivElement = document.createElement('div');
        panel.className = 'market-summary-panel selected-records';

        const panelLabel: HTMLSpanElement = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = 'Selected Records:';
        panel.appendChild(panelLabel);

        const buttonElement: HTMLButtonElement = document.createElement('button');
        const selectedRowsButton: Button = new Button({
            content: 'Click Me',
            cssClass: 'selected-rows-button'
        });
        selectedRowsButton.appendTo(buttonElement);
        buttonElement.onclick = () => {
            const message: string = `Selected Row Count: ${context.selectedCount}`;
            console.log(message);

            if (this.eventLog) {
                const eventMessage: HTMLDivElement = document.createElement('div');
                eventMessage.className = 'console-message';
                eventMessage.textContent = message;
                const separator: HTMLHRElement = document.createElement('hr');
                this.eventLog.insertBefore(eventMessage, this.eventLog.firstChild);
                this.eventLog.insertBefore(separator, eventMessage.nextSibling);
            }
        };
        panel.appendChild(buttonElement);
        return panel;
    };

    public statusBarSettings: StatusBarSettingsModel = {
        items: [
            { key: 'totalCount', type: 'Custom', position: 'Left', statusPanelParams: { template: this.totalRecordsTemplate } },
            { key: 'filteredCount', type: 'Custom', position: 'Right', statusPanelParams: { template: this.filteredRecordsTemplate } },
            { key: 'selectedCount', type: 'Custom', position: 'Right', statusPanelParams: { template: this.selectedRecordsTemplate } }
        ]
    };

    private clearLog = (): void => {
        if (this.eventLog) {
            this.eventLog.textContent = '';
        }
    };

    render() {
        return (
            <div id='status-bar-custom' className='control-pane'>
                <div className='control-section'>
                        <GridComponent dataSource={marketStockData} height='350px' allowFiltering={true} filterSettings={this.filterSettings}
                            allowSorting={true} allowSelection={true} selectionSettings={this.selectionSettings}
                            enableStatusBar={true} statusBarSettings={this.statusBarSettings}>
                            <ColumnsDirective>
                                <ColumnDirective type='checkbox' width='50'></ColumnDirective>
                                <ColumnDirective field='StockId' headerText='Stock ID' isPrimaryKey={true} width='100'></ColumnDirective>
                                <ColumnDirective field='Symbol' headerText='Symbol' width='100'></ColumnDirective>
                                <ColumnDirective field='CompanyName' headerText='Company' width='180'></ColumnDirective>
                                <ColumnDirective field='Country' headerText='Country' width='120'></ColumnDirective>
                                <ColumnDirective field='Price' headerText='Price' format='C2' textAlign='Right' width='90'></ColumnDirective>
                                <ColumnDirective field='Volume' headerText='Volume' format='N0' textAlign='Right' width='100'></ColumnDirective>
                            </ColumnsDirective>
                            <Inject services={[Filter, Sort, Selection, StatusBar]} />
                        </GridComponent>
                </div>
                <div className='property-section'>
                    <div className='console-header'>
                        <h3>Console</h3>
                        <ButtonComponent id='clear' onClick={this.clearLog}>Clear</ButtonComponent>
                    </div>
                    <div className='console-output'>
                        <div id='EventLog' ref={element => this.eventLog = element} style={{ wordBreak: 'normal' }}></div>
                    </div>
                </div>
                <div id='action-description'>
                    <p>This sample demonstrates custom status bar panels. Users can provide their own custom status bar panels to display application-specific information and actions.</p>
                </div>
                <div id='description'>
                    <p>
                        Status Bar supports custom panels through the <code>statusBarSettings.items</code> and defines their content using custom templates in <code>statusPanelParams</code>.
                        In this sample, custom templates display "Total Data Count", "Filtered Records", and a button that logs the currently selected row count.
                    </p>
                    <p>
                        More information on the status bar can be found in this <a target='_blank' href='https://help.syncfusion.com/react/documentation/grid/status-bar'>documentation section</a>.
                    </p>
                    <p>
                        Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
                        <a target='_blank' href='https://www.syncfusion.com/react-components/react-data-grid'> React Data Grid component</a> page.
                    </p>
                </div>
            </div>
        );
    }
}
