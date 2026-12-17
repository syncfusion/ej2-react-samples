import * as React from 'react';
import {
    ScheduleComponent, Day, TimelineViews, Month, Resize, DragAndDrop, Summary, Inject,
    ActionEventArgs, PopupOpenEventArgs
} from '@syncfusion/ej2-react-schedule';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { createElement } from '@syncfusion/ej2-base';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { SampleBase } from '../common/sample-base';
import './summary.css';

/**
 * Schedule Multi Summary sample
 */

const members: Record<string, any>[] = [
    { id: 1, text: 'Amelia Watson', teamId: 1, role: 'Tech Lead', color: '#357cd2' },
    { id: 2, text: 'Daniel Carter', teamId: 1, role: 'Developer', color: '#5978ee' },
    { id: 3, text: 'Isla Turner', teamId: 2, role: 'UX Designer', color: '#df5286' },
    { id: 4, text: 'Leo Parker', teamId: 2, role: 'UI Designer', color: '#865fcf' },
    { id: 5, text: 'Oscar Reed', teamId: 3, role: 'Support Engineer', color: '#1aaa55' },
    { id: 6, text: 'Ruby Nash', teamId: 3, role: 'Success Manager', color: '#00bdae' },
    { id: 7, text: 'Ethan Scott', teamId: 1, role: 'Senior Developer', color: '#ea7a57' },
    { id: 8, text: 'Sophia Green', teamId: 2, role: 'Product    Designer', color: '#7fa900' },
    { id: 9, text: 'Liam Cooper', teamId: 3, role: 'Support     Specialist', color: '#8e24aa' },
    { id: 10, text: 'Mia Brooks', teamId: 1, role: 'QA Engineer', color: '#f57c00' }
];

/* Billing rate per hour for each team, used to calculate the revenue KPI. */
const hourlyRate: Record<number, number> = { 1: 120, 2: 95, 3: 60 };

const subjects: Record<number, string[]> = {
    1: ['Sprint Planning', 'Feature Development', 'Code Review', 'Architecture Review', 'Release Readiness'],
    2: ['Design Sprint', 'Prototype Review', 'User Research', 'Design System Update', 'Usability Testing'],
    3: ['Customer Onboarding', 'Ticket Triage', 'Escalation Call', 'Product Training', 'Feedback Review']
};

/* The week always starts on Monday of the current week, so the sample shows live data. */
const today: Date = new Date();
const weekStart: Date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));

/* Deterministic pseudo random generator keeps the layout stable between renders of the same day. */
const seeded = (seed: number): number => {
    const x: number = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

/* Appointments are generated between 8 AM and 6 PM, so a working day has 10 hours of capacity. */
const OFFICE_START_HOUR: number = 8;
const OFFICE_END_HOUR: number = 18;
const dayHours: number = OFFICE_END_HOUR - OFFICE_START_HOUR;

/* Generates appointments for every member for the full month, including the current day. */
const buildAppointments = (): Record<string, any>[] => {
    const data: Record<string, any>[] = [];
    let id: number = 1;
    const daySeed: number = weekStart.getFullYear() * 400 + weekStart.getMonth() * 31 + weekStart.getDate();
    members.forEach((member: Record<string, any>) => {
        for (let day: number = 0; day < 31; day++) {
            const weekend: boolean = day > 4;
            const count: number = weekend ? (seeded(daySeed + member.id * 7 + day) > 0.7 ? 1 : 0)
                : 2 + Math.floor(seeded(daySeed + member.id * 11 + day * 3) * 3);
            let cursor: number = 10 + Math.floor(seeded(daySeed + member.id + day) * 2);
            for (let i: number = 0; i < count; i++) {
                const duration: number = 1 + Math.floor(seeded(daySeed + member.id * 5 + day * 13 + i) * 3) * 0.5 + (i % 2) * 0.5;
                if (cursor + duration > 18) {
                    break;
                }
                const start: Date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + day);
                start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                const pool: string[] = subjects[member.teamId];
                data.push({
                    Id: id++,
                    Subject: pool[(member.id + day + i) % pool.length],
                    StartTime: start,
                    EndTime: new Date(start.getTime() + duration * 3600000),
                    Revenue: Math.round(duration * hourlyRate[member.teamId]),
                    MemberId: member.id
                });
                cursor += duration + 0.5 + Math.floor(seeded(daySeed + i + day) * 2) * 0.5;
            }
        }
    });
    return data;
};

const resources: Record<string, any>[] = [
    {
        field: 'MemberId', title: 'Member', name: 'Members', allowMultiple: false,
        dataSource: members, textField: 'text', idField: 'id', colorField: 'color'
    }
];

/* Calculates the KPIs of a summary cell from the events inside its time range and resource scope. */
const calculate = (args: any): Record<string, number> => {
    const rangeStart: number = args.startTime.getTime();
    const rangeEnd: number = args.endTime.getTime();
    let hours: number = 0;
    let revenue: number = 0;
    const list: Record<string, any>[] = args.eventData || [];
    list.forEach((item: Record<string, any>) => {
        const start: number = new Date(item.StartTime).getTime();
        const end: number = new Date(item.EndTime).getTime();
        const overlap: number = Math.max(0, Math.min(end, rangeEnd) - Math.max(start, rangeStart)) / 3600000;
        hours += overlap;
        revenue += (overlap / ((end - start) / 3600000)) * (Number(item.Revenue) || 0);
    });
    /* Capacity: working hours of the cell range multiplied by the members covered by the cell. */
    const rangeHours: number = (rangeEnd - rangeStart) / 3600000;
    const days: number = args.shownDates ? args.shownDates.length : 1;
    const headcount: number = args.resourceData ? 1 : members.length;
    const capacity: number = (rangeHours > dayHours ? days * dayHours : rangeHours * days) * headcount;
    return {
        count: list.length,
        hours: Math.round(hours * 10) / 10,
        revenue: Math.round(revenue * 100) / 100,
        capacity: capacity,
        utilization: capacity > 0 ? Math.min(100, Math.round((hours / capacity) * 100)) : 0
    };
};

/*
 * Ensures that an event remains within the visible working hours
 * and does not continue into another day.
 */
const isWithinSchedulerHours = (eventData: Record<string, any>): boolean => {
    if (!eventData || !eventData.StartTime || !eventData.EndTime) {
        return false;
    }
    const start: Date = new Date(eventData.StartTime);
    const end: Date = new Date(eventData.EndTime);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start || eventData.IsAllDay) {
        return false;
    }
    const isSameDate: boolean =
        start.getFullYear() === end.getFullYear() &&
        start.getMonth() === end.getMonth() &&
        start.getDate() === end.getDate();
    if (!isSameDate) {
        return false;
    }
    const startBoundary: Date = new Date(start.getFullYear(), start.getMonth(), start.getDate(), OFFICE_START_HOUR, 0, 0, 0);
    const endBoundary: Date = new Date(start.getFullYear(), start.getMonth(), start.getDate(), OFFICE_END_HOUR, 0, 0, 0);
    return start >= startBoundary && end <= endBoundary;
};

const money = (value: number): string => '$' + (value >= 1000 ? (value / 1000).toFixed(1) + 'k' : String(value));
const level = (percent: number): string => percent >= 70 ? 'high' : percent >= 35 ? 'medium' : percent > 0 ? 'low' : 'none';

/* One KPI line: label on the left, value on the right. */
const kpi = (label: string, value: string, className?: string): JSX.Element => (
    <div className={'summary-kpi' + (className ? ' ' + className : '')}>
        <span className='summary-kpi-label'>{label}</span>
        <span className='summary-kpi-value'>{value}</span>
    </div>
);

/* Value with a small caption below it, used by the compact column cell. */
const stat = (label: string, value: string): JSX.Element => (
    <div className='summary-stat'>
        <span className='summary-kpi-value'>{value}</span>
        <span className='summary-kpi-label'>{label}</span>
    </div>
);

const rowLabelTemplate = (): JSX.Element => (
    <div className='summary-label'>
        {['Events', 'Hours', 'Revenue'].map((name: string) => <span key={name} className='summary-label-line'>{name}</span>)}
    </div>
);

const columnLabelTemplate = (): JSX.Element => (
    <div className='summary-label summary-label-column'>Summary</div>
);

const resourceHeaderTemplate = (data: any): JSX.Element => {
    const item: any = data.resourceData;
    const name: string = String(item[data.resource.textField]);
    return (
        <div className='summary-resource'>
            <span className='summary-avatar' style={{ background: item.color }}>{name.charAt(0)}</span>
            <span className='summary-resource-info'>
                <span className='summary-resource-name'>{name}</span>
                {item.role ? <span className='summary-resource-role'>{String(item.role)}</span> : null}
            </span>
        </div>
    );
};

export class SummarySample extends SampleBase<{}, {}> {
    private scheduleObj: ScheduleComponent;
    private dialogObj: DialogComponent;
    private needsRefresh: boolean = true;
    private selectedDate: Date = new Date();
    private eventData: Record<string, any>[] = buildAppointments();

    /* The Day view has narrow cells, so it uses a compact layout: values only, labelled by the summary headers. */
    private isCompact(): boolean {
        return this.scheduleObj ? this.scheduleObj.currentView === 'Day' : false;
    }

    /* Summary row cell: Events, Hours and Revenue of one day (Day) or one week (Timeline Week). */
    private rowTemplate(args: any): JSX.Element {
        if (args.mode !== 'Refresh') { return null; }
        const m: Record<string, number> = calculate(args);
        const compact: boolean = this.isCompact();
        return (
            <div className={'summary-cell summary-row-cell level-' + level(m.utilization)}>
                {compact ? <span className='summary-value'>{m.count}</span> : kpi('Events', String(m.count))}
                {compact ? <span className='summary-value'>{m.hours + 'h'}</span> : kpi('Hours', m.hours + 'h')}
                {compact ? <span className='summary-value'>{money(m.revenue)}</span> : kpi('Revenue', money(m.revenue))}
            </div>
        );
    }

    /* Summary column cell: Tasks, Hours and Utilization of one resource row (Timeline Week) or one time slot (Day). */
    private columnTemplate(args: any): JSX.Element {
        if (args.mode !== 'Refresh') { return null; }
        const m: Record<string, number> = calculate(args);
        if (this.isCompact()) {
            return (
                <div className={'summary-cell summary-column-cell summary-compact level-' + level(m.utilization)}>
                    {stat('Tasks', String(m.count))}
                    {stat('Hours', m.hours + 'h')}
                    {stat('Util', m.utilization + '%')}
                </div>
            );
        }
        return (
            <div className={'summary-cell summary-column-cell level-' + level(m.utilization)}>
                {kpi('Tasks', String(m.count))}
                {kpi('Hours', m.hours + 'h')}
                {kpi('Util', m.utilization + '%', 'summary-util')}
                <div className='summary-bar'>
                    <div className='summary-bar-fill' style={{ width: m.utilization + '%' }}></div>
                </div>
            </div>
        );
    }

    /* Grand total cell where the summary row and the summary column meet. */
    private totalTemplate(args: any): JSX.Element {
        if (args.mode !== 'Refresh') { return null; }
        const m: Record<string, number> = calculate(args);
        return (
            <div className='summary-cell summary-total'>
                {kpi('Events', String(m.count))}
                {kpi('Hours', m.hours + 'h')}
                {kpi('Revenue', money(m.revenue))}
            </div>
        );
    }

    /* Month view: the summary row shows the tasks of each day, the grand total shows the hours of the month. */
    private monthRowTemplate(args: any): JSX.Element {
        if (args.mode !== 'Refresh') { return null; }
        const m: Record<string, number> = calculate(args);
        return (
            <div className={'summary-cell summary-row-cell summary-month-cell level-' + level(m.utilization)}>
                <span className='summary-value'>{m.count + ' Tasks'}</span>
            </div>
        );
    }

    private monthTotalTemplate(args: any): JSX.Element {
        if (args.mode !== 'Refresh') { return null; }
        const m: Record<string, number> = calculate(args);
        return (
            <div className='summary-cell summary-total'>
                {kpi('Hours', m.hours + 'h')}
            </div>
        );
    }

    private showHoursDialog(): void {
        if (!this.dialogObj.visible) {
            this.dialogObj.show();
        }
    }

    /* Custom editor field: the Revenue of the appointment is edited along with the other event fields. */
    private onPopupOpen(args: PopupOpenEventArgs): void {
        if (args.type !== 'Editor' || args.element.querySelector('.e-revenue-container')) { return; }
        const row: HTMLElement = createElement('div', { className: 'custom-field-row e-revenue-container' });
        const formElement: HTMLElement = args.element.querySelector('.e-schedule-form') as HTMLElement;
        formElement.firstChild.insertBefore(row, args.element.querySelector('.e-title-location-row').nextSibling);
        const container: HTMLElement = createElement('div', { className: 'custom-field-container' });
        const input: HTMLInputElement = createElement('input', {
            className: 'e-field', attrs: { name: 'Revenue' }
        }) as HTMLInputElement;
        container.appendChild(input);
        row.appendChild(container);
        new NumericTextBox({
            value: args.data && args.data.Revenue ? Number(args.data.Revenue) : 0,
            min: 0, format: 'c0', floatLabelType: 'Always', placeholder: 'Revenue'
        }).appendTo(input);
        /* NumericTextBox moves the name to its hidden input, so restore it to keep the field readable by the editor. */
        input.setAttribute('name', 'Revenue');
    }

    private onActionBegin(args: ActionEventArgs): void {
        if (args.requestType !== 'eventCreate' && args.requestType !== 'eventChange') {
            return;
        }
        const changedEvents: Record<string, any>[] = Array.isArray(args.data) ? args.data : [args.data];
        for (let index: number = 0; index < changedEvents.length; index++) {
            if (!isWithinSchedulerHours(changedEvents[index])) {
                args.cancel = true;
                this.showHoursDialog();
                return;
            }
        }
    }

    private onDataBound(): void {
        /* refreshEvents triggers dataBound again, so it is called once per render (initial and after navigation). */
        if (this.needsRefresh) {
            this.needsRefresh = false;
            this.scheduleObj.refreshEvents();
        }
    }

    private onActionComplete(args: ActionEventArgs): void {
        /* Re-arm the single refresh so the summary is recalculated after a view switch or date navigation. */
        if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
            this.needsRefresh = true;
        }
    }

    public render() {
        const summaryRow: Record<string, any> = {
            enable: true, cellUnit: 'Week', template: this.rowTemplate.bind(this),
            labelTemplate: rowLabelTemplate, totalTemplate: this.totalTemplate.bind(this)
        };
        const summaryColumn: Record<string, any> = {
            enable: true, template: this.columnTemplate.bind(this), labelTemplate: columnLabelTemplate
        };
        const daySummaryColumn: Record<string, any> = {
            enable: true, cellUnit: 'MajorSlot', template: this.columnTemplate.bind(this), labelTemplate: columnLabelTemplate
        };
        const timelineSummaryRow: Record<string, any> = {
            enable: true, cellUnit: 'Hour', template: this.rowTemplate.bind(this),
            labelTemplate: rowLabelTemplate, totalTemplate: this.totalTemplate.bind(this)
        };
        const monthSummaryRow: Record<string, any> = {
            enable: true, template: this.monthRowTemplate.bind(this), totalTemplate: this.monthTotalTemplate.bind(this)
        };
        const views: Record<string, any>[] = [
            {
                option: 'Day',
                displayName: 'Day',
                timeScale: { enable: true, interval: 60, slotCount: 2 },
                summaryRow: summaryRow,
                summaryColumn: daySummaryColumn,
                group: { resources: ['Members'] }
            },
            {
                option: 'Month',
                displayName: 'Month',
                summaryRow: monthSummaryRow,
                summaryColumn: summaryColumn
            },
            {
                option: 'TimelineWeek',
                displayName: 'Timeline Week',
                resourceHeaderTemplate: resourceHeaderTemplate,
                timeScale: { enable: true, interval: 120, slotCount: 4 },
                summaryRow: timelineSummaryRow,
                summaryColumn: summaryColumn,
                group: { resources: ['Members'] }
            }
        ];

        return (
            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='control-wrapper'>
                        <ScheduleComponent cssClass='summary-schedule' width='100%' height='650px'
                            ref={schedule => this.scheduleObj = schedule}
                            selectedDate={this.selectedDate} currentView='TimelineWeek' firstDayOfWeek={1}
                            startHour='08:00' endHour='18:00' timeScale={{ enable: true, interval: 120, slotCount: 1 }}
                            allowDragAndDrop={true} allowResizing={false} allowOverlap={false} rowAutoHeight={false}
                            resources={resources} views={views} showQuickInfo={false}
                            eventSettings={{ dataSource: this.eventData }}
                            popupOpen={this.onPopupOpen.bind(this)} actionBegin={this.onActionBegin.bind(this)}
                            dataBound={this.onDataBound.bind(this)} actionComplete={this.onActionComplete.bind(this)}>
                            <Inject services={[Day, TimelineViews, Month, Resize, DragAndDrop, Summary]} />
                        </ScheduleComponent>
                        <DialogComponent ref={dialog => this.dialogObj = dialog} header='Outside Working Hours'
                            content='Events can only be scheduled within working hours'
                            width='420px' isModal={true} visible={false} showCloseIcon={true} closeOnEscape={true} target='body'
                            buttons={[{ click: () => this.dialogObj.hide(), buttonModel: { content: 'OK', isPrimary: true } }]} />
                    </div>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates a summary row and summary column that show multiple KPIs in the Scheduler. In this sample,
                        the summary row shows the appointments, hours, and revenue for each time slot, and the
                        summary column shows the tasks, hours, and utilization for each team member in Timeline week view. In the Day view, the summary row
                        covers the whole day, and the summary column covers each hour. In the Month view, the summary row shows the number of tasks for each day,
                        and the grand total cell shows the total hours for the month.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The <code>Summary</code> module is injected, and the summary is enabled with the <code>enable</code> option of
                        <code>summaryRow</code> and <code>summaryColumn</code>, configured separately for each view. The
                        <code>cellUnit</code> option defines the range each summary cell covers. In the Day view, the summary row uses
                        <code>Week</code> (the whole day) and the summary column uses <code>MajorSlot</code> (one hour). In the
                        Timeline Week view, the summary row uses <code>Hour</code> (one time slot) and the summary column uses the default
                        cell unit (one team member row). The grand total is shown where the summary row and column meet.
                    </p>
                    <p>
                        The Month view has a summary row only, with a <code>template</code> that shows the number of tasks for each day and a
                        <code>totalTemplate</code> that shows the hours for the visible month. The <code>group</code> option is set on the
                        Day and Timeline Week views, so the Month view is not grouped by resource.
                    </p>
                    <p>
                        Summary cells are rendered with the <code>template</code>, <code>labelTemplate</code>, and
                        <code>totalTemplate</code> options. The template receives the time range, resource data, and appointments of
                        the cell, so several KPIs can be shown in one cell.
                    </p>
                    <p>
                        Looking for a complete overview of the React Scheduler component, including its features, documentation, demos, and pricing?
                        Visit the <a target='_blank' href='https://www.syncfusion.com/scheduler-sdk/react-scheduler'>React Scheduler</a> page.
                    </p>
                </div>
            </div>
        );
    }
}
