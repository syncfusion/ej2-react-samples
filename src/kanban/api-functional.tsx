import * as ReactDOM from 'react-dom';
import * as React from "react";
import { useEffect, useRef } from 'react';
import { extend } from '@syncfusion/ej2-base';
import { KanbanComponent, ColumnsDirective, ColumnDirective } from "@syncfusion/ej2-react-kanban";
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { NumericTextBoxComponent, FormValidator, TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { DialogComponent, ButtonPropsModel } from '@syncfusion/ej2-react-popups';
import { SampleBase, updateSampleSection } from '../common/sample-base';
import * as dataSource from './datasource.json';
import './api.css';
import { PropertyPane } from '../common/property-pane';

/**
 * Kanban API sample
 */
const API = () => {
    useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])
    let data: Object[] = extend(
        [],
        (dataSource as { [key: string]: Object }).kanbanData,
        null,
        true
    ) as Object[];
    let kanbanObj = useRef<KanbanComponent>(null);
    let addFormObj: FormValidator;
    let deleteFormObj: FormValidator;
    let header = useRef<TextBoxComponent>(null);
    let dropObj = useRef<DropDownListComponent>(null);
    let addIndex = useRef<NumericTextBoxComponent>(null);
    let deleteIndex = useRef<NumericTextBoxComponent>(null);
    let dialogInstance = useRef<DialogComponent>(null);
    const statusData: { [key: string]: Object }[] = [
        { Id: 0, text: "Testing" },
        { Id: 1, text: "Review" },
        { Id: 2, text: "Validate" },
    ];
    const dlgButtonClick = (): void => {
        dialogInstance.current.hide();
    };
    const buttons: ButtonPropsModel[] = [
        {
            click: dlgButtonClick.bind(this),
            buttonModel: {
                content: "OK",
                isPrimary: true,
            },
        },
    ];
    const rendereComplete = (): void => {
        // initialize the form validator
        addFormObj = new FormValidator("#addForm");
        deleteFormObj = new FormValidator("#deleteForm");
        document
            .getElementById("addForm")
            .addEventListener("submit", (e: Event) => e.preventDefault());
        document
            .getElementById("deleteForm")
            .addEventListener("submit", (e: Event) => e.preventDefault());
    };
    const onAdd = (): void => {
        let text: string = header.current.value;
        let key: string = dropObj.current.text;
        let index: number = addIndex.current.value;
        if (
            kanbanObj.current.columns.length >= index &&
            key &&
            key.length > 0 &&
            text &&
            text.length > 0 &&
            index !== null
        ) {
            kanbanObj.current.addColumn(
                { keyField: key, headerText: text, showItemCount: true },
                index
            );
            addIndex.current.max = kanbanObj.current.columns.length;
            deleteIndex.current.max = kanbanObj.current.columns.length - 1;
            addFormObj.reset();
            addIndex.current.value = null;
        } else if (!(text && text.length > 0)) {
            dialogInstance.current.content = "Enter Column Header Text";
            dialogInstance.current.show();
        } else if (!(key && key.length > 0)) {
            dialogInstance.current.content = "Enter Column Key Field";
            dialogInstance.current.show();
        } else if (!index) {
            dialogInstance.current.content = "Enter Column Index";
            dialogInstance.current.show();
        }
    };
    const onDelete = (): void => {
        let index: number = deleteIndex.current.value;
        if (kanbanObj.current.columns.length > 1) {
            if (kanbanObj.current.columns.length >= index + 1 && index !== null) {
                kanbanObj.current.deleteColumn(index);
                addIndex.current.max = kanbanObj.current.columns.length;
                deleteIndex.current.max = kanbanObj.current.columns.length - 1;
                deleteFormObj.reset();
                deleteIndex.current.value = null;
            } else {
                dialogInstance.current.content = "Enter Column Index";
                dialogInstance.current.show();
            }
        } else {
            dialogInstance.current.content =
                "Atleast one column must be displayed in kanban";
            dialogInstance.current.show();
        }
    };
    return (
        <div className="kanban-control-section">
            <div className="col-lg-9 control-section">
                <div className="control-wrapper">
                    <KanbanComponent
                        id="kanban"
                        keyField="Status"
                        cssClass="kanban-api"
                        dataSource={data}
                        ref={kanbanObj}
                        cardSettings={{ contentField: "Summary", headerField: "Id" }}
                    >
                        <ColumnsDirective>
                            <ColumnDirective headerText="To Do" keyField="Open" />
                            <ColumnDirective headerText="In Progress" keyField="InProgress" />
                            <ColumnDirective headerText="Done" keyField="Close" />
                        </ColumnsDirective>
                    </KanbanComponent>
                    <DialogComponent
                        id="dialogKanban"
                        ref={dialogInstance}
                        showCloseIcon={true}
                        isModal={true}
                        visible={false}
                        width={"350px"}
                        header="Validation"
                        buttons={buttons}
                    ></DialogComponent>
                </div>
            </div>
            <div className="col-lg-3 property-section property-customization" id="apiKanbanProperty">
                <PropertyPane title="Add Column">
                    <form id="addForm">
                        <table>
                            <tbody>
                            <tr>
                                <td>
                                    <TextBoxComponent
                                        ref={header}
                                        id="text"
                                        className="e-input"
                                        type="text"
                                        placeholder="Text Field"
                                    ></TextBoxComponent>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <DropDownListComponent
                                        id="key"
                                        ref={dropObj}
                                        dataSource={statusData}
                                        placeholder="Key Field"
                                    ></DropDownListComponent>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <NumericTextBoxComponent
                                        ref={addIndex}
                                        id="index"
                                        format="###.##"
                                        min={0}
                                        value={0}
                                        max={3}
                                        placeholder="Index"
                                    ></NumericTextBoxComponent>
                                </td>
                            </tr>
                            <tr>
                                <td className="e-check">
                                    <ButtonComponent
                                        id="add"
                                        type="button"
                                        className="e-btn"
                                        onClick={onAdd.bind(this)}
                                    >
                                        Add
                                    </ButtonComponent>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </form>
                    <p className="property-panel-header" style={{ width: '100%', padding: '22px 0 0 0' }}>Delete Column</p>
                    <div className="property-panel-content">
                        <form id="deleteForm">
                            <table>
                                <tbody>
                                    <tr>
                                        <td>
                                            <NumericTextBoxComponent
                                                ref={deleteIndex}
                                                id="deteteIndex"
                                                format="###.##"
                                                min={0}
                                                value={0}
                                                max={2}
                                                placeholder="Index"
                                            ></NumericTextBoxComponent>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="e-check">
                                            <ButtonComponent
                                                id="delete"
                                                type="button"
                                                className="e-btn"
                                                onClick={onDelete.bind(this)}
                                            >
                                                Delete
                                            </ButtonComponent>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </form>
                    </div>
                </PropertyPane>
            </div>
            <div id="action-description">
                <p>
	                This sample demonstrates dynamic column management in the Kanban component.
                    Users can add new columns or remove existing ones at runtime through the provided property panel, allowing the board structure to be customized without reloading the page.
                </p>
            </div>
            <div id="description">
                <p>
                    This sample demonstrates how to dynamically add and remove columns in the Kanban component using the available public methods.
                </p>
                <ul>
                    <li>
                        <a href="https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#addcolumn" target="_blank">addColumn</a>: Adds a new column to the Kanban board at the specified position. In this sample, the column is configured using <code>keyField</code>, <code>headerText</code>, and <code>showItemCount</code> properties.
                    </li>
                    <li>
                    <a href="https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#deletecolumn" target="_blank">deleteColumn</a>: Removes an existing column from the Kanban board based on the specified column index. 
                    </li>
                </ul>
                <p>
                    More information on the Essential<sup>®</sup> JS2 Kanban board can be found in this <a href="https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#addcolumn" target="_blank">add column</a> documentation section.
                </p>
                <p>
	                Looking for the full React Kanban component overview, features, pricing and documentation?
                    Visit the <a href="https://www.syncfusion.com/gantt-sdk/react-kanban-board" target="_blank">React Kanban</a> page.
                </p>
            </div>
        </div>
    );
}
export default API;