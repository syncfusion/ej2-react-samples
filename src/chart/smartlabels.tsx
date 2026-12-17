/**
 * Smart data labels for a crowded pie: world GDP by economy (World Bank).
 */
import * as React from 'react';
import { Browser, Internationalization } from '@syncfusion/ej2-base';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';
import {
    AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, AccumulationLegend,
    PieSeries, AccumulationTooltip, AccumulationDataLabel, IAccLoadedEventArgs, IAccResizeEventArgs, IAccPointRenderEventArgs, IAccTextRenderEventArgs, IAccTooltipRenderEventArgs,
    IPointEventArgs, ConnectorType
} from '@syncfusion/ej2-react-charts';
import { SwitchComponent, ChangeEventArgs as SwitchChangeArgs } from '@syncfusion/ej2-react-buttons';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { loadAccumulationChartTheme } from './theme-color';

/**
 * World Bank GDP (current US$, indicator NY.GDP.MKTP.CD, CC BY 4.0), latest value per economy, captured 2026-12-01.
 * Regional and income aggregates are removed and the rows are sorted by GDP, largest first.
 * Each row: [economy name, year, GDP in US$].
 */
const GDP_DATA: [string, number, number][] = [
    ["United States", 2025, 30769700000000],
    ["China", 2025, 19498039388043],
    ["Germany", 2025, 5050922925047],
    ["Japan", 2025, 4435162999977],
    ["United Kingdom", 2025, 4002587541846],
    ["India", 2025, 3956067115772],
    ["France", 2025, 3366315927447],
    ["Russian Federation", 2025, 2561310169359],
    ["Italy", 2025, 2551556954100],
    ["Canada", 2025, 2319899772426],
    ["Brazil", 2025, 2279920092492],
    ["Spain", 2025, 1906453309986],
    ["Korea, Rep.", 2025, 1872374961553],
    ["Mexico", 2025, 1832641364776],
    ["Australia", 2025, 1798518933689],
    ["Turkiye", 2025, 1597293229287],
    ["Indonesia", 2025, 1445642584164],
    ["Netherlands", 2025, 1332767651100],
    ["Saudi Arabia", 2025, 1276942933333],
    ["Switzerland", 2025, 1043529899251],
    ["Poland", 2025, 1035491784197],
    ["Belgium", 2025, 725466462860],
    ["Ireland", 2025, 721701359046],
    ["Argentina", 2025, 683097891619],
    ["Sweden", 2025, 668998664082],
    ["Israel", 2025, 610777842874],
    ["Singapore", 2025, 603869516999],
    ["Austria", 2025, 579470021095],
    ["Thailand", 2025, 577009981112],
    ["United Arab Emirates", 2024, 552324919096],
    ["Norway", 2025, 530755719439],
    ["Viet Nam", 2025, 514697215165],
    ["Philippines", 2025, 487086123720],
    ["Malaysia", 2025, 472193128645],
    ["Denmark", 2025, 462526660468],
    ["Colombia", 2025, 457410034203],
    ["Bangladesh", 2025, 456319229256],
    ["Romania", 2025, 428677977855],
    ["Hong Kong SAR, China", 2025, 427310315922],
    ["South Africa", 2025, 427184325997],
    ["Pakistan", 2025, 407307214476],
    ["Czechia", 2025, 391026962800],
    ["Egypt, Arab Rep.", 2025, 365254630180],
    ["Iran, Islamic Rep.", 2025, 362682115433],
    ["Chile", 2025, 357371159575],
    ["Portugal", 2025, 346639825142],
    ["Peru", 2025, 334854659182],
    ["Finland", 2025, 317039368820],
    ["Kazakhstan", 2025, 306239209650],
    ["Nigeria", 2025, 290794361542],
    ["Algeria", 2025, 287031225988],
    ["Greece", 2025, 280635521324],
    ["New Zealand", 2025, 264057413740],
    ["Iraq", 2025, 254367293538],
    ["Hungary", 2025, 246490213513],
    ["Qatar", 2025, 215559615385],
    ["Ukraine", 2025, 214233312784],
    ["Morocco", 2025, 182374250612],
    ["Kuwait", 2025, 157209026926],
    ["Slovak Republic", 2025, 154530066507],
    ["Uzbekistan", 2025, 147038081129],
    ["Kenya", 2025, 135941278879],
    ["Bulgaria", 2025, 130777235530],
    ["Ecuador", 2025, 130320560400],
    ["Puerto Rico (US)", 2025, 129368484000],
    ["Dominican Republic", 2025, 127407463759],
    ["Ethiopia", 2025, 126358758448],
    ["Guatemala", 2025, 123306008821],
    ["Angola", 2025, 122174889424],
    ["Ghana", 2025, 114209905279],
    ["Oman", 2025, 109604780696],
    ["Sri Lanka", 2025, 108825231671],
    ["Croatia", 2025, 105060182186],
    ["Costa Rica", 2025, 102904921157],
    ["Luxembourg", 2025, 101157829491],
    ["Serbia", 2025, 99953324473],
    ["Cote d'Ivoire", 2025, 99773555666],
    ["Venezuela, RB", 2025, 99661244156],
    ["Lithuania", 2025, 95210150818],
    ["Belarus", 2025, 93397215864],
    ["Congo, Dem. Rep.", 2025, 91030531317],
    ["Panama", 2025, 90462600000],
    ["Tanzania", 2025, 90143496090],
    ["Uruguay", 2025, 85347696278],
    ["Myanmar", 2025, 81665773810],
    ["Slovenia", 2025, 79648204979],
    ["Azerbaijan", 2025, 75937647059],
    ["Bolivia", 2025, 64768947525],
    ["Uganda", 2025, 61985829288],
    ["Jordan", 2025, 61610052535],
    ["Sudan", 2025, 60162634574],
    ["Cameroon", 2025, 58933453924],
    ["Tunisia", 2025, 57502836548],
    ["Macao SAR, China", 2025, 52061007670],
    ["Cambodia", 2025, 51267065843],
    ["Zimbabwe", 2025, 51215643906],
    ["Turkmenistan", 2025, 49828621356],
    ["Paraguay", 2025, 49278227554],
    ["Bahrain", 2025, 48965725532],
    ["Latvia", 2025, 48618869160],
    ["Libya", 2025, 48098909614],
    ["Estonia", 2025, 47030833799],
    ["Nepal", 2025, 45489810283],
    ["Cyprus", 2025, 41225787247],
    ["Honduras", 2025, 39601409103],
    ["Iceland", 2025, 38582528789],
    ["Georgia", 2025, 38143612855],
    ["Senegal", 2025, 37006536238],
    ["El Salvador", 2025, 36708110000],
    ["Bosnia and Herzegovina", 2025, 32599982936],
    ["Papua New Guinea", 2025, 32498658654],
    ["Haiti", 2025, 32077278409],
    ["Albania", 2025, 30540188271],
    ["Mali", 2025, 30069148581],
    ["Armenia", 2025, 29243452882],
    ["Zambia", 2025, 28879806220],
    ["Guinea", 2025, 28346024753],
    ["Malta", 2025, 27771821561],
    ["Burkina Faso", 2025, 27627297461],
    ["Guyana", 2025, 27097477218],
    ["Lebanon", 2024, 25971643441],
    ["Trinidad and Tobago", 2025, 25942749718],
    ["Mongolia", 2025, 25369107325],
    ["Benin", 2025, 24566420904],
    ["Jamaica", 2025, 22704903218],
    ["Kyrgyz Republic", 2025, 22623752095],
    ["Mozambique", 2025, 22337997046],
    ["Nicaragua", 2025, 22237167113],
    ["Niger", 2025, 21646191388],
    ["Chad", 2025, 21472835225],
    ["Gabon", 2025, 21427119323],
    ["Moldova", 2025, 20351796275],
    ["Botswana", 2025, 19928479839],
    ["Madagascar", 2025, 19620352036],
    ["North Macedonia", 2025, 19101199817],
    ["Lao PDR", 2025, 18302970219],
    ["Afghanistan", 2024, 17778508876],
    ["Tajikistan", 2025, 17660626562],
    ["West Bank and Gaza", 2025, 17167100000],
    ["Rwanda", 2025, 16372132990],
    ["Congo, Rep.", 2025, 16306633779],
    ["Mauritius", 2025, 16157804492],
    ["Bahamas, The", 2024, 15832800000],
    ["Namibia", 2025, 15080340654],
    ["Brunei Darussalam", 2025, 15031980994],
    ["Malawi", 2025, 14918276698],
    ["Somalia, Fed. Rep.", 2025, 12995200000],
    ["Equatorial Guinea", 2025, 12823210426],
    ["Kosovo", 2025, 12456403307],
    ["Togo", 2025, 11889949067],
    ["Mauritania", 2025, 11679910946],
    ["Monaco", 2024, 11125788838],
    ["Montenegro", 2025, 9232801465],
    ["Bermuda", 2024, 9194499000],
    ["Liechtenstein", 2024, 8905764270],
    ["New Caledonia", 2024, 8548919387],
    ["Barbados", 2025, 8016550000],
    ["Cayman Islands", 2024, 7765336505],
    ["Maldives", 2025, 7741066861],
    ["Sierra Leone", 2025, 7464157904],
    ["French Polynesia", 2024, 6323716355],
    ["Fiji", 2025, 6198013062],
    ["Liberia", 2025, 5245938900],
    ["Eswatini", 2025, 5160679613],
    ["Djibouti", 2025, 4624533092],
    ["Suriname", 2025, 4523657797],
    ["Andorra", 2025, 4500982732],
    ["Aruba", 2024, 4167588070],
    ["Faroe Islands", 2024, 4052937170],
    ["Bhutan", 2025, 3579320145],
    ["Curacao", 2024, 3561178212],
    ["Burundi", 2025, 3364713864],
    ["Belize", 2025, 3326500000],
    ["Central African Republic", 2025, 3066109226],
    ["Cabo Verde", 2025, 3056630435],
    ["St. Lucia", 2025, 2656444444],
    ["Gambia, The", 2025, 2593673988],
    ["Lesotho", 2025, 2573572920],
    ["Guinea-Bissau", 2025, 2527930273],
    ["Seychelles", 2025, 2387022853],
    ["Antigua and Barbuda", 2025, 2338196296],
    ["Timor-Leste", 2025, 1902180258],
    ["Sint Maarten (Dutch part)", 2025, 1887728480],
    ["Comoros", 2025, 1814920856],
    ["Solomon Islands", 2025, 1749572443],
    ["Turks and Caicos Islands", 2024, 1745378000],
    ["Grenada", 2025, 1420173229],
    ["Vanuatu", 2025, 1353658841],
    ["Samoa", 2025, 1287936622],
    ["St. Vincent and the Grenadines", 2025, 1255222222],
    ["St. Kitts and Nevis", 2025, 1183514815],
    ["Sao Tome and Principe", 2025, 981293587],
    ["Dominica", 2025, 723859259],
    ["Tonga", 2025, 679218219],
    ["Micronesia, Fed. Sts.", 2025, 501797600],
    ["Kiribati", 2025, 349227254],
    ["Palau", 2025, 345000000],
    ["Marshall Islands", 2025, 308000000],
    ["Naoero", 2025, 176040044],
    ["Tuvalu", 2025, 57345435]
];

export interface Economy { name: string; year: number; gdp: number; rank: number; }

const economies: Economy[] = GDP_DATA.map((row: [string, number, number], i: number) =>
    ({ name: row[0], year: row[1], gdp: row[2], rank: i + 1 }));
const latestYear: number = economies.reduce((max: number, e: Economy) => Math.max(max, e.year), 0);
const byName: { [name: string]: Economy } = {};
economies.forEach((e: Economy) => { byName[e.name] = e; });
const points: { x: string, y: number }[] = economies.map((e: Economy) => ({ x: e.name, y: e.gdp / 1e9 }));
/** Number formatters shared by the labels, KPIs and tooltip. */
const intl: Internationalization = new Internationalization();
const formatUsd = (value: number): string => {
    if (value >= 1e12) { return '$' + intl.formatNumber(value / 1e12, { format: 'n2' }) + ' T'; }
    if (value >= 1e9) { return '$' + intl.formatNumber(value / 1e9, { format: 'n1' }) + ' B'; }
    return '$' + intl.formatNumber(value / 1e6, { format: 'n0' }) + ' M';
};
const formatPct = (value: number): string => intl.formatNumber(value, { format: value < 0.1 ? 'n2' : 'n1' }) + '%';
const reduceMotion: boolean = typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const overflowList: { [key: string]: Object }[] = [{ value: 'Ellipsis' }, { value: 'Clip' }, { value: 'Wrap' }];
const connectorList: { [key: string]: Object }[] = [{ value: 'Line' }, { value: 'Curve' }];
const textList: { [key: string]: Object }[] = [{ text: 'Economy', value: 'name' }, { text: 'Economy and share', value: 'share' }];
const SAMPLE_CSS = `
    .sdl-shell { padding: 4px 8px 0; --sdl-line: rgba(0, 0, 0, .14); --sdl-muted: #5b6472; }
    body.dark-theme .sdl-shell, .e-dark-mode .sdl-shell, .fluent2-dark .sdl-shell, .material3-dark .sdl-shell,
    .tailwind-dark .sdl-shell, .tailwind3-dark .sdl-shell, .bootstrap5-dark .sdl-shell, .fabric-dark .sdl-shell,
    .bootstrap4-dark .sdl-shell, .highcontrast .sdl-shell { --sdl-line: rgba(255, 255, 255, .22); --sdl-muted: #cbd5e1 }
    .highcontrast .sdl-shell { --sdl-line: #ffffff; --sdl-muted: #ffffff; }
    .sdl-shell { --sdl-accent: #2563eb; --sdl-tint: rgba(37, 99, 235, .08); }
    body.dark-theme .sdl-shell, .e-dark-mode .sdl-shell, .fluent2-dark .sdl-shell, .material3-dark .sdl-shell,
    .tailwind-dark .sdl-shell, .tailwind3-dark .sdl-shell, .bootstrap5-dark .sdl-shell, .fabric-dark .sdl-shell,
    .bootstrap4-dark .sdl-shell { --sdl-accent: #60a5fa; --sdl-tint: rgba(96, 165, 250, .16); }
    .highcontrast .sdl-shell { --sdl-accent: #ffd700; --sdl-tint: rgba(255, 215, 0, .14); }
    #container { min-height: 460px; }
    .sdl-selection { margin: 4px 0 8px; font-size: 13px; min-height: 1.5em; }
    @media (max-width: 640px) {
        #container { min-height: 400px; }
    }`;

export class SmartLabels extends SampleBase<{}, {}> {
    private pie: AccumulationChartComponent;
    private labelMode: string = 'name';
    private static compactView: boolean = Browser.isDevice || (typeof window !== 'undefined' && window.innerWidth < 640);
    public state: { compact: boolean, narrow: boolean, countText: string, selection: string } = {
        compact: SmartLabels.compactView, narrow: SmartLabels.compactView, countText: String(SmartLabels.compactView ? 20 : 60),
        selection: 'Select a slice to see its rank and share.'
    };

    /** Redraw without animation after a property change (same approach as the Grouping sample). */
    private redraw(): void {
        if (!this.pie || this.pie.isDestroyed) { return; }
        this.pie.series[0].animation.enable = false;
        this.pie.refresh();
    }
    private onSmartChange(e: SwitchChangeArgs): void {
        this.pie.enableSmartLabels = e.checked;
        this.redraw();
    }
    private onCountChange(e: React.ChangeEvent<HTMLInputElement>): void {
        const value: number = +e.target.value;
        this.pie.series[0].groupTo = String(value);
        this.setState({ countText: value >= economies.length ? 'All' : String(value) });
        this.redraw();
    }
    private onOverflowChange(e: { value: string }): void {
        const label = this.pie.series[0].dataLabel;
        if (e.value === 'Wrap') { label.textWrap = 'Wrap'; } else { label.textWrap = 'Normal'; label.textOverflow = e.value as 'Ellipsis' | 'Clip'; }
        this.redraw();
    }
    private onWidthChange(e: React.ChangeEvent<HTMLInputElement>): void {
        this.pie.series[0].dataLabel.maxWidth = +e.target.value;
        this.redraw();
    }
    private onConnectorChange(e: { value: string }): void {
        this.pie.series[0].dataLabel.connectorStyle.type = e.value as ConnectorType;
        this.redraw();
    }
    private onLabelTextChange(e: { value: string }): void {
        this.labelMode = e.value;
        this.redraw();
    }
    private load(args: IAccLoadedEventArgs): void {
        loadAccumulationChartTheme(args);
        const theme: string = (args.accumulation.theme as string).toLowerCase();
        args.accumulation.series[0].border.color = /dark|highcontrast/.test(theme) ? '#1f2937' : '#ffffff';
    }
    private textRender(args: IAccTextRenderEventArgs): void {
        const name: string = String(args.point.x);
        args.text = this.labelMode === 'share' ? name + ': ' + formatPct(args.point.percentage) : name;
    }
    private tooltipRender(args: IAccTooltipRenderEventArgs): void {
        const point = args.point;
        const economy: Economy = byName[String(point.x)];
        const yearNote: string = economy && economy.year < latestYear ? ' (' + economy.year + ')' : '';
        args.text = '<b>' + point.x + '</b><br/>GDP: <b>' + formatUsd((point.y as number) * 1e9) + '</b>' + yearNote +
            '<br/>Share: <b>' + formatPct(point.percentage) + '</b>' + (economy ? '<br/>Rank: <b>#' + economy.rank + '</b>' : '');
    }
    render() {
        const { compact, narrow, countText } = this.state;
        const slices: number = compact ? 20 : 60;
    return (
        <div className='control-pane'>
            <style>{SAMPLE_CSS}</style>
            <div className='control-section row'>
                <div className='col-lg-8'>
                    <div className='sdl-shell'>
<div id='container'>
                            <AccumulationChartComponent id='sdl-pie' ref={(c: AccumulationChartComponent) => { this.pie = c; }} height={compact ? '440px' : '540px'}
                                title='World GDP by Economy (Current US$)' subTitle='Source: World Bank, GDP (current US$), 2025'
                                titleStyle={{ fontWeight: '600', size: compact ? '14px' : '16px', textAlignment: 'Center' }}
                                subTitleStyle={{ size: compact ? '11px' : '12px', textAlignment: 'Center' }}
                                enableSmartLabels={true} enableBorderOnMouseMove={false}
                                resized={(args: IAccResizeEventArgs) => this.setState({ narrow: Browser.isDevice || args.currentSize.width < 640 })}
                                legendSettings={{ visible: true, position: narrow ? 'Bottom' : 'Right', textStyle: { size: '11px' } }}
                                tooltip={{ enable: true, header: '', enableHighlight: true, enableTextWrap: true, textStyle: { size: compact ? '10px' : '12px' } }}
                                accessibility={{ accessibilityDescription: 'Pie chart of gross domestic product by economy. The largest ' + slices + ' economies are shown as slices and the rest are grouped as Others.' }}
                                pointRender={(args: IAccPointRenderEventArgs) => { args.border = { width: 1, color: args.fill }; }}
                                load={this.load.bind(this)} textRender={this.textRender.bind(this)} tooltipRender={this.tooltipRender.bind(this)}>
                                <Inject services={[AccumulationLegend, PieSeries, AccumulationTooltip, AccumulationDataLabel]} />
                                <AccumulationSeriesCollectionDirective>
                                    <AccumulationSeriesDirective type='Pie' dataSource={points} xName='x' yName='y' name='GDP' startAngle={30} endAngle={390}
                                        radius={narrow ? '40%' : '66%'} groupMode='Point' groupTo={String(slices)} legendShape='Circle'
                                        border={{ width: 0 }} animation={{ enable: !reduceMotion }}
                                        dataLabel={{
                                            visible: true, position: 'Outside', maxWidth: narrow ? 65 : 100, textOverflow: 'Ellipsis', textWrap: 'Normal',
                                            connectorStyle: { type: 'Line', length: narrow ? '8px' : '20px', width: 1 },
                                            font: { size: narrow ? '9px' : '11px', fontWeight: '500' }
                                        }} />
                                </AccumulationSeriesCollectionDirective>
                            </AccumulationChartComponent>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id='sdl-smart-label'>Smart Labels</div></td>
                                    <td style={{ width: '45%' }}><SwitchComponent id='sdl-smart' checked={true} change={this.onSmartChange.bind(this)} aria-labelledby='sdl-smart-label' /></td>
                                </tr>
                                <tr style={{ height: '60px' }}>
                                    <td style={{ width: '55%' }}><div id='sdl-count-label'>Slices Before Others <span id='sdl-count-value'>{countText}</span></div></td>
                                    <td style={{ width: '45%' }}>
                                        <input type='range' id='sdl-count' min={10} max={Math.ceil(economies.length / 10) * 10} step={10} defaultValue={slices}
                                            onChange={this.onCountChange.bind(this)} style={{ width: '100%' }} aria-labelledby='sdl-count-label' />
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id='sdl-overflow-label'>Long Labels</div></td>
                                    <td style={{ width: '45%' }}>
                                        <DropDownListComponent id='sdl-overflow' width='100%' dataSource={overflowList} fields={{ text: 'value', value: 'value' }} value='Ellipsis' change={this.onOverflowChange.bind(this)} />
                                    </td>
                                </tr>
                                <tr style={{ height: '60px' }}>
                                    <td style={{ width: '55%' }}><div id='sdl-width-label'>Maximum Label Width (px)</div></td>
                                    <td style={{ width: '45%' }}>
                                        <input type='range' id='sdl-width' min={50} max={160} step={10} defaultValue={narrow ? 65 : 100}
                                            onChange={this.onWidthChange.bind(this)} style={{ width: '100%' }} aria-labelledby='sdl-width-label' />
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id='sdl-connector-label'>Connector</div></td>
                                    <td style={{ width: '45%' }}>
                                        <DropDownListComponent id='sdl-connector' width='100%' dataSource={connectorList} fields={{ text: 'value', value: 'value' }} value='Line' change={this.onConnectorChange.bind(this)} />
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '55%' }}><div id='sdl-text-label'>Label Text</div></td>
                                    <td style={{ width: '45%' }}>
                                        <DropDownListComponent id='sdl-text' width='100%' dataSource={textList} fields={{ text: 'text', value: 'value' }} value='name' change={this.onLabelTextChange.bind(this)} />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
            <div id="action-description">
                <p>
                    This sample breaks down world GDP by economy using World Bank figures. It demonstrates how smart data
                    labels in the Accumulation Chart keep a crowded pie readable with outside placement, connectors and trimmed or
                    wrapped text.
                </p>
            </div>
            <div id="description">
                <p>
                    In this example, about two hundred economies share one pie, and most slices are only a few pixels wide. With
                    <code>enableSmartLabels</code> turned on, the chart arranges outside labels into columns on each side of the pie
                    and hides any label that cannot be placed without overlapping another. Turn the <b>Smart Labels</b> switch off to
                    compare the result.
                </p>
                <p>
                    Labels are placed with <code>dataLabel.position</code> set to <code>Outside</code> and joined to their slices
                    through <code>connectorStyle</code>, whose <code>type</code> can be <code>Line</code> or <code>Curve</code>.
                    <code>maxWidth</code> limits label width, <code>textOverflow</code> trims long names with an ellipsis or clips
                    them, and <code>textWrap</code> breaks them across lines. Series grouping through <code>groupMode</code> and
                    <code>groupTo</code> combines the smallest economies into an Others slice. The <code>textRender</code> event adds
                    the share to each label.
                </p>
                <p>
                    GDP figures come from the World Bank (CC BY 4.0) and are bundled with the sample as a static snapshot, so it works
                    offline. Hover over or tap a slice to see its value, share and rank.
                </p>
                <p style={{ fontWeight: 500 }}><b>Injecting Module</b></p>
                <p>
                    Accumulation chart component features are segregated into individual feature-wise modules. To use data labels,
                    inject <code>AccumulationDataLabel</code> using the <code>AccumulationChart.Inject(AccumulationDataLabel)</code> method.
                </p>
                <p>
                    More information on smart labels can be found in this
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/accumulation-chart/data-label/#smart-labels"
                        aria-label="Navigate to the documentation for Smart Labels in React Accumulation Chart control">documentation section</a>.
                </p>
            </div>
        </div>
    );
    }
}
