import * as React from 'react';
import { useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs, PromptModel } from '@syncfusion/ej2-react-interactive-chat';
import { FooterToolbarSettingsModel } from '@syncfusion/ej2-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import * as data from './promptResponseData.json';
import './ai-overview.css';
import { Chart, ColumnSeries, SplineSeries, Category, Legend, Tooltip, Selection, Highlight } from '@syncfusion/ej2-charts';
import { Browser } from '@syncfusion/ej2-base';

Chart.Inject(ColumnSeries, SplineSeries, Category, Legend, Tooltip, Selection, Highlight);

/*
 * AI AssistView re-parses the markup a uiTemplate produces, so a component rendered inside the template would lose its DOM.
 * The templates emit a host element (data-ui-type / data-ui-id) and the chart or grid is created on it afterwards.
 */
const uiData: { [id: string]: any } = {};

function setUiData(uiId: string, data: any): void {
  uiData[uiId] = data;
}

const weatherChartTemplate: string = '<div class="chart-container" data-ui-type="weather-chart" data-ui-id="${part.uiId}"></div>';
function mountWeatherChart(host: HTMLElement, args: any): void {
  new Chart({
    primaryXAxis: {
      valueType: 'Category',
      majorGridLines: { width: 0 },
      minorGridLines: { width: 0 },
      majorTickLines: { width: 0 }
    },
    primaryYAxis: {
      minimum: 0, maximum: 100, interval: 20,
      lineStyle: { width: 0 },
      labelFormat: '{value}°F', majorTickLines: { width: 0 }
    },
    chartArea: { border: { width: 0 } },
    axes: [{
      majorGridLines: { width: 0 },
      rowIndex: 0, opposedPosition: true,
      lineStyle: { width: 0 },
      minimum: 24, maximum: 36, interval: 2,
      name: 'yAxis',
      labelFormat: '{value}°C',
      majorTickLines: { width: 0 }
    }],
    series: [
      {
        type: 'Column',
        dataSource: args.columnData,
        width: 2,
        xName: 'x', yName: 'y',
        name: 'Germany', marker: { visible: true, height: 7, width: 7 }
      },
      {
        type: 'Spline',
        dataSource: args.splineData,
        xName: 'x', yName: 'y',
        width: 2, yAxisName: 'yAxis',
        name: 'Japan',
        marker: { visible: true, width: 7, height: 7, isFilled: true }
      }
    ],
    legendSettings: { visible: false },
    tooltip: { enable: true, enableHighlight: true },
    width: Browser.isDevice ? '100%' : '75%',
    title: 'Weather Data'
  }, host);
}

const mounters: { [type: string]: (host: HTMLElement, args: any) => void } = {
  'weather-chart': mountWeatherChart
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

const overviewWeatherSources = data["overviewWeatherSources"];
const overviewWeatherUsage = data["overviewWeatherUsage"];

function showChart(view: any, prompt: any): void {
  const tool = ((prompt && prompt.blocks) || []).filter((block: any) => block && block.blockType === 'tool' && block.toolName === 'weather-chart')[0];
  const state = view && view.runtime && view.runtime.getState && view.runtime.getState();
  const thread = state && state.threads && state.threads.weather;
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
    setUiData('weather-chart-' + id, tool.props || {});
    node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
      type: 'ui',
      uiId: 'weather-chart-' + id,
      status: 'submitted',
      spec: {
        type: 'weather-chart',
        title: 'Weather Data',
        data: tool.props || {}
      }
    });
  });
  if (view.threadView && view.threadView.refresh) {
    view.threadView.refresh();
  }
}

const Overview = () => {
  const overviewPromptResponseData: { [key: string]: string | string[] }[] = data["overviewPromptResponseData"];
  const overviewSuggestions: string[] = data["overviewSuggestions"];

  const assistInstance = useRef<AIAssistViewComponent>(null);
  const abortControllerRef = useRef<AbortController | undefined>();

  const toolResultTemplates = {
    'weather-chart': weatherChartTemplate
  };

  const defaultPrompts: PromptModel[] = [
    {
      prompt: 'How does the weather vary throughout the week in Germany and Japan?',
      response: '**Weekly Weather Overview**<p>The chart below shows temperature variations across the week. The column series represents daily temperature highs, while the spline series reflects a smoother trend of average temperatures.</p>',
      sources: overviewWeatherSources,
      usage: overviewWeatherUsage,
      suggestions: overviewSuggestions,
      blocks: [
        {
          blockType: 'thinking',
          title: 'Thinking',
          collapsible: true,
          collapsed: true,
          isActive: false,
          stages: [
            { iconCss: 'e-icons e-search', status: 'completed', content: 'Searching for weather data from external sources and retrieving weekly forecasts for both Germany and Japan.' },
            { iconCss: 'e-icons e-bullet-2', status: 'completed', content: 'Processing retrieved datasets and normalizing temperature values for accurate comparison.' },
            { iconCss: 'e-icons e-bullet-2', status: 'completed', content: 'Analyzing weekly temperature trends to identify variations and patterns across both regions.' },
            { iconCss: 'e-icons e-check', status: 'completed', content: 'Summarizing key observations from the weekly data to provide a clear overview of temperature changes and generating insights.' }
          ]
        },
        {
          blockType: 'tool',
          toolName: 'weather-chart',
          props: {
            columnData: [
              { x: 'Sun', y: 35 }, { x: 'Mon', y: 40 }, { x: 'Tue', y: 80 }, { x: 'Wed', y: 70 },
              { x: 'Thu', y: 65 }, { x: 'Fri', y: 55 }, { x: 'Sat', y: 50 }
            ],
            splineData: [
              { x: 'Sun', y: 30 }, { x: 'Mon', y: 28 }, { x: 'Tue', y: 29 }, { x: 'Wed', y: 30 },
              { x: 'Thu', y: 33 }, { x: 'Fri', y: 32 }, { x: 'Sat', y: 34 }
            ]
          }
        },
        {
          blockType: 'text',
          content: '**Key Insights:** The bar values indicate a sharp temperature spike on Tuesday and Wednesday, suggesting very hot conditions mid-week. Meanwhile, the spline line shows a relatively stable average temperature trend throughout the week.'
        }
      ]
    } as PromptModel
  ];

  const conversationHistory = [
    { id: 'weather', title: 'Weekly weather', prompts: defaultPrompts },
    {
      id: 'notes',
      title: 'Meeting notes',
      isPinned: true,
      prompts: [
        {
          prompt: 'Summarize the planning meeting.',
          response: 'The team agreed to compare weekly forecasts and publish the chart [1].',
          sources: overviewWeatherSources,
          usage: overviewWeatherUsage
        }
      ]
    }
  ];

  const onCreated = (): void => {
    updateSampleSection();
    watchUi(assistInstance.current.element);
    showChart(assistInstance.current, defaultPrompts[0]);
  };

  const responseToolbarSettings: any = {
    items: [
      { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
      { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
      { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
      { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
      { iconCss: 'e-icons e-assist-regenerate', tooltip: 'Regenerate' }
    ]
  };

  const attachmentSettings = {
    saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
    removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
  };

  const bannerTemplate: string = `<div class="banner-content">
    <div class="e-icons e-assistview-icon"></div>
    <h3>AI Assistance</h3>
    <p>Ask anything. Create faster. Work smarter with AI.</p>
  </div>`;

  const speechToTextSettings = {
    enable: true
  };

  const getRandomResponse = (regeneratedResponses: any): string => {
    if (Array.isArray(regeneratedResponses)) {
      return regeneratedResponses[Math.floor(Math.random() * regeneratedResponses.length)];
    }
    return regeneratedResponses;
  };

  const promptRequest = async (args: PromptRequestEventArgs) => {
    abortControllerRef.current = new AbortController();
    const foundPrompt = (overviewPromptResponseData || []).find((p: any) => p.prompt === args.prompt);
    const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
    if (!result) {
      return;
    }
    const planId = (assistInstance.current as any).updatePlan({
      title: 'Response plan',
      items: [
        { id: 'gather', text: 'Gather the answer', status: 'complete' },
        { id: 'cite', text: 'Attach sources', status: 'complete' }
      ]
    });
    if (planId) {
      (assistInstance.current as any).updatePlanItem(planId, 'cite', 'complete', 'Sources ready');
    }
    (assistInstance.current as any).addCheckpoint('Response ready');
    assistInstance.current.addPromptResponse(result.response, true, {
      sources: overviewWeatherSources,
      usage: result.usage || overviewWeatherUsage,
      suggestions: foundPrompt?.suggestions || overviewSuggestions
    } as any);
    assistInstance.current.promptSuggestions = foundPrompt?.suggestions as string[] || overviewSuggestions || [];
  };

  const stopResponse = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }

  return (
    <div className='control-pane'>
      <div className="control-section">
        <div className="overview-aiassistview">
          <AIAssistViewComponent footerToolbarSettings={{ toolbarPosition: 'Bottom' } as FooterToolbarSettingsModel}
            id="aiAssistView"
            layout="Full"
            enableStreaming={true}
            prompts={defaultPrompts}
            conversationHistory={conversationHistory}
            activeConversationId="weather"
            promptSuggestions={overviewSuggestions}
            responseToolbarSettings={responseToolbarSettings}
            enableAttachments={true}
            attachmentSettings={attachmentSettings}
            speechToTextSettings={speechToTextSettings}
            agentModeSettings={{ enable: true }}
            showCitations={true}
            showHeader={true}
            showPlanProgress={true}
            showCheckpoints={true}
            models={[
              { id: 'gpt-4o-mini', name: 'gpt-4o-mini' },
              { id: 'gpt-5-mini', name: 'gpt-5-mini' },
              { id: 'gpt-5', name: 'gpt-5' }
            ]}
            selectedModel="gpt-4o-mini"
            contextWindowSettings={{ enable: true, warningThreshold: 0.4, nearFullThreshold: 0.6, defaultContextWindow: 12000 }}
            voiceSettings={{ enable: true }}
            allowCustomConnectors={true}
            connectors={[
              {
                id: 'weather-mcp', name: 'Weather MCP', description: 'Remote MCP server for weekly forecasts.',
                status: 'connected' as const, enabled: true, transport: 'mcp', serverUrl: 'https://example.com/mcp/weather',
                tools: [{ id: 'weekly-forecast', description: 'Reads the weekly forecast for a region.' }]
              },
              {
                id: 'deepwiki', name: 'DeepWiki', description: 'Documentation of public GitHub repositories.',
                status: 'connected' as const, enabled: true, transport: 'mcp', serverUrl: 'https://mcp.deepwiki.com/mcp',
                tools: [{ id: 'read-wiki', description: 'Reads documentation for a public repository.' }]
              },
              {
                id: 'clock', name: 'World clock', description: 'Local time anywhere.',
                status: 'connected' as const, enabled: true,
                tools: [{ id: 'get-local-time', description: 'Current date and time in a time zone.' }]
              }
            ]}
            skills={[
              {
                id: 'summarize', name: 'Summarize', description: 'Summarizes the selected weather comparison.',
                sample: 'Summarize the weekly weather comparison.',
                instructions: 'Summarize the comparison in a short paragraph and keep the cited sources.'
              },
              {
                id: 'rewrite', name: 'Rewrite', description: 'Rewrite content for clarity and professionalism.',
                sample: 'Improve clarity and professional tone',
                instructions: 'Rewrite the content for clarity and a professional tone.'
              }
            ]}
            bannerTemplate={bannerTemplate}
            uiTemplates={toolResultTemplates}
            promptRequest={promptRequest}
            stopRespondingClick={stopResponse}
            created={onCreated}
            ref={assistInstance} showConversationHistory={true} />
        </div>
      </div>

      <div id="action-description">
        <p>This sample demonstrates a combined AI AssistView that answers prompts with streaming and generative responses. Attach files, speak a prompt, switch models and agent modes, and review citations, context usage, history, plans, checkpoints, voice mode, and skills and connectors.</p>
      </div>
      <div id="description">
        <p>In this example, the overview composes several AI AssistView features in one layout:</p>
        <ul>
          <li><code>bannerTemplate</code> shows the empty-state banner.</li>
          <li><code>enableStreaming</code> and <code>addPromptResponse</code> stream the answer. <code>stopRespondingClick</code> cancels it.</li>
          <li>A seeded prompt uses thinking, text, and a generated interface. <code>uiTemplates</code> renders the <code>weather-chart</code> type.</li>
          <li><code>enableAttachments</code> and <code>attachmentSettings</code> allow file upload and removal.</li>
          <li><code>speechToTextSettings</code> enables voice input. <code>responseToolbarSettings</code> adds Copy, Like, Dislike, Read Aloud, and Regenerate.</li>
          <li><code>models</code> and <code>selectedModel</code> choose the model for the next prompt.</li>
          <li><code>agentModeSettings</code> switches agent mode from the prompt input.</li>
          <li><code>showCitations</code> renders source chips from the response <code>sources</code>.</li>
          <li><code>contextWindowSettings</code> shows how much of the model window the conversation uses.</li>
          <li><code>conversationHistory</code> and <code>activeConversationId</code> list and open earlier chats.</li>
          <li><code>showPlanProgress</code>, <code>updatePlan</code>, and <code>updatePlanItem</code> show step progress. <code>showCheckpoints</code> and <code>addCheckpoint</code> mark a restorable response state.</li>
          <li><code>voiceSettings</code> enables voice-to-voice conversation.</li>
          <li><code>skills</code>, <code>connectors</code>, and <code>allowCustomConnectors</code> support <code>/</code> skills, <code>@</code> connectors, and the Skills & connectors view.</li>
        </ul>
      </div>
    </div>
  );
};

export default Overview;