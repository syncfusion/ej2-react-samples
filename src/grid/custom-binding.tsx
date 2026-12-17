import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { Grid, GridComponent, ColumnsDirective, ColumnDirective, Page, Group, Sorts, DataResult, Sort, Inject, DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import { orderDetails } from './data';
import { SampleBase } from '../common/sample-base';
import { Ajax } from '@syncfusion/ej2-base';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';


export class CustomBinding extends SampleBase<{}, {}> {
  public orderService: OrderService = new OrderService();
  private grid: Grid;
  public data;
  public enableCache: boolean = false;
  public cacheLimit: number = 5;
  rendereComplete() {
    let state = { skip: 0, take: 10 };
    this.dataStateChange(state);
  }
  public dataStateChange(state : DataStateChangeEventArgs) {
    this.orderService.execute(state).then(( gridData ) => {this.grid.dataSource = gridData} );
  }
  public onCacheChanged(args: any) {
    this.enableCache = args.checked;
  }
  public onCacheLimitChanged(args: any) {
    this.cacheLimit = args.value;
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div id="export-cache-container" style={{ display: 'flex', alignItems: 'center', marginBottom: '7px' }}>
            <label htmlFor="enablecache" style={{ fontSize: '15px', marginRight: '8px' }}>Enable Cache</label>
            <SwitchComponent id="enablecache" checked={this.enableCache} change={this.onCacheChanged.bind(this)}></SwitchComponent>
            <label htmlFor="cachelimit" style={{ fontSize: '15px', margin: '0 8px 0 20px' }}>Cache Limit</label>
            <NumericTextBoxComponent id="cachelimit" value={this.cacheLimit} decimals={0} format="n0" change={this.onCacheLimitChanged.bind(this)} width="150px"></NumericTextBoxComponent>
          </div>
          <GridComponent dataSource={this.data} ref={g => this.grid = g} allowPaging={true} allowSorting={true} pageSettings={{ pageCount: 4, pageSize: 10 }} allowGrouping={true} dataStateChange={this.dataStateChange.bind(this)} enableCache={this.enableCache} cacheLimit={this.cacheLimit}>
            <ColumnsDirective>
              <ColumnDirective field='OrderID' headerText='Order ID' width='120' allowGrouping={false}></ColumnDirective>
              <ColumnDirective field='CustomerID' headerText='Customer Name' width='150'></ColumnDirective>
              <ColumnDirective field='ShipName' headerText='Ship Name' width='120' />
              <ColumnDirective field='ShipCity' headerText='Ship City' width='150'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Page, Group, Sort]} />
          </GridComponent>
        </div>
        <div id="action-description">
          <p>This sample demonstrates remote custom data binding using AJAX. Paging, sorting, and grouping operations fetch data from an external service, while caching improves performance by storing previously retrieved responses.</p>
        </div>
        <div id="description">
        <p>
            Data Grid can be bound with data from external API.
            In this demo, the external data communication is done using AJAX and the grid is resolved with the response data. 
            When performing grid actions such as paging, sorting and grouping etc. 
            the <code>dataStateChange</code> event will be triggered and we need perform the request and assign the new grid data. 
        </p>
        <p>
          The Data Grid provides an option to prevent repeated requests by enabling the <code>enableCache</code> property.
          The <code>cacheLimit</code> property specifies the maximum number of responses to keep in the cache.
          More information about custom binding with caching can be found in this <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/grid/data-binding/remote-data#custom-binding-with-caching"> documentation section</a>.
        </p>
        <p>
            In this demo, simply select the paging and click the column header to sort a column, multiple sorting is also enabled.
            To group a specify column, drag and drop the column in the group drop area.
            To enable paging, sorting and grouping, set the <code><a target="_blank" className="code"
            href="https://ej2.syncfusion.com/react/documentation/api/grid/#allowpaging">
            allowPaging
            </a></code> , <code><a target="_blank" className="code"
            href="https://ej2.syncfusion.com/react/documentation/api/grid/#allowsorting">
            allowSorting </a></code> and <code><a target="_blank" className="code"
            href="https://ej2.syncfusion.com/react/documentation/api/grid/#allowgrouping">
            allowGrouping</a></code> as true.
        </p>
        <p style={{ fontWeight: 500 }}><strong>Injecting Module:</strong></p>
        <p>
            Grid component features are segregated into individual feature-wise modules. To use the paging ,sorting and grouping features,
            inject the <code>Page</code>, <code>Sort</code> and <code>Group</code> respectively into the 
            <code>services</code>.
        </p>
        <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our 
            <a target="_blank"
              href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
    </div>
      </div>
    )
  }
}
export class OrderService {

  public ajax: Ajax = new Ajax({
      type: 'GET', mode: true,
      onFailure: (e: Error) => { return false; }
  });

  private BASE_URL: string = 'https://services.odata.org/V4/Northwind/Northwind.svc/Orders';

  public execute(state: DataStateChangeEventArgs): Promise<DataResult> {
      return this.getData(state);
  }

  private getData(state: DataStateChangeEventArgs): Promise<DataResult> {
      const pageQuery = `$skip=${state.skip}&$top=${state.take}`;
      let sortQuery: string = '';

      if ((state.sorted || []).length) {
          sortQuery = `&$orderby=` + (state).sorted.map((obj: Sorts) => {
              return obj.direction === 'descending' ? `${obj.name} desc` : obj.name;
          }).reverse().join(',');
      }

      this.ajax.url = `${this.BASE_URL}?${pageQuery}${sortQuery}&$count=true`;

      return this.ajax.send().then((response: any) => {
          let data: any = JSON.parse(response);
          return { result: data['value'], count: parseInt(data['@odata.count'], 10) };
      });
  }
}