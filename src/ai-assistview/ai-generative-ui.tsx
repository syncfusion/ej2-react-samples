import * as React from 'react';
import { AIAssistViewComponent } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import * as data from './promptResponseData.json';
import './ai-generative-ui.css';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { Chart, LineSeries, ColumnSeries, BarSeries, AreaSeries, SplineSeries, ScatterSeries, Category, Legend, Tooltip, Selection, Highlight } from '@syncfusion/ej2-charts';
import { Grid, Page } from '@syncfusion/ej2-grids';

Chart.Inject(LineSeries, ColumnSeries, BarSeries, AreaSeries, SplineSeries, ScatterSeries, Category, Legend, Tooltip, Selection, Highlight);
Grid.Inject(Page);

/*
 * AI AssistView re-parses the markup a uiTemplate produces, so a component rendered inside the template would lose its DOM.
 * The templates emit a host element (data-ui-type / data-ui-id) and the chart or grid is created on it afterwards.
 */
const uiData: { [id: string]: any } = {};

function setUiData(uiId: string, data: any): void {
  uiData[uiId] = data;
}

const chartToolTemplate: string = '<div class="chartContainer" data-ui-type="chart-tool" data-ui-id="${part.uiId}"></div>';
const gridToolTemplate: string = '<div class="gridContainer" data-ui-type="grid-tool" data-ui-id="${part.uiId}"></div>';
const weatherCardTemplate: string = `<div tabindex="0" class="e-card" id="weather_card" role="button">
  <div class="e-card-header">
    <div class="e-card-header-caption">
      <div class="e-card-header-title">\${data.location}</div>
      <div class="e-card-sub-title">\${data.condition}</div>
    </div>
  </div>
  <div class="e-card-header weather_report">
    <div class="e-card-header-image"></div>
    <div class="e-card-header-caption">
      <div class="e-card-header-title">\${data.temperature}</div>
      <div class="e-card-sub-title">Humidity: \${data.humidity}</div>
      <div class="e-card-sub-title">Wind: \${data.windSpeed}</div>
    </div>
  </div>
</div>`;

const weatherCardDefaults: any = {
  location: 'Unknown Location',
  temperature: '--',
  condition: '--',
  humidity: '--',
  windSpeed: '--'
};

function mountGenerativeChart(host: HTMLElement, args: any): void {
  let chartType: string = args.chartType || args.type || 'Line';
  if (chartType === 'Pie' || chartType === 'Doughnut') {
    chartType = 'Line';
  }
  const xField: string = args.xField || args.xName;
  const yField: string = args.yField || args.yName;
  new Chart({
    title: args.title || '',
    primaryXAxis: { valueType: 'Category', title: args.xAxisTitle || xField, labelIntersectAction: 'Rotate45' },
    primaryYAxis: { title: args.yAxisTitle || yField },
    tooltip: { enable: args.enableTooltip !== false },
    legendSettings: { visible: args.enableLegend !== false },
    series: [{
      type: chartType as any,
      dataSource: args.dataSource || args.data || [],
      xName: xField,
      yName: yField,
      marker: { visible: true }
    }]
  }, host);
}

function mountGrid(host: HTMLElement, args: any): void {
  const rows: any[] = args.data || args.dataSource || args.gridData || [];
  const columns = args.columns || (rows.length ? Object.keys(rows[0]).map((field: string) => ({
    field: field,
    headerText: field,
    width: 150
  })) : []);
  new Grid({
    dataSource: rows,
    columns: columns,
    allowPaging: false,
    pageSettings: { pageSize: 8 },
    width: 'fit-content'
  }, host);
}

const mounters: { [type: string]: (host: HTMLElement, args: any) => void } = {
  'chart-tool': mountGenerativeChart,
  'grid-tool': mountGrid
};

function mountPending(root: HTMLElement): void {
  const hosts = root.querySelectorAll('[data-ui-id]:not([data-rendered])');
  for (let i = 0; i < hosts.length; i++) {
    const host = hosts[i] as HTMLElement;
    const mount = mounters[host.getAttribute('data-ui-type')];
    if (!mount) { continue; }
    host.setAttribute('data-rendered', 'true');
    mount(host, uiData[host.getAttribute('data-ui-id')] || {});
  }
}

export function watchUi(root: HTMLElement): void {
  if (!root || (root as any).uiWatcher) { return; }
  (root as any).uiWatcher = new MutationObserver(() => mountPending(root));
  (root as any).uiWatcher.observe(root, { childList: true, subtree: true });
  mountPending(root);
}

const uiTemplates = {
  'weather-card': weatherCardTemplate,
  'chart-tool': chartToolTemplate,
  'grid-tool': gridToolTemplate
};

export class GenerativeUI extends SampleBase<{}, {}> {
  generativeSuggestions: string[] = data["generativeSuggestions"];
  promptsData: any = data["promptsData"];

  assistInstance: AIAssistViewComponent;
  abortController: AbortController | undefined;

  bannerTemplate: string = `<div class="banner-content">
    <div class="e-icons e-assistview-icon"></div>
    <h3>AI Assistance Generative UI</h3>
    <p>Render interactive tools such as weather cards, charts, data grids etc directly inside AI responses.</p>
  </div>`;

  onCreated = (): void => {
    watchUi(this.assistInstance.element);
    if (this.promptsData && this.promptsData.length) {
      showTools(this.assistInstance, this.promptsData[0].blocks || []);
    }
  };

  promptRequest = async (args: any): Promise<void> => {
    this.abortController = new AbortController();
    try {
      const aiArgs = { prompt: args.prompt, systemPrompt: data["toolSystemPrompt"] };
      const reply = await getOpenAIModelAssistview(aiArgs, this.abortController);
      if (!reply) {
        return;
      }
      const aiData = JSON.parse(reply.response || '{}');
      const blocks = aiData.blocks || [{ blockType: 'text', content: 'We could not reach the AI service; please try again later.' }];
      this.assistInstance.addPromptResponse({ blocks: blocks } as any);
      showTools(this.assistInstance, blocks);
    } catch (error) {
      this.assistInstance.addPromptResponse('We could not reach the AI service; please try again later.');
    }
  };

  stopResponse = () => {
    if (this.abortController) {
      this.abortController.abort();
    }
  }

  render() {
    return (
      <div className='control-pane'>
        <div className="control-section">
          <div className="generative-aiassistview">
            <AIAssistViewComponent conversationStorage="Memory"
              id="aiAssistView"
              bannerTemplate={this.bannerTemplate}
              prompts={this.promptsData}
              promptSuggestions={this.generativeSuggestions}
              showClearButton={true}
              promptRequest={this.promptRequest}
              uiTemplates={uiTemplates}
              stopRespondingClick={this.stopResponse}
              created={this.onCreated}
              ref={(aiassistView) => (this.assistInstance = aiassistView)} showConversationHistory={true} />
          </div>
        </div>

        <div id="action-description">
          <p>This sample demonstrates generative UI responses in AI AssistView. Ask for weather, a chart, or sales data and the answer renders a card, chart, or grid inside the conversation.</p>
        </div>
        <div id="description">
            <p>In this example, the sample demonstrates the following:</p>
            <ul>
            <li><code>uiTemplates</code> renders <code>weather-card</code>, <code>chart-tool</code>, and <code>grid-tool</code>. The template is selected by <code>UiSpec.type</code>.</li>
            <li><code>addPromptResponse</code> adds the streamed answer. <code>enableStreaming</code> turns streaming on, and <code>stopRespondingClick</code> aborts the request.</li>
            <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers weather, chart, and sales prompts.</li>
            <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#toolbarsettings">toolbarSettings</a> adds a right-aligned Refresh button that clears the prompts.</li>
            </ul>
                </div>
      </div>
    );
  }
}

function showTools(view: any, blocks: any[]): void {
  const tool = (blocks || []).filter((block: any) => block && block.blockType === 'tool')[0];
  const state = view && view.runtime && view.runtime.getState && view.runtime.getState();
  const threads = state && state.threads;
  const thread = threads && (threads[state.activeThreadId] || threads[Object.keys(threads)[0]]);
  if (!tool || !thread) {
    return;
  }
  Object.keys(thread.messages || {}).forEach((id: string) => {
    const node = thread.messages[id];
    if (!node || node.role !== 'assistant') {
      return;
    }
    node.parts = node.parts || [];
    if (node.parts.some((part: any) => part.type === 'ui')) {
      return;
    }
    const textIndex = node.parts.findIndex((part: any) => part.type === 'text');
    const specData = tool.toolName === 'weather-card' ? Object.assign({}, weatherCardDefaults, tool.props || {}) : (tool.props || {});
    setUiData(tool.toolName + '-' + id, specData);
    node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
      type: 'ui',
      uiId: tool.toolName + '-' + id,
      status: 'submitted',
      spec: {
        type: tool.toolName,
        title: (tool.props && tool.props.title) || tool.toolName,
        data: specData
      }
    });
  });
  if (view.threadView && view.threadView.refresh) {
    view.threadView.refresh();
  }
}
