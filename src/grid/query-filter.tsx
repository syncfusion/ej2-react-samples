import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject, Filter, Sort, Toolbar, QueryFilter, AdvancedFilter
} from '@syncfusion/ej2-react-grids';
import { orderRecordsData } from './data';
import { SampleBase } from '../common/sample-base';

export class QueryFiltering extends SampleBase<{}, {}> {
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section row'>
                    <GridComponent
                        dataSource={orderRecordsData}
                        allowSorting={true}
                        allowFiltering={true}
                        filterSettings={{ type: 'Excel' }}
                        allowQueryFilter={true}
                        allowAdvancedFiltering={true}
                        height={400}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='100' isPrimaryKey={true} textAlign='Right' />
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='130' />
                            <ColumnDirective field='Product' headerText='Product' width='115' />
                            <ColumnDirective field='Status' headerText='Status' width='120' />
                            <ColumnDirective field='OrderDate' headerText='Order Date' width='120' format='yMd' textAlign='Right' />
                            <ColumnDirective field='Amount' headerText='Amount' width='125' format='C2' textAlign='Right' />
                        </ColumnsDirective>
                        <Inject services={[Filter, Sort, Toolbar, QueryFilter, AdvancedFilter]} />
                    </GridComponent>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates the inline query filter feature in the grid. Use query expressions to refine the displayed data and efficiently locate information that matches specific criteria.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The inline query feature supports filtering records by defining conditions using column fields, operators, and
                        values. Multiple conditions can be combined with <code>AND</code> or <code>OR</code> and executed by pressing "Enter" or
                        selecting "Apply". Suggestions are provided for column fields and operators, and the "Builder" button opens a visual editor for
                        creating query conditions.
                    </p>
                    <p><strong>Injecting Module:</strong></p>
                    <p>
                        Data Grid features are organized as individual modules. The <code>QueryFilter</code> module enables the query row,
                        while the <code>AdvancedFilter</code> module provides the "Builder" button. Both modules are injected into
                        the Data Grid component in this sample.
                    </p>
                    <p>
                        More information on the filter configuration can be found in this
                        <a target='_blank' href='https://ej2.syncfusion.com/react/documentation/grid/filtering.html'> documentation section</a>.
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

export default QueryFiltering;