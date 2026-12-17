import * as React from 'react';
import { createRoot, Root } from 'react-dom/client';
import {
    RichTextEditorUIComponent, basicExtension, backgroundColorExtension,
    fontColorExtension, checklistExtension, tableExtension, imageExtension,
    editorDefineExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';
import {
    ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject,
    ChartTheme, ColumnSeries, Category, Legend, DataLabel, Tooltip
} from '@syncfusion/ej2-react-charts';
import { SampleBase } from '../common/sample-base';
import './custom-extension.css';

interface ChartPoint {
    label: string;
    value: number;
}

interface ChartData {
    title: string;
    subTitle?: string;
    dataSource: ChartPoint[];
}

interface ChartAttributes {
    chartData?: unknown;
}

type ThemeSettings = [ChartTheme, string[]];

const chartNode = 'chart';
export const chartClass = 'e-rte-chart';

const sampleChart: ChartData = {
    title: 'Quarterly Revenue',
    subTitle: 'Revenue performance by quarter',
    dataSource: [
        { label: 'Q1', value: 42 },
        { label: 'Q2', value: 58 },
        { label: 'Q3', value: 51 },
        { label: 'Q4', value: 73 }
    ]
};

export const sampleChartData: string = JSON.stringify(sampleChart);

const themeSettings: { [theme: string]: ThemeSettings } = {
    material: ['Material', ['#00bdae', '#357cd2', '#e56590', '#70ad47']],
    'material-dark': ['MaterialDark', ['#9ECB08', '#56AEFF', '#C57AFF', '#61EAA9']],
    material3: ['Material3', ['#6355C7', '#00AEE0', '#FFB400', '#F7523F']],
    'material3-dark': ['Material3Dark', ['#4EAAFF', '#FA4EAB', '#FFF500', '#17EA58']],
    fabric: ['Fabric', ['#4472c4', '#ed7d31', '#ffc000', '#70ad47']],
    'fabric-dark': ['FabricDark', ['#4472c4', '#ed7d31', '#ffc000', '#70ad47']],
    bootstrap: ['Bootstrap', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
    'bootstrap-dark': ['BootstrapDark', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
    bootstrap4: ['Bootstrap4', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
    bootstrap5: ['Bootstrap5', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'bootstrap5-dark': ['Bootstrap5Dark', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'bootstrap5.3': ['Bootstrap5', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'bootstrap5.3-dark': ['Bootstrap5Dark', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    tailwind: ['Tailwind', ['#5A61F6', '#65A30D', '#334155', '#14B8A6']],
    'tailwind-dark': ['TailwindDark', ['#8B5CF6', '#22D3EE', '#F87171', '#4ADE80']],
    tailwind3: ['Tailwind3', ['#2F4074', '#03B4B4', '#0D72DE', '#FF5733']],
    'tailwind3-dark': ['Tailwind3Dark', ['#8029F1', '#1ABC9C', '#0D72DE', '#FF5733']],
    fluent: ['Fluent', ['#1AC9E6', '#DA4CB2', '#EDBB40', '#1BD565']],
    'fluent-dark': ['FluentDark', ['#1AC9E6', '#DA4CB2', '#EDBB40', '#1BD565']],
    fluent2: ['Fluent2', ['#6200EE', '#09AF74', '#0076E5', '#CB3587']],
    'fluent2-dark': ['Fluent2Dark', ['#9BB449', '#2A72D5', '#43B786', '#E85F9C']],
    'fluent2-highcontrast': ['Fluent2HighContrast', ['#9BB449', '#2A72D5', '#43B786', '#E85F9C']],
    highcontrast: ['HighContrast', ['#79ECE4', '#E98272', '#DFE6B6', '#C6E773']]
};

function getThemeSettings(): ThemeSettings {
    const selectedTheme = window.location.hash.split('/')[1];
    return themeSettings[selectedTheme] || themeSettings.material;
}

function readChartData(raw: unknown): ChartData {
    if (typeof raw !== 'string' || !raw) {
        return sampleChart;
    }

    try {
        const data = JSON.parse(raw);
        if (!data || typeof data.title !== 'string') {
            return sampleChart;
        }

        if (Array.isArray(data.dataSource)) {
            return data;
        }

        // Keep existing chart blocks readable after the data format changes.
        if (Array.isArray(data.labels) && Array.isArray(data.values)) {
            return {
                title: data.title,
                dataSource: data.labels.slice(0, data.values.length)
                    .map((label: string, index: number) => ({
                        label,
                        value: data.values[index]
                    }))
            };
        }
    } catch {
        return sampleChart;
    }

    return sampleChart;
}

function renderChart(root: Root, data: ChartData): void {
    const [theme, colors] = getThemeSettings();
    root.render(
        <ChartComponent
            width="100%"
            height="320px"
            theme={theme}
            title={data.title}
            subTitle={data.subTitle || ''}
            chartArea={{ border: { width: 0 } }}
            primaryXAxis={{
                valueType: 'Category',
                interval: 1,
                majorGridLines: { width: 0 },
                majorTickLines: { width: 0 },
                minorTickLines: { width: 0 }
            }}
            primaryYAxis={{
                title: 'Revenue (in thousands)',
                minimum: 0,
                interval: 20,
                majorTickLines: { width: 0 },
                lineStyle: { width: 0 },
                labelFormat: '\${value}K'
            }}
            tooltip={{
                enable: true,
                header: '<b>Quarterly Revenue</b>',
                format: '\${point.x}: $\${point.y}K'
            }}
            legendSettings={{ visible: false }}
            pointRender={(args: any): void => {
                args.fill = colors[args.point.index % colors.length];
            }}
        >
            <Inject services={[ColumnSeries, Category, Legend, DataLabel, Tooltip]} />
            <SeriesCollectionDirective>
                <SeriesDirective
                    type="Column"
                    name="Revenue"
                    dataSource={data.dataSource}
                    xName="label"
                    yName="value"
                    columnWidth={0.5}
                    cornerRadius={{ topLeft: 6, topRight: 6 }}
                    marker={{
                        dataLabel: {
                            visible: true,
                            position: 'Outer',
                            format: '\${value}K'
                        }
                    }}
                />
            </SeriesCollectionDirective>
        </ChartComponent>
    );
}

function createChartView(attrs: ChartAttributes) {
    const dom = document.createElement('div');
    dom.className = chartClass;
    dom.setAttribute('contenteditable', 'false');

    const root = createRoot(dom);
    let chartData = attrs.chartData;
    renderChart(root, readChartData(chartData));

    return {
        dom,
        update: (next: ChartAttributes): boolean => {
            if (next.chartData !== chartData) {
                chartData = next.chartData;
                renderChart(root, readChartData(chartData));
            }
            return true;
        },
        ignoreMutation: (): boolean => true,
        destroy: (): void => {
            root.unmount();
        }
    };
}

export function insertChart(editor: any): void {
    const core = editor?.baseEditorCore;
    if (!core) { return; }

    core.editor.execute('insertContent', {
        content: {
            type: chartNode,
            attrs: { chartData: sampleChartData },
            children: []
        }
    });
}

export const chartExtension: any = (editorDefineExtension as any)({
    name: 'chart',
    selectNodeOnDelete: true,
    nodes: () => [{
        name: chartNode,
        group: 'block',
        leaf: true,
        attrs: [{ name: 'chartData', type: 'string', default: '' }]
    }],
    domSpecs: () => ({
        nodes: {
            chart: {
                toDOM: (attrs: ChartAttributes) => [
                    'div',
                    { class: chartClass, 'data-chart': String(attrs.chartData || '') }
                ],
                parseDOM: [{
                    tag: 'div.' + chartClass,
                    getAttrs: (element: HTMLElement) => ({
                        chartData: element.getAttribute('data-chart') || ''
                    })
                }]
            }
        }
    }),
    nodeViews: () => ({
        chart: createChartView
    })
});

const chartDataAttribute = sampleChartData
    .replace(/&/g, '&amp;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export const CUSTOM_EXTENSION_CONTENT: string =
    '<h3>Quarterly Business Performance</h3>' +
    '<p>The following report provides an overview of the company\'s ' +
    'quarterly revenue performance. The interactive chart below ' +
    'visualizes revenue trends throughout the year.</p>' +
    `<div class="${chartClass}" data-chart='${chartDataAttribute}'></div>` +
    '<h4>Performance Summary</h4>' +
    '<p>The company achieved its highest revenue in the fourth quarter, ' +
    'with a total of <strong>$73,000</strong>. The overall revenue trend ' +
    'demonstrates positive growth throughout the year.</p>' +
    '<p>Hover over the chart columns to view individual revenue values. ' +
    'Use the <strong>Chart</strong> toolbar item to insert additional ' +
    'charts into the editor content.</p>';

export class CustomExtension extends SampleBase<{}, {}> {
    private editorObj: RichTextEditorUIComponent | null = null;

    private onItemClicked = (args: any): void => {
        if (args.item?.actionId === 'insertChart') {
            insertChart(this.editorObj);
        }
    };

    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <RichTextEditorUIComponent
                        ref={(editor: RichTextEditorUIComponent | null) => { this.editorObj = editor; }}
                        value={CUSTOM_EXTENSION_CONTENT}
                        valueFormat="html"
                        placeholder="Type something, then insert a chart."
                        toolbarSettings={{
                            items: [
                                {
                                    id: 'insertChart',
                                    actionId: 'insertChart',
                                    tooltipText: 'Insert Chart',
                                    template:
                                        '<button class="e-tbar-btn e-btn" tabindex="-1" id="insertChartBtn" style="width:100%" aria-label="Insert Chart">' +
                                        '<span class="e-icons e-chart e-btn-icon e-icon-left"></span>' +
                                        '<span class="e-tbar-btn-text">Chart</span>' +
                                        '</button>'
                                }, '|',
                                'Bold', 'Italic', 'Underline', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'BulletList', 'NumberedList', 'Checklist', '|',
                                'Formats', 'Alignment', '|',
                                'Link', 'Image', 'Table', '|',
                                'Undo', 'Redo'
                            ],
                            itemClicked: this.onItemClicked
                        }}
                        extensions={[
                            basicExtension, chartExtension, backgroundColorExtension,
                            fontColorExtension, checklistExtension, tableExtension, imageExtension
                        ]}
                    />
                </div>

                <div id="action-description">
                    <p>
                        This sample demonstrates how to extend the Rich Text Editor UI component
                        with a custom extension to render an interactive Syncfusion Chart within
                        the editor content. A column chart is displayed in the initial content,
                        and additional charts can be inserted using the Chart toolbar item.
                    </p>
                </div>

                <div id="description">
                    <p>
                        This sample demonstrates the integration of a Syncfusion Chart component
                        into the Rich Text Editor UI using a custom extension created with{' '}
                        <code>editorDefineExtension</code>.
                    </p>
                    <ul>
                        <li><code>nodes</code> defines a custom chart block node with an attribute to store the chart data.</li>
                        <li><code>domSpecs</code> defines how the chart node is converted to and parsed from HTML.</li>
                        <li><code>nodeViews</code> renders the Syncfusion Chart component within the editor using the stored chart data.</li>
                    </ul>
                    <p>
                        Hover over the chart columns to view the corresponding revenue values.
                        Click the <b>Chart</b> toolbar item to insert an additional chart at
                        the current cursor position. The chart is rendered as a non-editable
                        block that can be removed as a single unit.
                    </p>
                </div>
            </div>
        );
    }
}