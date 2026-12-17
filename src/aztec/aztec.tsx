import * as ReactDOM from "react-dom";
import * as React from "react";
import {
  DropDownListComponent
} from "@syncfusion/ej2-react-dropdowns";
import { TextBoxComponent, ChangedEventArgs } from '@syncfusion/ej2-react-inputs';
import { AztecGeneratorComponent } from "@syncfusion/ej2-react-barcode-generator";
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
let layersInstance: any;

function showInvalid(message: string): void {
  const el = document.getElementById('invalid-message');
  if (el) {
    el.textContent = message;
    el.style.display = 'block';
  }
}

function clearInfo(): void {
  const el = document.getElementById('invalid-message');
  if (el) {
    el.textContent = '';
    el.style.display = 'none';
  }
}

function valueOnChange(args: ChangedEventArgs): void {
  clearInfo();
  barcodeInstance.value = args.value as string;
}

function resizeContainer(property: 'width' | 'height', value: number): void {
  const container = document.querySelector('.aztec-barcode-container') as HTMLElement;
  if (container) {
    container.style[property] = value + 'px';
  }
}

function barcodewidthChange(args: NumericChangeEventArgs): void {
  clearInfo();
  if (args.value > 0) {
    resizeContainer('width', args.value);
    barcodeInstance.width = args.value + 'px';
  }
}

function barcodeheightChange(args: NumericChangeEventArgs): void {
  clearInfo();
  if (args.value > 0) {
    resizeContainer('height', args.value);
    barcodeInstance.height = args.value + 'px';
  }
}

function textVisibility(args: CheckBoxChangeEventArgs): void {
  clearInfo();
  barcodeInstance.displayText.visibility = args.checked;
}

function modeChange(args: CheckBoxChangeEventArgs): void {
  clearInfo();
  barcodeInstance.mode = args.checked ? 'SVG' : 'Canvas';
}

function barCodeColorChange(args: ColorPickerEventArgs): void {
  clearInfo();
  barcodeInstance.backgroundColor = args.value;
}

function foreColorChange(args: ColorPickerEventArgs): void {
  clearInfo();
  barcodeInstance.foreColor = args.value;
}

function barcodeMarginLeft(args: NumericChangeEventArgs): void {
  clearInfo();
  barcodeInstance.margin.left = args.value;
}

function barcodeMarginRight(args: NumericChangeEventArgs): void {
  clearInfo();
  barcodeInstance.margin.right = args.value;
}

function barcodeMarginTop(args: NumericChangeEventArgs): void {
  clearInfo();
  barcodeInstance.margin.top = args.value;
}

function barcodeMarginBottom(args: NumericChangeEventArgs): void {
  clearInfo();
  barcodeInstance.margin.bottom = args.value;
}

function symbolFormChange(args: ChangeEventArgs): void {
  clearInfo();
  if (args.value === null || args.value === undefined) {
    return;
  }
  barcodeInstance.symbolForm = args.value as string;
  const layers = layersInstance;
  layers.max = args.value === 'Compact' ? 4 : 32;
  if (layers.value > layers.max) {
    layers.value = layers.max;
  }
}

function layersChange(args: NumericChangeEventArgs): void {
  clearInfo();
  if (args.value !== null && args.value !== undefined) {
    barcodeInstance.layers = args.value;
  }
}

function errorCorrectionChange(args: NumericChangeEventArgs): void {
  clearInfo();
  if (args.value !== null && args.value !== undefined) {
    barcodeInstance.errorCorrectionPercentage = args.value;
  }
}

function downloadClick(): void {
  clearInfo();
  barcodeInstance.exportImage("Aztec", "PNG");
}

export class Aztec extends SampleBase<{}, {}> {
  rendereComplete() {
    let div: HTMLElement = (document.getElementsByClassName('sb-property-border')[0] as HTMLElement);
    if (div) div.style.left = '63%';
  }

  render() {
    const symbolFormOptions = [
      { value: 'Auto', text: 'Auto' },
      { value: 'Compact', text: 'Compact' },
      { value: 'Full', text: 'Full' },
    ];

    return (
      <div className="control-pane">
        <style>{sample_css}</style>
        <div className="col-lg-8 control-section" style={{ width: "64%" }}>
          <div className="content-wrapper" style={{ width: "100%", minHeight: "590px" }}>
            <div className='center'>
              <div className='centercontrol aztec-barcode-container' style={{ width: '300px', height: '250px' }}>
                <AztecGeneratorComponent
                  id="barcode"
                  ref={barcode => (barcodeInstance = barcode)}
                  width={"300px"}
                  displayText={{ visibility: true, text: "Summer Fest | GA 42" }}
                  invalid={(args: any) => showInvalid(args.message)}
                  height={"250px"}
                  mode='SVG'
                  value='TKT-7842|2026-07-18|GA-042|ADMIT-1'
                  margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
                  symbolForm='Auto'
                  layers={0}
                  errorCorrectionPercentage={23}
                ></AztecGeneratorComponent>
              </div>
            </div>
            <div id="invalid-message" className="errorMessage" role="alert" style={{ display: "none" }}></div>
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
                  <div id='barcodevaluediv'>
                    <TextBoxComponent
                      value='TKT-7842|2026-07-18|GA-042|ADMIT-1'
                      id='textbox_0'
                      change={valueOnChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="row sb-child-row">
              <div className="col-xs-2 top left">Width</div>
              <div className="col-xs-4 left">
                <NumericTextBoxComponent
                    id="width"
                    enabled={true}
                    format={"###.##"}
                    value={300}
                    step={2}
                    min={120}
                    max={900}
                    change={barcodewidthChange}
                  />
              </div>
              <div className="col-xs-2 top left">Height</div>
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

            <div className="row sb-child-row">
              <div className="col-xs-4 top left">
                Display Text
              </div>
              <div className="col-xs-8 left">
                <TextBoxComponent
                  value='Summer Fest | GA 42'
                  id='displayText'
                  change={(args: ChangedEventArgs) => {
                    clearInfo();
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
              <div className="col-xs-4 top left">Symbol Form</div>
              <div className="col-xs-8 left">
                <DropDownListComponent
                  id="symbolForm"
                  dataSource={symbolFormOptions}
                  fields={{ text: 'text', value: 'value' }}
                  value='Auto'
                  change={symbolFormChange}
                />
              </div>
            </div>

            <div className="row sb-child-row">
              <div className="col-xs-4 top left">Layers</div>
              <div className="col-xs-8 left">
                <NumericTextBoxComponent
                  id="layers"
                  format={"###"}
                  value={0}
                  step={1}
                  min={0}
                  max={32}
                  change={layersChange}
                  ref={layers => (layersInstance = layers)}
                />
              </div>
            </div>

            <div className="row sb-child-row">
              <div className="col-xs-4 top left">Error Correction (%)</div>
              <div className="col-xs-8 left">
                <NumericTextBoxComponent
                  id="errorCorrection"
                  format={"###"}
                  value={23}
                  step={1}
                  min={5}
                  max={95}
                  change={errorCorrectionChange}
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
          <p>This sample demonstrates how an Aztec barcode can represent a concert ticket. The barcode value contains the ticket reference, concert date, and admission area, while the display text shows a concise summary of the ticket details.</p>
        </div>
        <div id="description">
          <p>Customize the Aztec barcode with the following options:</p>
          <ul>
              <li>Content and appearance: Change <strong><code>value</code></strong>, <strong><code>width</code></strong>, <strong><code>height</code></strong>, <strong><code>backgroundColor</code></strong>, <strong><code>foreColor</code></strong>, <strong><code>displayText.text</code></strong>, <strong><code>displayText.visibility</code></strong>, and <strong><code>margin</code></strong>.</li>
              <li>Symbol form: Set <strong><code>symbolForm</code></strong> to <code>Compact</code> for smaller amounts of data (1 to 4 layers), or <code>Full</code> for larger amounts of data (1 to 32 layers). Choose <code>Auto</code> to select the smallest suitable form automatically.</li>
              <li>Layers: Use <strong><code>layers</code></strong> to control the symbol's size and data capacity, or set it to 0 for automatic layer selection.</li>
              <li>Error correction: Increase <strong><code>errorCorrectionPercentage</code></strong> to improve readability if part of the barcode is damaged or unclear; higher error correction may require a larger symbol.</li>
              <li>Export: Select Download PNG to save the generated barcode.</li>
          </ul>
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
}

.errorMessage {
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
  width: 320px;
  height: 260px;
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
  padding-bottom: 35px;
  overflow-x: auto;
}
`
