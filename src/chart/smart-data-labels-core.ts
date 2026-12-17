/**
 * Shared chart logic for the Smart Data Labels sample (class and functional components).
 * Solar's share of electricity generation, where several countries' lines converge.
 */
import {
    Chart, LineSeries, Category, DataLabel, Legend, Tooltip, Highlight, ILoadedEventArgs, ITextRenderEventArgs,
    ILegendClickEventArgs, SeriesModel, ChartShape, SeriesOverlapAction, RelocatePointerShape
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
Chart.Inject(LineSeries, Category, DataLabel, Legend, Tooltip, Highlight);

export interface SmartDataLabelsController {
    setSmartLabels(value: boolean): void;
    setOverlap(value: SeriesOverlapAction): void;
    setPointer(value: RelocatePointerShape): void;
    setDuplicates(value: boolean): void;
    setOpacity(value: number): void;
    destroy(): void;
}

export function createSmartDataLabels(container: HTMLElement, loadChartTheme: (args: ILoadedEventArgs) => void): SmartDataLabelsController {
    const YEARS: number[] = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
    const SOLAR_SHARE_DATA: { [name: string]: number[] } = {
        'China': [0.7, 1.1, 1.8, 2.5, 3.0, 3.4, 3.8, 4.8, 6.2, 8.3, 11.1],
        'India': [0.5, 0.9, 1.5, 2.4, 2.3, 3.4, 3.9, 5.3, 6.0, 7.0, 9.4],
        'Japan': [3.4, 4.1, 5.0, 5.7, 6.4, 7.5, 8.1, 8.8, 9.6, 9.5, 9.8],
        'Brazil': [0.0, 0.0, 0.1, 0.6, 1.1, 1.7, 2.6, 4.4, 7.2, 9.6, 11.8],
        'United Kingdom': [2.2, 3.1, 3.4, 3.8, 3.8, 4.0, 3.9, 4.1, 4.7, 5.2, 6.6],
    };

    /** Economies in legend order. Hidden ones can be switched on from the legend. */
    const ECONOMIES: { name: string, shape: ChartShape, visible: boolean }[] = [
        { name: 'China', shape: 'Diamond', visible: true },
        { name: 'India', shape: 'Rectangle', visible: true },
        { name: 'Japan', shape: 'Pentagon', visible: true },
        { name: 'Brazil', shape: 'InvertedTriangle', visible: true },
        { name: 'United Kingdom', shape: 'Diamond', visible: true },
    ];

    const compact: boolean = Browser.isDevice || container.offsetWidth < 600;
    const reduceMotion: boolean = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setText = (id: string, text: string): void => {
        const el: HTMLElement = document.getElementById(id);
        if (el) { el.textContent = text; }
    };
    const visibility: { [name: string]: boolean } = {};
    ECONOMIES.forEach((e: { name: string, visible: boolean }) => { visibility[e.name] = e.visible; });
    let chart: Chart;
    let overlapAction: SeriesOverlapAction = 'None';
    let pointerShape: RelocatePointerShape = 'Arrow';
    let connectorOpacity: number = 0.5;

    const buildSeries = (animate: boolean): SeriesModel[] => {
        return ECONOMIES.map((e: { name: string, shape: ChartShape }): SeriesModel => ({
            type: 'Line', name: e.name, xName: 'x', yName: 'y',
            dataSource: YEARS.map((y: number, i: number) => ({ x: String(y), y: SOLAR_SHARE_DATA[e.name][i] })),
            visible: visibility[e.name],
            width: 2,
            animation: { enable: animate && !reduceMotion },
            legendShape: 'SeriesType',
            marker: {
                visible: true, width: 8, height: 8, shape: e.shape, isFilled: true,
                // Smart labels: the same settings on every series, so collisions are resolved across all of them.
                dataLabel: {
                    visible: true, format: 'n1', position: 'Top',
                    font: { size: compact ? '9px' : '11px', fontWeight: '600' },
                    smartLabelSettings: {
                        seriesOverlapAction: overlapAction,
                        pointerShape: pointerShape,
                        connectorLineStyle: { opacity: connectorOpacity }
                    }
                }
            }
        }));
    };

    const redraw = (): void => {
        if (!chart || chart.isDestroyed) { return; }
        chart.series = buildSeries(false);
        chart.refresh();
    };

    chart = new Chart({
        title: 'Solar’s Share of Electricity Generation',
        subTitle: 'Source: Ember, Yearly Electricity Data (2015 - 2025)',
        titleStyle: { fontWeight: '600', size: compact ? '14px' : '16px' },
        subTitleStyle: { size: compact ? '11px' : '12px' },
        primaryXAxis: { valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 } },
        primaryYAxis: {
            minimum: 0, labelFormat: '{value}%', title: 'Share of generation', rangePadding: 'Round',
            lineStyle: { width: 0 }, majorTickLines: { width: 0 }, majorGridLines: { dashArray: '4,4' }
        },
        chartArea: { border: { width: 0 } },
        series: buildSeries(true),
        // Chart-level smart labels: collision detection against labels, markers, series shapes and chart bounds.
        enableSmartLabels: true,
        // Keep a single label when two series share a point and the same text (World and United States overlap often).
        showDuplicateLabels: false,
        legendSettings: { visible: true, position: 'Top', enableHighlight: true, toggleVisibility: true },
        tooltip: { enable: true, shared: true, header: '<b>${point.x}</b>', format: '${series.name}: <b>${point.y}</b>' },
        height: compact ? '460px' : '540px',
        textRender: (args: ITextRenderEventArgs) => { args.text = args.text + '%'; },
        legendClick: (args: ILegendClickEventArgs) => {
            visibility[args.series.name] = !args.series.visible;
        },
        load: (args: ILoadedEventArgs) => { loadChartTheme(args); },
        loaded: () => {
            const visibleSeries: number = ECONOMIES.filter((e: { name: string }) => visibility[e.name]).length;
            const labels: number = container.querySelectorAll('[id*="_Text_"]').length;
            setText('csl-count', labels + ' of ' + visibleSeries * YEARS.length + ' labels placed for ' +
                visibleSeries + ' economies');
        }
    });
    chart.appendTo(container);

    return {
        setSmartLabels: (value: boolean): void => { if (chart) { chart.enableSmartLabels = value; redraw(); } },
        setOverlap: (value: SeriesOverlapAction): void => { overlapAction = value; redraw(); },
        setPointer: (value: RelocatePointerShape): void => { pointerShape = value; redraw(); },
        setDuplicates: (value: boolean): void => { if (chart) { chart.showDuplicateLabels = value; redraw(); } },
        setOpacity: (value: number): void => { connectorOpacity = value; redraw(); },
        destroy: (): void => {
            if (chart && !chart.isDestroyed) { chart.destroy(); }
            chart = null;
        }
    };
}
