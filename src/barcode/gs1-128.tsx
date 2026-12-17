import * as ReactDOM from "react-dom";
import * as React from "react";
import {
  DropDownListComponent
} from "@syncfusion/ej2-react-dropdowns";
import { TextBoxComponent, ChangedEventArgs, TextBox, FormValidator, FormValidatorModel } from '@syncfusion/ej2-react-inputs';
import { BarcodeGeneratorComponent } from "@syncfusion/ej2-react-barcode-generator";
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

let barcodeInstance: any;
let barcodeValueInstance: any;
let canShowError: boolean = false;

let customFn: (args: { [key: string]: string }) => boolean = (args: { [key: string]: string }) => {
  if (canShowError) {
    return false;
  }
  return true;
};

let options: FormValidatorModel = {
  rules: {
    'textbox_0': { minLength: [customFn, 'Invalid input'] },
  }
};

function valueOnChange(args: ChangedEventArgs): void {
  barcodeInstance.value = args.value as string;
  canShowError = false;
}

function barcodewidthChange(args: NumericChangeEventArgs): void {
  if (args.value > 0) {
    barcodeInstance.width = args.value + 'px';
  }
}

function barcodeheightChange(args: NumericChangeEventArgs): void {
  if (args.value > 0) {
    barcodeInstance.height = args.value + 'px';
  }
}

function textVisibility(args: CheckBoxChangeEventArgs): void {
  barcodeInstance.displayText.visibility = args.checked;
}

function modeChange(args: CheckBoxChangeEventArgs): void {
  barcodeInstance.mode = args.checked ? 'SVG' : 'Canvas';
}

function barCodeColorChange(args: ColorPickerEventArgs): void {
  barcodeInstance.backgroundColor = args.value;
}

function foreColorChange(args: ColorPickerEventArgs): void {
  barcodeInstance.foreColor = args.value;
}

function barcodeMarginLeft(args: NumericChangeEventArgs): void {
  barcodeInstance.margin.left = args.value;
}

function barcodeMarginRight(args: NumericChangeEventArgs): void {
  barcodeInstance.margin.right = args.value;
}

function barcodeMarginTop(args: NumericChangeEventArgs): void {
  barcodeInstance.margin.top = args.value;
}

function barcodeMarginBottom(args: NumericChangeEventArgs): void {
  barcodeInstance.margin.bottom = args.value;
}

function downloadClick(): void {
  barcodeInstance.exportImage("GS1Code128", "PNG");
}

export class GS1Code128 extends SampleBase<{}, {}> {
  public formObject: FormValidator;

  rendereComplete() {
    this.formObject = new FormValidator('#form1', options);
    let input = document.getElementById("textbox_0");
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
      }
    });
  }

  render() {
    return (
      <div className="control-pane gs1-128-sample">
        <style>{sample_css}</style>
        <div className="col-lg-8 control-section" style={{ width: "64%" }}>
          <div className="content-wrapper" style={{ width: "100%", height: "590px" }}>
            <div className='center'>
              <div className='centercontrol'>
                <BarcodeGeneratorComponent
                  id="barcode"
                  ref={barcode => (barcodeInstance = barcode)}
                  width={"450px"}
                  displayText={{ visibility: true, text: "Product Traceability" }}
                  invalid={(arg: any) => {
                    canShowError = true;
                    this.formObject.validate();
                  }}
                  height={"250px"}
                  mode='SVG'
                  type='GS1Code128'
                  value='(01)09506000134352(17)261231(10)ABC123'
                  margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
                ></BarcodeGeneratorComponent>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4 property-section" style={{ paddingRight: "0px", minWidth: "36%" }} >
          <div className="property-panel-header">Appearance</div>
          <div id="propertypanel" >
            <div className="property-section-content">
              <div className="row sb-child-row">
                <div className="col-xs-2 top left">
                  Value
                </div>
                <div className="col-xs-10 left">
                  <form id="form1" method="post">
                    <div id='barcodevaluediv'>
                      <TextBoxComponent
                        ref={value => (barcodeValueInstance = value)}
                        value='(01)09506000134352(17)261231(10)ABC123'
                        id='textbox_0'
                        change={valueOnChange}
                      />
                    </div>
                  </form>
                </div>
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
                    value={450}
                    step={2}
                    min={120}
                    max={900}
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
                    value={250}
                    step={2}
                    min={100}
                    max={600}
                    change={barcodeheightChange}
                  />
                </div>
              </div>
            </div>

            <div className="row sb-child-row">
              <div className="col-xs-3 top left">
                Display Text
              </div>
              <div className="col-xs-9 left">
                <TextBoxComponent
                  value='Product Traceability'
                  id='displayText'
                  change={(args: ChangedEventArgs) => {
                    barcodeInstance.displayText.text = args.value as string;
                  }}
                />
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
                  <div style={{ display: "inline-block", verticalAlign: "middle", paddingLeft: "4px" }}>Text Visibility</div>
                </div>
              </div>
              <div className="col-xs-6 left">
                <div className="col-xs-12 left" >
                  <CheckBoxComponent
                    id="svgMode"
                    checked={true}
                    change={modeChange}
                  />
                  <div style={{ display: "inline-block", verticalAlign: "middle", paddingLeft: "4px" }}>SVG Mode</div>
                </div>
              </div>
            </div>

            <div className="row sb-child-row">
              <div style={{ marginTop: "10px" }}>
                <div className="col-xs-3 top left" style={{ marginTop: "5px" }}>BG Color</div>
                <div className="col-xs-3 left">
                  <ColorPickerComponent
                    id="bgcolor"
                    value="#ffffff"
                    change={barCodeColorChange}
                  />
                </div>
                <div className="col-xs-3 top left" style={{ marginTop: '5px' }}>Fore Color</div>
                <div className="col-xs-3 left">
                  <ColorPickerComponent
                    id="forecolor"
                    value="#000000"
                    change={foreColorChange}
                  />
                </div>
              </div>
            </div>

            <div className="property-panel-header">Margin</div>
            <div className="row sb-child-row">
              <div className="col-xs-2 top left">Left</div>
              <div className="col-xs-4 left">
                <NumericTextBoxComponent
                  id="marginLeft"
                  enabled={true}
                  format={"###.##"}
                  value={10}
                  step={1}
                  min={0}
                  max={40}
                  change={barcodeMarginLeft}
                />
              </div>
              <div className="col-xs-2 top left">Right</div>
              <div className="col-xs-4 left">
                <NumericTextBoxComponent
                  id="marginRight"
                  enabled={true}
                  format={"###.##"}
                  value={10}
                  step={1}
                  min={0}
                  max={40}
                  change={barcodeMarginRight}
                />
              </div>
            </div>

            <div className="row sb-child-row">
              <div className="col-xs-2 top left">Top</div>
              <div className="col-xs-4 left">
                <div style={{ paddingBottom: '8px' }}>
                  <NumericTextBoxComponent
                    id="marginTop"
                    enabled={true}
                    format={"###.##"}
                    value={10}
                    step={1}
                    min={0}
                    max={40}
                    change={barcodeMarginTop}
                  />
                </div>
              </div>
              <div className="col-xs-2 top left">Bottom</div>
              <div className="col-xs-4 left">
                <NumericTextBoxComponent
                  id="marginBottom"
                  enabled={true}
                  format={"###.##"}
                  value={10}
                  step={1}
                  min={0}
                  max={40}
                  change={barcodeMarginBottom}
                />
              </div>
            </div>

            <div className="row sb-child-row">
              <div className="col-xs-6 top left">
                <ButtonComponent id="downloadBtn" onClick={downloadClick}>Download PNG</ButtonComponent>
              </div>
            </div>
          </div>
        </div>

        <div id="action-description">
          <p>This sample demonstrates how to generate a <code>GS1-128</code> barcode. It encodes GS1 Application Identifier data such as product identifiers, batch numbers, and expiry dates in a linear symbol for packaging and supply-chain tracking.</p>
        </div>
        <div id="description">
          <p>Customize the barcode with the following options:</p>
          <ul>
            <li>Type: The type is set to <code>GS1Code128</code>.</li>
            <li>Content and size: Modify value, width, and height to change the encoded GS1 data and symbol dimensions.</li>
            <li>Colors: Set backgroundColor and foreColor to customize the symbol.</li>
            <li>Text display: Edit displayText.text and toggle displayText.visibility.</li>
            <li>Spacing: Adjust the left, right, top, and bottom values in margin.</li>
            <li>Export: Use Download PNG to save the generated barcode as an image.</li>
          </ul>
        </div>
      </div>
    );
  }
}

const sample_css = `
.gs1-128-sample .column-style {
  display: table;
  height: 35px;
  padding-right: 4px;
  padding-left: 0px;
  width: calc((100% - 12px) / 3);
}

.gs1-128-sample .row {
  margin-left: 0px;
  margin-right: 0px;
}

.gs1-128-sample .row-header {
  font-size: 15px;
  font-weight: 500;
}

.gs1-128-sample .labelstyle {
  padding-top: 10px;
  float: left;
  padding-right: 10px
}

.gs1-128-sample .propertystyle {
  padding-top: 22px;
  font-weight: 600;
  font-size: 15px;
}

.gs1-128-sample .sb-child-row {
  margin-top: 8px;
}

.gs1-128-sample .center {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  min-width: 280px;
  width: auto;
  border: 2px solid lightgray;
  min-height: 40%;
  padding-top: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.gs1-128-sample .col-lg-4-property-section {
  width: 36%;
}

.gs1-128-sample .rightProperty {
  margin-top: 10px;
  width: 16.66666667%;
  float: left;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
  padding-left: 15px;
}

.gs1-128-sample .textProperty {
  width: 81%;
  padding-left: 0px;
  padding-right: 0;
  float: left;
  position: relative;
  min-height: 1px;
}

.gs1-128-sample .sb-mobile-prop-pane .svgTextClass {
  width: 40px;
  padding-left: 24px;
}

.gs1-128-sample .svgTextClass {
  width: 100px;
  float: left;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
  padding-left: 15px;
}

.gs1-128-sample .sb-mobile-prop-pane .rightProperty {
  padding-left: 2px;
}

.gs1-128-sample .sb-mobile-prop-pane .textPropertyClass {
  padding-left: 30px;
}

.gs1-128-sample .sb-mobile-prop-pane .textProperty {
  padding-left: 30px;
  width: 77%
}

.gs1-128-sample .textPropertyClass {
  width: 83.33333333%;
  float: left;
  padding-left: 0px;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
}

.gs1-128-sample .allowedText {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
}

.gs1-128-sample .errorMessage {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
}

.gs1-128-sample .top {
  margin-top: 10px;
}

.gs1-128-sample .left {
  padding-left: 0px;
}

.gs1-128-sample .centercontrol {
  margin: auto;
  width: 450px;
  height: 250px;
}

.gs1-128-sample .property-panel-header {
  padding-top: 15px;
  padding-bottom: 15px;
  font-weight: 600;
  font-size: 15px;
}

.gs1-128-sample .row-header {
  font-size: 13px;
  font-weight: 500;
  padding-left: 10px
}
`
