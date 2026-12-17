import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Find, Toolbar, Sort, Inject } from '@syncfusion/ej2-react-grids';
import { projectData } from './data';
import { SampleBase } from '../common/sample-base';

export class FindHighlight extends SampleBase<{}, {}> {
    public toolbarOptions: string[] = ['Find'];
    public findSettings: Object = { key: 'Design', caseSensitive: false };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent dataSource={projectData} height={400} toolbar={this.toolbarOptions} findSettings={this.findSettings} allowSorting={true}>
                        <ColumnsDirective>
                            <ColumnDirective field='projectId' headerText='Project ID' width={130} textAlign='Right' />
                            <ColumnDirective field='project' headerText='Project' width={180} />
                            <ColumnDirective field='team' headerText='Team' width={180} />
                            <ColumnDirective field='stage' headerText='Stage' width={140} />
                            <ColumnDirective field='latestUpdate' headerText='Latest Update' width={240} />
                            <ColumnDirective field='owner' headerText='Owner' width={150} />
                        </ColumnsDirective>
                        <Inject services={[Find, Toolbar, Sort]} />
                    </GridComponent>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates the Data Grid find and highlight feature. It enables efficient searching and highlights matching values across multiple columns, improving data visibility and navigation within the grid.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The Data Grid provides a built-in find and highlight feature that helps users quickly locate relevant information within displayed records. This demo demonstrates
                        how the toolbar's <code>Find</code> option integrates with the <code><a target='_blank' className='code' href='https://ej2.syncfusion.com/react/documentation/api/grid/find'>find</a></code> method,
                        allowing users to search for matching content and automatically highlight the results for improved visibility.
                    </p>
                    <p style={{ fontWeight: 500 }}><strong>Injecting Module:</strong></p>
                    <p>
                        Data Grid features are organized as individual modules to optimize application size and performance. To enable the toolbar-based <code>Find</code> feature, inject both the <code>Toolbar</code> and <code>Find</code> modules into the Data Grid component.
                    </p>
                    <p>
                        More information on the find and highlight configuration can be found in this
                        <a target='_blank' href='https://help.syncfusion.com/grid-sdk/react/data-grid/find-and-highlight'> documentation section</a>.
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