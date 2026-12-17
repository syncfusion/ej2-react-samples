/**
 * Rich Text Editor Speech to Text Integration sample
 */
import * as React from 'react';
import { HtmlEditor, Image, Inject, Link, QuickToolbar, RichTextEditorComponent, Toolbar, ToolbarSettingsModel, NodeSelection } from '@syncfusion/ej2-react-richtexteditor';
import { SpeechToTextComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import './speech-to-text-editor.css';

function SpeechToTextEditor() {
  let selection: NodeSelection = new NodeSelection();
  let saveSelection: NodeSelection;
  let rteRef: React.RefObject<RichTextEditorComponent>;
  let lastTranscript: string = '';

  const toolbarSettings: ToolbarSettingsModel = {
          items: [
              'Bold', 'Italic', 'Underline', '|',
              'Formats', 'Alignments', 'OrderedList', 'UnorderedList', '|',
              'CreateLink', 'Image', '|',
              {
                  template: '#speechToTextTemplate',
                  command: 'Custom'
              },
              '|', 'Undo', 'Redo'
          ]
      };
  
  function handleSpeechChange(args: any): void {
    if (!args.isInterimResult) {
      const currentTranscript = args.transcript;

      let newText = currentTranscript.replace(lastTranscript, '').trim();

      if (newText && rteRef.current) {
        if (rteRef.current.formatter.getUndoRedoStack().length === 0) {
          rteRef.current.formatter.saveData();
        }
        saveSelection.restore();
        rteRef.current.executeCommand('insertText', newText + ' ', { undo: true });

        const range = selection.getRange(document);
        saveSelection = selection.save(range, document);
      }

      lastTranscript = currentTranscript;
    }
  };
  
  function handleToolbarClick(args: any): void{
    if (args.item && args.item.command === 'Custom') {
      const range = selection.getRange(document);
      saveSelection = selection.save(range, document);
    }
  };
  
  function updateSelection(): void {
    const range = selection.getRange(document);
    saveSelection = selection.save(range, document);
  };
  
  function created(): void {
    const editorElement = rteRef?.current.contentModule.getEditPanel();
    editorElement.addEventListener('mouseup', updateSelection);
    editorElement.addEventListener('keyup', updateSelection);
  }

  return (
    <div className='control-pane'>
        <div className='control-section' id="speechToTextSample">
            <div className='rte-control-section'>
                <RichTextEditorComponent
                    id="defaultRTE"
                    ref={(scope) => { rteRef = scope }}
                    toolbarClick={handleToolbarClick}
                    toolbarSettings={toolbarSettings}
                    created={created}
                    value="<p>Click on the Speech to Text button in the toolbar and start speaking...</p>"
                >
                    <Inject services={[Toolbar, HtmlEditor, Link, Image, QuickToolbar]} />
                </RichTextEditorComponent>

                <SpeechToTextComponent
                    className="e-tbar-btn e-speech-to-text"
                    id="speechToTextTemplate"
                    transcriptChanged={handleSpeechChange}
                />
            </div>
        </div>
        <div id="action-description">
            <p>This sample demonstrates integrating Speech-to-Text into a Rich Text Editor toolbar. Click the microphone to dictate text, which is inserted at the cursor position.</p>
        </div>
        <div id="description">
            <p>The Rich Text Editor integration with Speech to Text component allows users to dictate text into the editor using voice input. Click the microphone button in the toolbar to start voice typing.</p>
            <p>To use this feature, inject <code>Toolbar</code>, <code>HtmlEditor</code>, <code>Link</code>, <code>Image</code>, and <code>QuickToolbar</code> modules into the services.</p>
        </div>
    </div>
  );
}
export default SpeechToTextEditor;
