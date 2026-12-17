import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, PageSettingsModel, Inject, Sort, Group, GroupSettingsModel, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { bankingPortfolioData } from './data';
import { SampleBase } from '../common/sample-base';

export class ExpandGroupByLevel extends SampleBase<{}, {}> {
    public filterSettings: FilterSettingsModel = { type: 'CheckBox' };
    public pageSettings: PageSettingsModel = { pageSize: 20 };
    public groupSettings: GroupSettingsModel = { defaultExpanded: 1, columns: ['state', 'portfolioType'] };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent dataSource={bankingPortfolioData} height={400} allowPaging={true} pageSettings={this.pageSettings} allowFiltering={true} filterSettings={this.filterSettings} allowSorting={true} allowGrouping={true} groupSettings={this.groupSettings}>
                        <ColumnsDirective>
                            <ColumnDirective field="accountId" headerText="Account ID" width="150" isPrimaryKey={true} />
                            <ColumnDirective field="fullName" headerText="Full Name" width="180" />
                            <ColumnDirective field="state" headerText="State" width="160" />
                            <ColumnDirective field="portfolioType" headerText="Portfolio Type" width="160" />
                            <ColumnDirective field="balanceUsd" headerText="Balance (USD)" width="150" format="C2" textAlign="Right" />
                            <ColumnDirective field="ytdReturnPct" headerText="YTD Return (%)" width="150" format="P2" textAlign="Right" />
                            <ColumnDirective field="riskLevel" headerText="Risk Level" width="130" />
                        </ColumnsDirective>
                        <Inject services={[Page, Sort, Group, Filter]} />
                    </GridComponent>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Data Grid Expand Group by Level feature. It expands grouped records to a specified level, improving data visibility and enabling easier navigation through hierarchical data.</p>
                </div>
                <div id="description">
                    <p>The Data Grid groups records by "State" and "PortfolioType" using the <code><a target="_blank" className="code" href="https://ej2.syncfusion.com/react/documentation/api/grid/groupSettings#columns">groupSettings.columns</a></code> property. In this sample, only the first grouping level is expanded by default through the <code><a target="_blank" className="code" href="https://ej2.syncfusion.com/react/documentation/api/grid/groupSettings#defaultexpanded">groupSettings.defaultExpanded</a></code> property, while the child groups remain collapsed.</p>
                    <p style={{ fontWeight: 500 }}><strong>Injecting Module:</strong></p>
                    <p>
                       Features of the Data Grid component are organized into individual, feature-specific modules. To use grouping functionality, inject the required modules <code>Group</code> into the <code>services</code>.
                    </p>
                    <p>
                    More information on the grouping feature configuration can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/grid/groupSettings/"> documentation section</a>.
                   </p>
        <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our 
            <a target="_blank"
              href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
                </div>
            </div>
        )
    }
}