import * as ReactDOM from "react-dom";
import * as React from "react";
import {
  MultiSelectComponent,
  MultiSelectChangeEventArgs,
  DropDownListComponent
} from "@syncfusion/ej2-react-dropdowns";
import { TextBoxComponent, ChangedEventArgs } from '@syncfusion/ej2-react-inputs';
import { PDF417GeneratorComponent, TextPosition, Alignment } from "@syncfusion/ej2-react-barcode-generator";
import { PDF417ErrorCorrectionLevel, PDF417CompactionMode } from '@syncfusion/ej2-barcode-generator';
import { SampleBase } from "../common/sample-base";
import {
  NumericTextBoxComponent,
  ChangeEventArgs as NumericChangeEventArgs,
  ColorPickerComponent,
  ColorPickerEventArgs
} from "@syncfusion/ej2-react-inputs";
import { CheckBoxComponent, ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBoxChangeEventArgs } from "@syncfusion/ej2-grids";

interface Pdf417State {
  errorMessage: string;
  symbolInfo: string;
  rows: number;
  columns: number;
}

export class Pdf417 extends SampleBase<{}, Pdf417State> {
  public state: Pdf417State = {
    errorMessage: '',
    symbolInfo: '',
    rows: 31,
    columns: 4
  };

  rendereComplete() {
    let div: HTMLElement = (document.getElementsByClassName('sb-property-border')[0] as HTMLElement);
    refreshSymbolInfo = () => this.showSymbol();
    let input = document.getElementById("textbox_0");
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
      }
    });
    if (div) div.style.left = '63%';
    this.showSymbol();
  }

  private showSymbol() {
    const info = barcodeInstance.symbolInfo;
    if (!info) {
      return;
    }
    this.setState({
      errorMessage: '',
      symbolInfo: `${info.rows} rows x ${info.columns} columns, error correction level ${info.errorCorrectionLevel}.`
    });
  }

  private applyRowsAndColumns(rows: number, columns: number) {
    this.setState({ rows, columns });
    if (isNaN(rows) || isNaN(columns)) {
      return;
    }
    if (rows === 1 || rows === 2) {
      this.setState({
        errorMessage: 'The number of rows must be 0 (auto) or 3-90, and enough to hold the value.',
        symbolInfo: ''
      });
      return;
    }
    if (rows > 0 && columns > 0 && rows * columns > 928) {
      this.setState({
        errorMessage: 'Rows x columns must not exceed 928 codewords.',
        symbolInfo: ''
      });
      return;
    }
    barcodeInstance.rows = rows;
    barcodeInstance.columns = columns;
    this.showSymbol();
  }

  render() {
    return (
      <div className="control-pane">
        <style>{sample_css}</style>
        <div className="col-lg-8 control-section" style={{ width: "64%" }}>
        <div className="content-wrapper" style={{ width: "100%" ,height:"430px"}}>
            <div className='center'>
              <div className='centercontrol'>
                <PDF417GeneratorComponent
                  id="barcode"
                  ref={barcode => (barcodeInstance = barcode)}
                  width={"400px"}
                  displayText={{ text: 'Inventory Tag', visibility: true }}
                  invalid={(arg: { message: string }) => {
                    this.setState({ errorMessage: arg.message, symbolInfo: '' });
                  }}
                  height={"300px"}
                  mode='SVG'
                  type='PDF417'
                  value='INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE'
                  errorCorrectionLevel={PDF417ErrorCorrectionLevel.Auto}
                  compactionMode='Auto'
                  columns={0}
                  rows={0}
                ></PDF417GeneratorComponent>
                {this.state.errorMessage && (
                  <div className="errorMessage" role="alert" aria-live="polite">{this.state.errorMessage}</div>
                )}
                {this.state.symbolInfo && (
                  <div className="symbolInfo" role="status" aria-live="polite">{this.state.symbolInfo}</div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 property-section" style={{ paddingRight: "0px", minWidth:"36%" }} >
          <div className="property-panel-header">Properties</div>
          <div id="propertypanel" >
            <div className="property-section-content">
              <div className="row sb-child-row">
                <div className="col-xs-2 top left">
                  Value
                </div>
                <div className="col-xs-10 left">
                  <div id='barcodevaluediv'>
                    <TextBoxComponent
                      ref={value => (barcodeValueInstance = value)}
                      value='INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE'
                      id='textbox_0'
                      change={valueOnChange}
                    />
                  </div>
                </div>
                
              </div>
            </div>
            <div className="row sb-child-row">
              <div className="col-xs-3 top left">Rows</div>
              <div className="col-xs-3 left">
                <NumericTextBoxComponent
                  id="rows"
                  format={"###.##"}
                  value={this.state.rows}
                  step={1}
                  min={0}
                  max={90}
                  change={(args: NumericChangeEventArgs) => {
                    this.applyRowsAndColumns(args.value, this.state.columns);
                  }}
                />
              </div>
              <div className="col-xs-3 top left">Columns</div>
              <div className="col-xs-3 left">
                <NumericTextBoxComponent
                  id="columns"
                  format={"###.##"}
                  value={this.state.columns}
                  step={1}
                  min={0}
                  max={30}
                  change={(args: NumericChangeEventArgs) => {
                    this.applyRowsAndColumns(this.state.rows, args.value);
                  }}
                />
              </div>
            </div>
            <div className="row sb-child-row">
              <div>
                <div className="col-xs-2 top left">
                  Width
                    </div>
                <div className="col-xs-4 left">
                  <NumericTextBoxComponent
                    id="width"
                    enabled={true}
                    format={"###.##"}
                    value={400}
                    step={2}
                    min={350}
                    max={450}
                    change={barcodewidthChange}
                  />
                </div>
                <div className="col-xs-2 top left">
                  Height
                    </div>
                <div className="col-xs-4 left">
                  <NumericTextBoxComponent
                    id="height"
                    enabled={true}
                    format={"###.##"}
                    value={300}
                    step={2}
                    min={250}
                    max={350}
                    change={barcodeheightChange}
                  />
                </div>
              </div>
            </div>
            <div className="row sb-child-row">
              <div className="col-xs-4 top left">Size Mode</div>
              <div className="col-xs-8 left">
                <DropDownListComponent
                  id="sizeMode_pdf417"
                  width={"100%"}
                  value="Fit"
                  dataSource={sizeModeData}
                  fields={{ value: 'value', text: 'text' }}
                  change={sizeModeChange}
                />
              </div>
            </div>
            <div className="row sb-child-row">
              <div className="col-xs-4 top left">XDimension</div>
              <div className="col-xs-8 left">
                <NumericTextBoxComponent
                  id="xDimension_pdf417"
                  format={"###.##"}
                  value={2}
                  step={1}
                  min={1}
                  change={xDimensionChange}
                />
              </div>
            </div>
            <div className="row sb-child-row">
              <div className="col-xs-3 top left">Display Text</div>
              <div className="col-xs-9 left">
                <div style={{ paddingBottom: '8px' }}>
                  <TextBoxComponent
                    ref={instance => (barcodetextInstance = instance)}
                    id="displayText"
                    value='Inventory Tag'
                    change={displayTextChange}
                  />
                </div>
              </div>
            </div>
            <div className="row sb-child-row" style={{ marginTop: "20px" }}>
              <div className="col-xs-6 left">
                <div className="col-xs-12 left">
                  <CheckBoxComponent
                    id="textVisibility"
                    checked={true}
                    change={textVisibility}
                  />
                  <div style={{display:"inline-block", verticalAlign:"middle", paddingLeft:"4px"}}>Text Visibility</div>
                </div>
              </div>
              <div className="col-xs-6 left">
                <div className="col-xs-12 left" >
                  <CheckBoxComponent
                    id="isCompact"
                    checked={false}
                    change={isCompactChange}
                  />
                   <div style={{display:"inline-block", verticalAlign:"middle", paddingLeft:"4px"}}>Is Compact</div>
                </div>
              </div>

            </div>
            <div className="row sb-child-row">
              <div style={{ marginTop: "10px" }}>
                <div className="col-xs-3 top left" style={{marginTop: "5px"}}>BG Color</div>
                <div className="col-xs-3 left">
                  <ColorPickerComponent
                    id="bgColor"
                    value="#ffffff"
                    change={barCodeColorChange}
                  />
                </div>
                <div className="col-xs-3 top left" style={{marginTop: '5px'}}>Fore Color</div>
                <div className="col-xs-3 left">
                  <ColorPickerComponent
                    id="foreColor"
                    value="#000000"
                    change={foreColorChange}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="row sb-child-row">
            <div className="col-xs-6 top left">Error Correction Level</div>
            <div className="col-xs-6 left">
              <div style={{ paddingBottom: '8px' }}>
                <DropDownListComponent
                  id="errorCorrection"
                  popupWidth={150}
                  width={"100%"}
                  text='Auto'
                  index={0}
                  dataSource={errorCorrectionLevel}
                  fields={{ value: 'value', text: 'text' }}
                  change={errorCorrectionChange}
                />
              </div>
            </div>
          </div>
          <div className="row sb-child-row">
            <div className="col-xs-6 top left">Compaction Mode</div>
            <div className="col-xs-6 left">
              <div style={{ paddingBottom: '8px' }}>
                <DropDownListComponent
                  id="compactionMode"
                  popupWidth={150}
                  width={"100%"}
                  value='Auto'
                  index={0}
                  dataSource={compactionModeData}
                  fields={{ value: 'value', text: 'text' }}
                  change={compactionModeChange}
                />
              </div>
            </div>
          </div>
          <div className="row sb-child-row">
            <div className="col-xs-6 top left">Row Height Ratio</div>
            <div className="col-xs-6 left">
              <div style={{ paddingBottom: '8px' }}>
                <NumericTextBoxComponent
                  id="rowHeightRatio"
                  enabled={true}
                  format={"###.##"}
                  value={3}
                  step={1}
                  min={3}
                  max={10}
                  change={rowHeightRatioChange}
                />
              </div>
            </div>
          </div>
          <div className="row sb-child-row">
            <div className="col-xs-6 top barcode-panel-left">
                  <ButtonComponent id="downloadBtn"
                  onClick={()=>{
                    barcodeInstance.exportImage("PDF417", "PNG");
                  }}
                  >Download</ButtonComponent>
            </div>
          </div>
        </div>
        <div id="action-description">
          <p>
          This sample demonstrates how to generate a PDF417 barcode for an inventory tag. The barcode encodes item details such as the SKU, category, batch number, serial number, storage location, quantity, received date, and availability status.
          Invalid values and row/column combinations display an error below the barcode. Valid settings show the generated symbol dimensions.
          </p>
        </div>
        <div id="description">
          <p>
          Use the property panel to customize the barcode’s encoded value, dimensions, colors, error-correction level, compaction mode, row-height ratio, and display text. You can also show or hide the display text and enable or disable compact rendering to observe how each configuration affects the PDF417 barcode.
          </p>
        </div>
      </div>
    );
  }
}
const sample_css = ` 
.column-style {
  display: table;
  height: 35px;
  padding-right: 4px;
  padding-left: 0px;
  width: calc((100% - 12px) / 3);
}

.row {
  margin-left: 0px;
  margin-right: 0px;
}

.row-header {
  font-size: 15px;
  font-weight: 500;
}

.labelstyle {
  padding-top: 10px;
  float: left;
  padding-right: 10px
}

.propertystyle {
  padding-top: 22px;
  font-weight: 600;
  font-size: 15px;
}

.sb-child-row {
  margin-top: 8px;
}

.center {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  min-width: 280px;
  width: auto;
  border: 2px solid lightgray;
  min-height: 40%;
  padding-top: 35px;
}

.col-lg-4-property-section {
  width: 36%;
}

.rightProperty {
  margin-top: 10px;
  width: 16.66666667%;
  float: left;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
  padding-left: 15px;
}

.textProperty {
  width: 81%;
  padding-left: 0px;
  padding-right: 0;
  float: left;
  position: relative;
  min-height: 1px;
}

.sb-mobile-prop-pane .svgTextClass {
  width: 40px;
  padding-left: 24px;
}

.svgTextClass {
  width: 100px;
  float: left;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
  padding-left: 15px;
}



.sb-mobile-prop-pane .rightProperty {
  padding-left: 2px;
}

.sb-mobile-prop-pane .textPropertyClass {
  padding-left: 30px;
}

.sb-mobile-prop-pane .textProperty {
  padding-left: 30px;
  width: 77%
}

.textPropertyClass {
  width: 83.33333333%;
  float: left;
  padding-left: 0px;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
}

.allowedText {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
}

.errorMessage {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
  color: #b3261e;
}

.symbolInfo {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
}


.top {
  margin-top: 10px;
}
.left {
  padding-left: 0px;
}
.centercontrol {
  margin: auto;
  width: 400px;
  height: 300px;
}

#password-info {
  position: absolute;
  margin-top: 30px;
}
.sb-child-row {
  margin-top: 8px;
}


.sb-property-border sb-prop-md-4{
  left: 64%
}

.property-panel-header {
  padding-top: 15px;
  padding-bottom: 15px;
}


.row-header {
  font-size: 13px;
  font-weight: 500;
  padding-left: 10px
}


.center {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  min-width: 280px;
  width: auto;
  border: 2px solid lightgray;
  min-height: 40%;
  padding-top: 35px;
}

@media (max-width: 550px) {
  .sb-mobile-right-pane {
    width: 100% !important;
  }

  .e-sidebar.e-right.e-open, .e-sidebar.e-left.e-open {
    width: 85% !important;
  }
}
`
//Error correction level collection
let errorCorrectionLevel: { value: PDF417ErrorCorrectionLevel, text: string }[] = [
  { value: PDF417ErrorCorrectionLevel.Auto, text: 'Auto' },
  { value: PDF417ErrorCorrectionLevel.Level0, text: 'Level 0' },
  { value: PDF417ErrorCorrectionLevel.Level1, text: 'Level 1' },
  { value: PDF417ErrorCorrectionLevel.Level2, text: 'Level 2' },
  { value: PDF417ErrorCorrectionLevel.Level3, text: 'Level 3' },
  { value: PDF417ErrorCorrectionLevel.Level4, text: 'Level 4' },
  { value: PDF417ErrorCorrectionLevel.Level5, text: 'Level 5' },
  { value: PDF417ErrorCorrectionLevel.Level6, text: 'Level 6' },
  { value: PDF417ErrorCorrectionLevel.Level7, text: 'Level 7' },
  { value: PDF417ErrorCorrectionLevel.Level8, text: 'Level 8' },
];

//Compaction mode collection
let compactionModeData: { value: PDF417CompactionMode, text: string }[] = [
  { value: 'Auto', text: 'Auto' },
  { value: 'Text', text: 'Text' },
  { value: 'Numeric', text: 'Numeric' },
  { value: 'Byte', text: 'Byte' },
];

let barcodeInstance: PDF417GeneratorComponent;
let barcodeValueInstance: TextBoxComponent;
let barcodetextInstance: TextBoxComponent;
let refreshSymbolInfo: () => void;

function valueOnChange(args: ChangedEventArgs) {
  let divElement: HTMLElement = document.getElementById('barcodevaluediv');
  divElement.children[0].className = 'e-input-group e-control-wrapper';
  barcodeValueInstance.cssClass = 'e-input-group e-control-wrapper';
  barcodeValueInstance.dataBind();
  barcodeInstance.value = args.value.toString();
  refreshSymbolInfo();
}

function barcodewidthChange(args: NumericChangeEventArgs) {
  barcodeInstance.width = args.value.toString();
  refreshSymbolInfo();
}
function barcodeheightChange(args: NumericChangeEventArgs) {
  barcodeInstance.height = args.value.toString();
  refreshSymbolInfo();
}

function textVisibility(args: CheckBoxChangeEventArgs) {
  barcodeInstance.displayText.visibility = args.checked;
  refreshSymbolInfo();
}

function isCompactChange(args: CheckBoxChangeEventArgs) {
  barcodeInstance.isCompact = args.checked;
  refreshSymbolInfo();
}

function barCodeColorChange(args: ColorPickerEventArgs) {
  barcodeInstance.backgroundColor = args.currentValue.hex;
  refreshSymbolInfo();
}

function foreColorChange(args: ColorPickerEventArgs) {
  barcodeInstance.foreColor = args.currentValue.hex;
  refreshSymbolInfo();
}

function rowHeightRatioChange(args: NumericChangeEventArgs) {
  barcodeInstance.rowHeightRatio = args.value;
  refreshSymbolInfo();
}

function errorCorrectionChange(args: ChangeEventArgs) {
  barcodeInstance.errorCorrectionLevel = args.itemData.value as any;
  refreshSymbolInfo();
}

function compactionModeChange(args: ChangeEventArgs) {
  barcodeInstance.compactionMode = args.itemData.value as PDF417CompactionMode;
  refreshSymbolInfo();
}

function displayTextChange(args: ChangedEventArgs) {
  barcodeInstance.displayText.text = args.value.toString();
  refreshSymbolInfo();
}

let xDimensionValue: number = 2;
let sizeModeData: { [key: string]: Object }[] = [
  { value: 'Fit', text: 'Fit' },
  { value: 'XDimension', text: 'XDimension' }
];

function sizeModeChange(args: ChangeEventArgs) {
  barcodeInstance.setProperties({
    sizeMode: args.value as any,
    xDimension: xDimensionValue
  });
  barcodeInstance.refresh();
  refreshSymbolInfo();
}

function xDimensionChange(args: NumericChangeEventArgs) {
  if (args.value === null) {
    return;
  }
  xDimensionValue = Number(args.value);
  barcodeInstance.setProperties({ xDimension: xDimensionValue });
  barcodeInstance.refresh();
  refreshSymbolInfo();
}
