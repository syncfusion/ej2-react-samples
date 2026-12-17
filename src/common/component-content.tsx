import * as React from 'react';
import { routes, category } from './all-routes';
import { Ajax, Browser, createElement, detach, select } from '@syncfusion/ej2-base';
import { GridComponent, ColumnsDirective, ColumnDirective, Edit, Toolbar, Page, Inject } from '@syncfusion/ej2-react-grids';
import { Tab } from '@syncfusion/ej2-react-navigations'
import { Tooltip } from '@syncfusion/ej2-react-popups'
import { ListView } from '@syncfusion/ej2-react-lists';
import { TabComponent } from '@syncfusion/ej2-react-navigations';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
import { viewMobilePropPane, selectedTheme, sampleOverlay, removeOverlay, processDeviceDependables, getActiveSdkSampleOrder } from './index';
import * as samplesJSON from './all-routes';
import { MyWindow } from './leftpane';
import { setSelectList } from './leftpane';
import * as CodeMirror from 'codemirror';
import 'codemirror/mode/javascript/javascript.js';
import 'codemirror/mode/jsx/jsx.js';
import 'codemirror/mode/xml/xml.js';
import 'codemirror/mode/css/css.js';
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/mbo.css';
import { runAxeReport } from './accessibility/axe-integration';

declare let window: MyWindow;
let samLength: number;
// Regex for hidden code removal
let reg: RegExp = /.*custom code start([\S\s]*?)custom code end.*/g;
let aiControlRegex: RegExp = /^(?:[A-Za-z0-9-]+\/ai-[a-z-]+|ai-(?!assistview\b)[a-z-]+(?:\/[A-Za-z0-9-]+)?|dashboards(?:\/[A-Za-z0-9-]+)?)$/;
let hash: string[];
let catRegex: RegExp = /(-| )/g;
let propRegex: RegExp = /-3/;
let controlName: string;
let sampleName: string;
let sourceTabItems: object[] = [];
let fnSourceTabItems: object[] = [];
let categoryName: string;
let apiGrid: any;
let propBorder: HTMLElement = createElement('div', { className: 'sb-property-border' });
export let sampleNameElement: Element = select('#component-name>.sb-sample-text');

let rightPane: Element = select('.sb-right-pane');
export let sourceTab: Tab;
export let sourceTab1: Tab;
export let srcTab: Tab;

let mobilePropPane: Element = select('.sb-mobile-prop-pane');

let isMobile: boolean;
let isFunctional: boolean = false;
let hasFunctional: boolean = false;
let isHookCode: boolean = true;
export let isRendered: boolean = false;
export let isFinalize: boolean = false;
export function initialize(): void {
    isRendered = false
}
export function setIsFinalize(): void {
    isFinalize = true;
}
/**
 * Prevent Tab Swipe Function
 */
function preventTabSwipe(e: any): void {
    if (e.isSwiped) {
        e.cancel = true;
    }
}

/**
 * Default Source Tab Selection
 */
export function selectDefaultTab(): void {
    if (sourceTab) {
        sourceTab.selectedItem = 0;
    }
    if(sourceTab1){
        sourceTab1.selectedItem = 0;
    }
}
window.apiList = (samplesJSON as any).apiList
/**
 * Returns `control/sample` from the current hash WITHOUT the theme segment,
 * so the value stays identical across light/dark theme switches.
 */
function getSamplePath(): string {
    return location.hash.split('/').slice(2).join('/');
}
/**
 * Description Rendering
 */
function renderDescription(): void {
    let header: HTMLElement;
    let description: HTMLElement = select('#description', select('#control-content')) as HTMLElement;
    let descElement: HTMLElement = select('.description-section') as HTMLElement;
    if (!descElement) {
        return;
    }
    let samplePath: string = getSamplePath();
    let existingDescriptions: NodeListOf<Element> = descElement.querySelectorAll('#description');
    if (description) {
        // Fresh (re)mounted description - evict every previously relocated
        description.setAttribute('data-sample', samplePath);
        for (let i: number = 0; i < existingDescriptions.length; i++) {
            detach(existingDescriptions[i]);
        }
        descElement.appendChild(description);
    } else {
        // No fresh description inside `#control-content`. This happens when Content` re-renders WITHOUT
        // ` remounting the routed sample (theme switch triggers `mountSamples` -> `componentDidUpdate`).
        for (let i: number = 0; i < existingDescriptions.length; i++) {
            if (existingDescriptions[i].getAttribute('data-sample') !== samplePath) {
                detach(existingDescriptions[i]);
            }
        }
    }
}

function changeTab(args: any): void {
    if (args.selectedIndex === 1) {
        srcTab.selectedItem = 0;
        srcTab.items = isFunctional ? fnSourceTabItems : sourceTabItems;
        renderHooks('.sb-source-section', true);
        srcTab.refresh();
        renderHooks('#sb-source-tab > .e-tab-header');
        rendercopycode()
        dynamicTabCreation(srcTab);
    }
    if (args.selectedItem && args.selectedItem.innerText === 'DEMO') {
        let demoSection = document.getElementsByClassName('sb-demo-section')[0];
        if (demoSection) {
            let elementList = demoSection.getElementsByClassName('e-control e-lib');
            for (let i = 0; i < elementList.length; i++) {
                let instance = (elementList[i] as any).ej2_instances;
                if (instance && instance[0] && typeof instance[0].refresh === 'function' && !['Rich Text Editor', 'Chat UI', 'AI AssistView'].includes(controlName)) {
                    instance[0].refresh();
                }
                if (instance && instance[0] && instance[0].getModuleName() !== 'DashboardLayout')
                    break;
            }
        }
    }
}

export function showHooks(val: boolean): void {
    hasFunctional = val;
    isFunctional = val ? isHookCode : false;
    isRendered = true;
    (document.querySelector(isHookCode ? '#hook' : '#class') as HTMLInputElement).checked = true;
    select('#fn-btn').style.display = val ? "" : "none";
}

function renderHooks(selector: string, insert?: boolean): void {
    let target: HTMLElement = select(selector) as HTMLElement;
    let ele: HTMLElement = select('#fn-btn') as HTMLElement;
    if (insert) {
        target.insertBefore(ele, target.children[0]);
    } else {
        if (!isMobile) {
            target.appendChild(ele);
            ele.classList.remove("sb-mobile");
        } else {            
            ele.classList.add("sb-mobile");
        }
    }
}

function toggleAxeButtonVisibility(): void {
    const axeAiControlRegex: RegExp = /ai-(?!assistview\b)[a-z-]+/;
    const axeButton: HTMLElement = document.querySelector('#open-axe-report') as HTMLElement;
    const axeSplitter: HTMLElement = document.querySelector('#axe-toolbar-splitter') as HTMLElement;
    if (!axeButton) { return; }
    const mobileNow: boolean = window.matchMedia('(max-width:550px)').matches;
    const hashStr: string = (location.hash || '').replace(/^#\//, '');
    const hashControl: string = hashStr.split('/')[1] || '';
    const isAi: boolean = axeAiControlRegex.test(hashControl);
    const shouldHide: boolean = mobileNow || isAi;
    axeButton.classList.toggle('sb-hide', shouldHide);
    if (axeSplitter) {
        axeSplitter.classList.toggle('sb-hide', shouldHide);
    }
};

function onHooksChange(): void {
    let val: string = (document.querySelector('input[name="hooks"]:checked') as HTMLInputElement).value;
    isFunctional = val == "hooks" ? true : false;
    isHookCode = isFunctional;
    let sbTabOverlay: any = select('.sb-tab-overlay');
    sbTabOverlay.classList.remove('sb-hide');
    srcTab.items = isFunctional ? fnSourceTabItems : sourceTabItems;
    renderHooks('.sb-source-section', true);
    srcTab.dataBind()
    renderHooks('#sb-source-tab > .e-tab-header');
    updatePlunker();
}

function rendercopycode(): void {
    let ele: HTMLElement = createElement('div', { className: 'copy-tooltip', innerHTML: '<div class="e-icons copycode"></div>' });
    document.getElementById('sb-source-tab').appendChild(ele);
    let copiedTooltip: Tooltip = new Tooltip(
        { content: 'Copied to clipboard', position: 'BottomCenter', opensOn: 'Click', closeDelay: 500 }, '.copy-tooltip');
    copiedTooltip.appendTo(ele);
    select('.copycode').addEventListener('click', copyCode);
}

function dynamicTab(e: any): void {
    let blockEle: HTMLElement = select('#sb-source-tab > .e-content > #e-content'+this.tabId+'_' + e.selectedIndex) as HTMLElement;
    let codeEle: any = blockEle.children[0];
    let sourceFile: any = srcTab.items[e.selectedIndex];
    codeEle.innerHTML = sourceFile.data;
    codeEle.innerHTML = codeEle.innerHTML.replace(reg,'');
    highlightCode(codeEle, sourceFile.properties.content.split('.')[1]);
    setTimeout(() => {
        let sbTabOverlay: any = select('.sb-tab-overlay');
        sbTabOverlay.classList.add('sb-hide');
    }, 300);
}

function dynamicTabCreation(obj: any): void {
    let blockEle: Element = obj.element.querySelector('#e-content'+obj.tabId+'_' + obj.selectedItem).children[0];
    let sourceFile: any = obj.items[obj.selectedItem];
    blockEle.innerHTML = sourceFile.data;
    blockEle.innerHTML = blockEle.innerHTML.replace(reg,'');
    highlightCode(blockEle, sourceFile.properties.content.split('.')[1]);
}

function highlightCode(codeEle: Element, fileType: string): void {
    const types: Object = {
        'tsx': 'text/typescript-jsx',
        'jsx': 'text/jsx',
        'css': 'text/css',
        'js': 'javascript',
        'json': 'application/json'
    }
    const parentEle: ParentNode = codeEle.parentNode;
    if (!parentEle.querySelector('.sb-src-code')) {
        const textELe: HTMLTextAreaElement = document.createElement('textarea');
        textELe.classList.add("sb-src-code");
        textELe.innerHTML = codeEle.innerHTML;
        parentEle.replaceChild(textELe, codeEle);
        CodeMirror.fromTextArea(document.querySelector(`#${(parentEle as HTMLElement).id} .sb-src-code`), {
            mode: `${types[fileType]}`,
            readOnly: true,
            theme: `${selectedTheme.includes('-dark') || selectedTheme.includes('highcontrast') ? 'mbo' : 'default'}`
        });
    }
  }

function renderActionDescription(): void {
    let aDescription: HTMLElement = select('#action-description', select('#control-content')) as HTMLElement;
    let aDescElem: HTMLElement = select('.sb-action-description') as HTMLElement;
    if (!aDescElem) {
        return;
    }
    let samplePath: string = getSamplePath();
    if (aDescription) {
        // Fresh (re)mounted action description - evict every previously
        aDescription.setAttribute('data-sample', samplePath);
        aDescElem.innerHTML = '';
        aDescElem.appendChild(aDescription);
        aDescElem.style.display = '';
    } else {
        // No fresh action description inside `#control-content`.
        let existingADescriptions: NodeListOf<Element> = aDescElem.querySelectorAll('#action-description');
        for (let i: number = 0; i < existingADescriptions.length; i++) {
            if (existingADescriptions[i].getAttribute('data-sample') !== samplePath) {
                detach(existingADescriptions[i]);
            }
        }
        // Show the container only when the current sample actually owns one.
        aDescElem.style.display = aDescElem.querySelector('#action-description') ? '' : 'none';
    }
}

function getStringWithOutDescription(code: string, descRegex: RegExp) {
    var lines = code.split('\n');
    var desStartLine = null;
    var desEndLine = null;
    var desInsideDivCnt = 0;
    for (var i = 0; i < lines.length; i++) {
        var curLine = lines[i];
        if (desStartLine) {
            if (/<div/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt + 1;
            }
            if (desInsideDivCnt && /<\/div>/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt - 1;
            } else if (!desEndLine && /<\/div>/g.test(curLine)) {
                desEndLine = i + 1;
            }
        }
        if (descRegex.test(curLine)) {
            desStartLine = i;

        }
    }
    if (desEndLine && desStartLine) {
        lines.splice(desStartLine, desEndLine - desStartLine);
    }
    return lines.join('\n');
}
function trimUseEffect(code: string, regEx: RegExp) {
    let lines = code.split('\n');
    let startLine = null;
    let endLine = null;
    for (var i = 0; i < lines.length; i++) {
        var curLine = lines[i];
        if (regEx.test(curLine)) {
            startLine = i;
        }
        if (startLine) {
            if (!endLine && /}, \[/g.test(curLine)) {
                endLine = i + 1;
                break;
            }
        }
    }
    if (endLine && startLine) {
        lines.splice(startLine, endLine - startLine);
    }
    return lines.join('\n');
}
/**
 * It trims the imported modules from the user view but they are remains on the source.
 * @param source - Specifies the source code that need to be trimmed.
 * @param curModules - Specifies the module name to be remove.
 * @returns - The remaining line after triming the module.
 */
function trimImportModules(source: string, curModule: string): string {
    let allLines = source.split('\n');
    let reqLine = null;
    for (let i = 0; i < allLines.length; i++) {
        let line = allLines[i];
        if (line.includes(curModule)) {
            reqLine = i;
            break;
        }
    }
    if (reqLine) {
        allLines.splice(reqLine, 1);
    }
    return allLines.join('\n');
}
function sourceFileList(node: any): void {
    for (let samples of node.curViewDS) {
        if (samples.path == location.hash.split('/').slice(2).join('/')) {
            return samples.sourceFiles;
        }
    }
}

function generatepath(path:any): void{
    let splitPath: string = path.split('/')[1];
    if ((aiControlRegex).test(path)) {
        if (splitPath.startsWith('ai-')) {
            splitPath = splitPath.substring(3);
        }
        path = path.split('/')[0] + '/' + 'ai-' + splitPath;
    }
    let tsx:any = [{path:`src/${path}.tsx`,displayName:`${splitPath}.tsx`},{path:`src/${path}.jsx`,displayName:`${splitPath}.jsx`}]
    return tsx;
}

function updatePlunker(): void {
    let path: string = hash.slice(2).join('/');
    if (!(aiControlRegex).test(path)) {
        let fileName: string = isFunctional ? 'src/' + path + '-functional-stack.json' : 'src/' + path + '-stack.json';
        let plunk: Ajax = new Ajax(fileName, 'GET', false);
        let promise: Promise<Ajax> = plunk.send();
        promise.then((result: Object) => {
            if (select('#open-plnkr') as any) {
                (select('#open-plnkr') as any).disabled = false;
            }
            plunker(result as string);
        });
    }
}

function renderSourceTabContent(): void {
    let path: string = hash.slice(2).join('/');
    const desktopSettings = select('.sb-desktop-setting') as HTMLElement;
    if (!Browser.isDevice && desktopSettings) {
        desktopSettings.style.display = aiControlRegex.test(path) ? 'none' : '';
    }
    let fnSourcePromise: Array<Promise<Ajax>> = [];
    let sourcePromise: Array<Promise<Ajax>> = [];
    let fnObj: any = [];
    let sObj: any = [];
    let sampleListFile: ListView = (select('#controlList') as any).ej2_instances[0];
    let sourceFiles: any = sourceFileList(sampleListFile) as any || generatepath(path);
    for (let sourceFile of sourceFiles) {
        sourcePromise.push((new Ajax(sourceFile.path, 'GET', false)).send());
        sObj.push({
            header: { text: sourceFile.displayName },
            data: '',
            content: sourceFile.displayName
        });
    }

    Promise.all(sourcePromise).then((results: Object[]): void => {
        results.forEach((value, index) => {
            let sampleContent: any = value.toString();
            sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")action-description/g)
            sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")description/g);
            sampleContent = sampleContent.replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            sObj[index].data = sampleContent;
        })
        sourceTabItems = sObj;
    })
    if (hasFunctional) {
        for (let sourceFile of sourceFiles) {
            var sPath = sourceFile.path;
            let pathName = sPath.replace(".tsx", "-functional.tsx").replace(".jsx", "-functional.jsx");
            fnSourcePromise.push((new Ajax(pathName, 'GET', false)).send());
            fnObj.push({
                header: { text: sourceFile.displayName },
                data: '',
                content: sourceFile.displayName
            });
        }
        Promise.all(fnSourcePromise).then((results: Object[]): void => {
            results.forEach((value, index) => {
                let sampleContent: any = value.toString();
                sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")action-description/g)
                sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")description/g);
                sampleContent = trimUseEffect(sampleContent, /React.useEffect/g);
                sampleContent = trimUseEffect(sampleContent, /useEffect/g);
                sampleContent = trimImportModules(sampleContent, 'updateSampleSection');
                sampleContent = sampleContent.replace(/&/g, '&amp;')
                    .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    fnObj[index].data = sampleContent;
            })
            fnSourceTabItems = fnObj;
        })
    }
    updatePlunker();
    
    let openNew: HTMLFormElement = (select('#openNew') as HTMLFormElement);
    if (openNew) {
	    let baseUrl: string = location.href.split('#')[0];
        // Remove trailing index.html (if present)
        baseUrl = baseUrl.replace(/index\.html$/i, '');
        openNew.href = baseUrl + path + '/';
    }
    if (Browser.isDevice) {
        if (window.sampleOrder.indexOf(location.hash.split('/').slice(2).join('/')) == -1) {
            let toastObj: ToastComponent = new ToastComponent({
                position: {
                    X: 'Right'
                }
            });
            let hideLocation: string = location.hash.split('/')[2];
            toastObj.appendTo('#sb-home');
            setTimeout(
                () => {
                    toastObj.show({
                        content: `${hideLocation} component not supported in mobile device`
                    });
                }, 200);
            location.hash = "#/material/grid/overview"
        }
    }
}

function renderSampleHeader(): void {
    /**
     * Sammple Header Name
     */
    let controlElem: Element = select('[control-name="' + hash[2].toLowerCase() + '"]');
    if (hash[2].startsWith('ai-') && ['ai-assistview', 'ai-smart-paste', 'ai-smart-textarea'].indexOf(hash[2]) === -1) {
        controlElem = select('[control-name="ai-grid"]');
    }
    controlName = controlElem ? controlElem.getAttribute('name') : toInitiaUpper(hash[2]);
    sampleNameElement.innerHTML = controlName;
    sampleNameElement.setAttribute('title', controlName);

    /**
     * Bread Crumb
     */

    let curObj: any = category[hash[2]][hash[3]];
    categoryName = toInitiaUpper(curObj.category);
    sampleName = curObj.name;
    let categoryFlag: boolean = new RegExp(categoryName.replace(catRegex, ''), 'i').test(controlName.replace(catRegex, ''));

    let breadCrumbComponent: Element = document.querySelector('.sb-bread-crumb-text>.category-text');
    let breadCrumSeperator: HTMLElement = select('.category-seperator') as HTMLElement;
    let breadCrumbSubCategory: HTMLElement = select('.sb-bread-crumb-text>.component') as HTMLElement;
    let breadCrumbSample: Element = select('.sb-bread-crumb-text>.crumb-sample');
    breadCrumbComponent.innerHTML = controlName;
    if (!categoryFlag) {
        breadCrumbSubCategory.innerHTML = categoryName;
        breadCrumbSubCategory.style.display = '';
        breadCrumSeperator.style.display = '';
    } else {
        breadCrumbSubCategory.style.display = 'none';
        breadCrumSeperator.style.display = 'none';
    }
    breadCrumbSample.innerHTML = sampleName;

    let title: HTMLElement = document.querySelector('title');
    title.innerHTML = controlName + ' · ' + sampleName + ' · Syncfusion React UI Components';


}
function toInitiaUpper(str: string) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

function plunker(results: string): void {
    let plnkr: { [key: string]: Object } = JSON.parse(results);
    let prevForm: Element = select('#stack-form');
    if (prevForm) {
        detach(prevForm);
    }
    let form: HTMLFormElement = createElement('form') as HTMLFormElement;
    let res: string = 'https://stackblitz.com/run';
    form.setAttribute('action', res);
    form.setAttribute('method', 'post');
    form.setAttribute('target', '_blank');
    form.id = 'stack-form';
    form.style.display = 'none';
    document.body.appendChild(form);
    let plunks: string[] = Object.keys(plnkr);
    for (let x: number = 0; x < plunks.length; x++) {
        createStackInput((plunks[x] === 'dependencies' ? 'project[dependencies]' : 'project[files][' + plunks[x] + ']'),
            plnkr[plunks[x]] as string, form);
    }
    createStackInput('project[template]', 'create-react-app', form);
    createStackInput('project[description]', 'Essential JS 2 Sample', form);
    createStackInput('project[settings]', '{"compile":{"clearConsole":true}}', form);
}

function createStackInput(name: string, value: string, form: HTMLFormElement): void {
    let input: HTMLElement = createElement('input');
    input.setAttribute('type', 'hidden');
    input.setAttribute('value', value.replace(/{{theme}}/g, selectedTheme).replace(/{{ripple}}/,
        (selectedTheme === 'material') ? 'import { enableRipple } from \'@syncfusion/ej2-base\';\nenableRipple(true);\n' : ''));
    input.setAttribute('name', name);
    form.appendChild(input);
}

function onNextButtonClick(): void {
    selectDefaultTab();
    hash = location.hash.split('/');
    const filteredOrder: string[] = getActiveSdkSampleOrder(window.sampleOrder);
    let currentIndex: number = filteredOrder.indexOf(hash.slice(2).join('/'));
    let nextList: string = filteredOrder[currentIndex + 1];
    if (currentIndex !== -1 && nextList) {
        sampleOverlay();
        location.hash = '#/' + hash[1] + '/' + nextList;
        isRendered = false;
    }
    setSelectList();
}
function onPrevButtonClick(): void {
    selectDefaultTab();
    hash = location.hash.split('/');
    const filteredOrder: string[] = getActiveSdkSampleOrder(window.sampleOrder);
    let currentIndex: number = filteredOrder.indexOf(hash.slice(2).join('/'));
    let prevList: string = filteredOrder[currentIndex - 1];
    if (currentIndex !== -1 && prevList) {
        sampleOverlay();
        location.hash = '#/' + hash[1] + '/' + prevList;
        isRendered = false;
    }
    setSelectList();
}
/**
 * Sample Navigation
 */
function toggleButtonState(id: string, state: boolean): void {
    let ele: HTMLButtonElement = document.getElementById(id) as HTMLButtonElement;
    if (ele) {
        let mobileEle: HTMLButtonElement = document.getElementById('mobile-' + id) as HTMLButtonElement;
        ele.disabled = state;
        mobileEle.disabled = state;
        if (state) {
            mobileEle.classList.add('e-disabled');
            ele.classList.add('e-disabled');
        } else {
            mobileEle.classList.remove('e-disabled');
            ele.classList.remove('e-disabled');
        }
    }
}

export function setNavButtonState(): void {
    const filteredOrder: string[] = getActiveSdkSampleOrder(window.sampleOrder);
    let curIndex: number = filteredOrder.indexOf(location.hash.split('/').slice(2).join('/'));
    samLength = filteredOrder.length - 1;
    if (curIndex === samLength) {
        toggleButtonState('next-sample', true);
    } else {
        toggleButtonState('next-sample', false);
    }
    if (curIndex === 0) {
        toggleButtonState('prev-sample', true);
    } else {
        toggleButtonState('prev-sample', false);
    }
}

/**
 * copy clipboard function
 */
function copyCode(): void {
    let copyElem: HTMLElement = select('#sb-source-tab .e-item.e-active .sb-src-code') as HTMLElement;
    let textArea: HTMLTextAreaElement = createElement('textArea') as HTMLTextAreaElement;
    textArea.textContent = copyElem.textContent.trim();
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    detach(textArea);
    (select('.copy-tooltip') as any).ej2_instances[0].close();
}

export function intialLoadScrollTop(): void {
    isMobile = window.matchMedia('(max-width:550px)').matches;
    isMobile ? rightPane.scrollTop = 74 : rightPane.scrollTop = 0;
}

export function renderDescriptions(): void {
    renderDescription();
    renderActionDescription();
}
export function onComponentLoad(): void {
    hash = location.hash.split('/');
    renderSourceTabContent();
    renderSampleHeader();
    selectDefaultTab();
    if (select('.sb-desktop-setting'))
        processDeviceDependables();
    let propPanel: Element = select('#control-content .property-section');
    if (propPanel) {
        if (propRegex.test(propPanel.className)) {
            propBorder.classList.add('sb-prop-md-3');
            propBorder.classList.remove('sb-prop-md-4');
        } else {
            propBorder.classList.add('sb-prop-md-4');
            propBorder.classList.remove('sb-prop-md-3');
        }
        propBorder.classList.remove('sb-hide');
    } else {
        propBorder.classList.add('sb-hide');
    }
    let mobileSetting: Element = select('.sb-mobile-setting');
    isMobile = window.matchMedia('(max-width:550px)').matches;
    if (isMobile && mobileSetting) {
        if (propPanel) {
            mobileSetting.classList.remove('sb-hide');
        } else {
            select('.sb-mobile-setting').classList.add('sb-hide');
        }
    }
}
export function checkApiTableDataSource(): void {
    if (!(select('#content-tab') as any).ej2_instances) {
        return;
    }
    let hash: string[] = location.hash.split('/');
    let data: Object[] = window.apiList[hash[2] + '/' + hash[3].replace('.html', '')] || [];
    if (!data.length || isMobile) {
        (select('#content-tab') as any).ej2_instances[0].hideTab(2);
        apiGrid.dataSource = [];

    } else {
        (select('#content-tab') as any).ej2_instances[0].hideTab(2, false);
        apiGrid.dataSource = data;

    }
}
export class Content extends React.Component<{}, {}>{

    public tabContentToolbar: Element;  
    public componentDidMount(): void {

        /**
         * Default Sample Redirection
         */
        let sampleOrder: string[] = window.sampleOrder;
        let hash: string[] = location.hash.split('/').slice(1);
        if (sampleOrder.indexOf(hash.slice(1).join('/')) === -1) {
            let path: string;
            for (let sample of sampleOrder) {
                if (sample.indexOf(hash[1] + '/') !== -1) {
                    path = '/' + hash[0] + '/' + sample;
                    break;
                }
            }
            location.hash = path ? path : '#/tailwind3/grid/overview';
        }
        let radios: NodeListOf<Element> = document.querySelectorAll('input[name="hooks"]');
        radios.forEach(radio => radio.addEventListener('change', onHooksChange));
        select('#mobile-next-sample').addEventListener('click', onNextButtonClick);
        select('#mobile-prev-sample').addEventListener('click', onPrevButtonClick);
        /**
         * Property Panel Border
         */
        select('.sb-sample-content-area').firstChild.appendChild(propBorder);
        
        toggleAxeButtonVisibility();
        window.addEventListener('hashchange', toggleAxeButtonVisibility);
        window.addEventListener('resize', toggleAxeButtonVisibility);

        /**
         * Navigation Button Click events
         */
    }
    public componentWillUnmount(): void {
        window.removeEventListener('hashchange', toggleAxeButtonVisibility);
        window.removeEventListener('resize', toggleAxeButtonVisibility);
    }
    public tabRendered(): void {
        let hsplitter: string = '<div class="sb-toolbar-splitter sb-custom-item"></div>';
        let openNewTemplate: string = '<div class="sb-custom-item sb-open-new-wrapper"><a id="openNew" target="_blank" role="tab" aria-label="Open new window">' +
            '<div class="sb-icons sb-icon-Popout"></div></a></div>';
        let sampleNavigation: string = '<div class="sb-custom-item sample-navigation"><button id="prev-sample" role="tab" aria-label="Navigate to previous sample" class="sb-navigation-prev">' +
            '<span class="sb-icons sb-icon-Previous"></span></button><button  id="next-sample" role="tab" aria-label="Navigate to next sample" class="sb-navigation-next">' +
            '<span class="sb-icons sb-icon-Next"></span></button></div>';
        let axeTemplate: string = '<span class="sb-axe-text">WCAG 2.2</span>';
        let plnrTemplate: string = '<span class="sb-icons sb-icons-plnkr"></span><span class="sb-plnkr-text">Edit in StackBlitz</span>';
        let contentToolbarTemplate: string = '<div class="sb-desktop-setting"><button id="open-axe-report" role="tab" aria-label="View accessibility compliance report" tabindex="0" class="sb-custom-item sb-plnr-section sb-axe-section">' +
            axeTemplate + '</button><div id="axe-toolbar-splitter" class="sb-toolbar-splitter sb-custom-item"></div><button id="open-plnkr" role="tab" aria-label="Open Edit in StackBlitz" tabindex="0" class="sb-custom-item sb-plnr-section">' +
            plnrTemplate + '</button>' + hsplitter + openNewTemplate + hsplitter + '</div>' + sampleNavigation +
            '<div class="sb-icons sb-mobile-setting sb-hide"></div>';

        this.tabContentToolbar = createElement('div', { className: 'sb-content-toolbar', innerHTML: contentToolbarTemplate });
        select('#sb-content-header').appendChild(this.tabContentToolbar);

        /**
         * code for copyToolTip
         */


        let openNew: Tooltip = new Tooltip({
            content: 'Open in New Window'
        });

        openNew.appendTo('.sb-open-new-wrapper');

        let previous: Tooltip = new Tooltip({
            content: 'Previous Sample'
        });
        previous.appendTo('#prev-sample');

        let next: Tooltip = new Tooltip({
            content: 'Next Sample'
        });
        let axeTooltip: Tooltip = new Tooltip({
            content: 'Supports WCAG and Section 508 standards. View the accessibility report for this demo\'s compliance details.',
            position: 'BottomCenter',
            width: 280,
            cssClass: 'sb-axe-tooltip'
        });
        select('#right-pane').addEventListener('scroll', function (event) {
            next.close();
            openNew.close();
            previous.close();
            axeTooltip.close();
        });
        next.appendTo('#next-sample');
        axeTooltip.appendTo('#open-axe-report');
        /**
      * plnkr trigger
      */
        select('#open-plnkr').addEventListener('click', () => {
            let plnkrForm: HTMLFormElement = select('#stack-form') as HTMLFormElement;
            if (plnkrForm) {
                plnkrForm.submit();
            }
        });

        select('#open-axe-report').addEventListener('click', runAxeReport);
        toggleAxeButtonVisibility();

        select('#next-sample').addEventListener('click', onNextButtonClick);
        select('#prev-sample').addEventListener('click', onPrevButtonClick);
        select('.sb-mobile-setting').addEventListener('click', viewMobilePropPane);
        processDeviceDependables();
        setNavButtonState();
        onComponentLoad();
        intialLoadScrollTop();
        removeOverlay();
        checkApiTableDataSource();
    }
    public componentDidUpdate(): void {
        /**
         * Sample Control Name change
         */
        let currentControl: string = location.hash.split('/')[2].toLowerCase();
        let controlElem: Element = select('[control-name="' + currentControl + '"]');
        if (currentControl.startsWith('ai-') && ['ai-assistview', 'ai-smart-paste', 'ai-smart-textarea'].indexOf(currentControl) === -1) {
            controlElem = select('[control-name="ai-grid"]');
        }
        sampleNameElement.innerHTML = controlElem.getAttribute('name')!;
        renderDescription();
        renderActionDescription();
    }

    

    render(): any {
        return (
            <TabComponent id='content-tab' className='sb-content-tab' selecting={preventTabSwipe} selected={changeTab} ref={t => sourceTab = t} created={this.tabRendered}>
                <div id="sb-content" className='sb-content-section'>
                    <div id='sb-content-header' className="e-tab-header sb-content-tab-header">
                        <div>
                            <span className="sb-icons sb-icon-Demo"></span> <span className="sb-tab-title"> DEMO </span></div>
                        <div>
                            <span className="sb-icons sb-icon-Code"></span><span className="sb-tab-title"> SOURCE </span></div>
                        <div>
                            <span className="sb-icons sb-icon-API"></span><span className="sb-tab-title"> API </span></div>
                    </div>
                    <div id="sb-content-after-action" />
                    <div className="e-content sb-sample-content-area">
                        <div>
                            <div className='sb-demo-section'>
                                <div className="control-fluid">
                                    <div className="container-fluid">
                                        <div id="control-content">{routes}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='sb-source-section'>
                                <div className="sb-tab-overlay sb-hide">
                                    <div className="sb-loading">
                                        <svg className="circular" height="40" width="40">
                                            <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="6" strokeMiterlimit="10" />
                                        </svg>
                                    </div>
                                </div>
                                <div id="fn-btn" className="e-btn-group">
                                    <input type="radio" id="hook" name="hooks" value="hooks" />
                                    <label className="e-btn e-outline e-primary" htmlFor="hook">Hooks</label>
                                    <input type="radio" id="class" name="hooks" value="classes" />
                                    <label className="e-btn e-outline e-primary" htmlFor="class">Classes</label>
                                </div>
                                <TabComponent id='sb-source-tab' className="sb-source-code-section" selected={dynamicTab} ref={t => srcTab = t} selecting={preventTabSwipe}>
                                </TabComponent>
                            </div>
                        </div>
                        <div>
                            <GridComponent id='api-grid' dataSource={[]} ref={l => apiGrid = l}>
                                <ColumnsDirective>
                                    <ColumnDirective field='name' headerText='name' template='#template' width='180' textAlign='Center'></ColumnDirective>
                                    <ColumnDirective field='type' headerText='Type' width='180' ></ColumnDirective>
                                    <ColumnDirective field='description' headerText='Description' template='#template-description' width='200' />
                                </ColumnsDirective>
                            </GridComponent>
                        </div>

                    </div>
                </div>
            </TabComponent>
        )
    }
}
