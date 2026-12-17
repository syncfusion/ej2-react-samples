import * as React from 'react';
import {
    TimelineViews, TimelineMonth, ScheduleComponent, ViewsDirective, ViewDirective, ResourcesDirective, ResourceDirective,
    Inject, Resize, DragAndDrop, Summary, PopupOpenEventArgs, EventRenderedArgs
} from '@syncfusion/ej2-react-schedule';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { TooltipComponent, TooltipEventArgs } from '@syncfusion/ej2-react-popups';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { createElement } from '@syncfusion/ej2-base';
import './group-summary.css';
import { SampleBase } from '../common/sample-base';

/**
 * Schedule group summary sample
 */

export class GroupSummary extends SampleBase<{}, {}> {
    private scheduleObj: ScheduleComponent;
    private tooltipObj: TooltipComponent;
    private collapsedOnly: boolean = false;
    private departments: Record<string, any>[] = [
        { id: 1, text: 'Cardiology', color: '#357cd2', expanded: true },
        { id: 2, text: 'Neurology', color: '#df5286', expanded: false },
        { id: 3, text: 'Orthopedics', color: '#1aaa55', expanded: true }
    ];
    private doctors: Record<string, any>[] = [
        { id: 1, text: 'Doctor John', role: 'Cardiologist', departmentId: 1, color: '#357cd2' },
        { id: 2, text: 'Doctor David', role: 'Cardiologist', departmentId: 1, color: '#5978ee' },
        { id: 3, text: 'Doctor Emma', role: 'Cardiologist', departmentId: 1, color: '#00bdae' },
        { id: 4, text: 'Doctor Sarah', role: 'Neurologist', departmentId: 2, color: '#df5286' },
        { id: 5, text: 'Doctor James', role: 'Neurologist', departmentId: 2, color: '#865fcf' },
        { id: 6, text: 'Doctor Alex', role: 'Neurologist', departmentId: 2, color: '#e56590' },
        { id: 7, text: 'Doctor Wilson', role: 'Orthopedic Surgeon', departmentId: 3, color: '#1aaa55' },
        { id: 8, text: 'Doctor Sophia', role: 'Orthopedic Surgeon', departmentId: 3, color: '#e8a317' },
        { id: 9, text: 'Doctor Noah', role: 'Orthopedic Surgeon', departmentId: 3, color: '#6f42c1' }
    ];
    private workTypes: string[] = ['Patient Consultation', 'Procedure'];
    private typeColors: Record<string, string> = { 'Patient Consultation': '#357cd2', 'Procedure': '#d9534f' };
    /* The week always starts on Monday of the current week, so the sample shows live data for the full week. */
    private today: Date = new Date();
    private weekStart: Date = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() - ((this.today.getDay() + 6) % 7));
    private daySeed: number = this.weekStart.getFullYear() * 400 + this.weekStart.getMonth() * 31 + this.weekStart.getDate();
    private data: Record<string, any>[] = this.buildAppointments();

    private seeded(seed: number): number {
        const x: number = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }

    /* Consultations and procedures between 9 AM and 5 PM for every doctor, Monday to Sunday. */
    private buildAppointments(): Record<string, any>[] {
        const data: Record<string, any>[] = [];
        let id: number = 1;
        this.doctors.forEach((doctor: Record<string, any>) => {
            for (let day: number = 0; day < 7; day++) {
                const weekend: boolean = day > 4;
                const count: number = weekend ? (this.seeded(this.daySeed + doctor.id * 7 + day) > 0.6 ? 1 : 0)
                    : 1 + Math.floor(this.seeded(this.daySeed + doctor.id * 11 + day * 3) * 3);
                let cursor: number = 9;
                for (let i: number = 0; i < count; i++) {
                    const duration: number = 1 + Math.floor(this.seeded(this.daySeed + doctor.id * 5 + day * 13 + i) * 3);
                    if (cursor + duration > 17) { break; }
                    const start: Date = new Date(this.weekStart.getFullYear(), this.weekStart.getMonth(), this.weekStart.getDate() + day, cursor, 0, 0);
                    const type: string = this.seeded(this.daySeed + doctor.id * 3 + day * 5 + i) > 0.75 ? 'Procedure' : 'Patient Consultation';
                    data.push({
                        Id: id++,
                        Subject: type,
                        Type: type,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 3600000),
                        DoctorId: doctor.id,
                        DepartmentId: doctor.departmentId
                    });
                    cursor += duration + Math.floor(this.seeded(this.daySeed + i + day + doctor.id) * 2);
                }
            }
        });
        return data;
    }

    /* Group summary cell: appointments (one patient each) of all doctors in the department for the cell range.
       When "Collapsed Only" is checked, the cell is shown only if args.isCollapsed is true. */
    private groupSummaryTemplate(args: any): JSX.Element {
        if (args.mode !== 'Refresh') { return null; }
        if (this.collapsedOnly && !args.isCollapsed) { return null; }
        const list: Record<string, any>[] = args.eventData || [];
        if (!list.length) { return null; }
        const doctorCounts: Record<string, number> = {};
        list.forEach((appointment: Record<string, any>) => {
            doctorCounts[appointment.DoctorId] = (doctorCounts[appointment.DoctorId] || 0) + 1;
        });
        const doctorDetails: { name: string, count: number }[] = [];
        this.doctors.forEach((doctor: Record<string, any>) => {
            if (doctorCounts[doctor.id]) {
                doctorDetails.push({
                    name: doctor.text.replace(/^Doctor\s+/i, ''),
                    count: doctorCounts[doctor.id]
                });
            }
        });
        return (
            <div className='gs-cell'
                data-department={args.resourceData ? String(args.resourceData.text) : ''}
                data-count={String(list.length)}
                data-start={args.startTime.getTime()}
                data-end={args.endTime.getTime()}
                data-doctors={JSON.stringify(doctorDetails)}>
                <span className='gs-points'>{list.length + (list.length === 1 ? ' Appointment' : ' Appointments')}</span>
            </div>
        );
    }

    private resourceHeaderTemplate(data: any): JSX.Element {
        const item: Record<string, any> = data.resourceData;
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
    }

    private onPopupOpen(args: PopupOpenEventArgs): void {
        if (args.type !== 'Editor' || args.element.querySelector('.e-type-container')) { return; }
        /* Department and Doctor fields are kept as given by the default editor; the Appointment Type field is added after them. */
        const row: HTMLElement = createElement('div', { className: 'custom-field-row e-type-container' });
        const resourceRows: NodeListOf<Element> = args.element.querySelectorAll('.e-resources');
        const anchor: Element = resourceRows.length ? resourceRows[resourceRows.length - 1] : args.element.querySelector('.e-title-location-row');
        anchor.parentNode.insertBefore(row, anchor.nextSibling);
        const typeContainer: HTMLElement = createElement('div', { className: 'custom-field-container' });
        const typeInput: HTMLInputElement = createElement('input', { className: 'e-field', attrs: { name: 'Type' } }) as HTMLInputElement;
        typeContainer.appendChild(typeInput);
        row.appendChild(typeContainer);
        const data: Record<string, any> = args.data as Record<string, any>;
        new DropDownList({
            dataSource: this.workTypes,
            value: data && data.Type ? data.Type : this.workTypes[0],
            floatLabelType: 'Always', placeholder: 'Appointment Type'
        }).appendTo(typeInput);
        typeInput.setAttribute('name', 'Type');
    }

    private onEventRendered(args: EventRenderedArgs): void {
        args.element.style.backgroundColor = this.typeColors[args.data.Type as string] || '#357cd2';
    }

    private onCollapsedOnlyChange(args: ChangeEventArgs): void {
        this.collapsedOnly = args.checked;
        this.scheduleObj.refreshSummary();
    }

    /* Tooltip for the group summary cells. */
    private onTooltipBeforeRender(args: TooltipEventArgs): void {
        const cell: HTMLElement = args.target;
        const fmt: (ms: string) => string = (ms: string): string => {
            const date: Date = new Date(Number(ms));
            const hour: number = date.getHours() % 12 || 12;
            return hour + (date.getHours() >= 12 ? 'PM' : 'AM');
        };
        const start: string = fmt(cell.getAttribute('data-start'));
        const doctorDetails: { name: string, count: number }[] = JSON.parse(cell.getAttribute('data-doctors') || '[]');
        const doctorsContent: string = doctorDetails.map((doctor: { name: string, count: number }) => {
            return '<div class="gs-tooltip-row"><span>' + doctor.name + '</span><b>' +
                doctor.count + '</b></div>';
        }).join('');
        this.tooltipObj.content = '<b>' + cell.getAttribute('data-department') + '</b> at ' +
            start + '<br/>' + doctorsContent;
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='content-wrapper'>
                        <div style={{ padding: '0 0 10px 0' }}>
                            <CheckBoxComponent id='collapsed-only' label='Collapsed Only' checked={false}
                                change={this.onCollapsedOnlyChange.bind(this)}></CheckBoxComponent>
                        </div>
                        <TooltipComponent ref={t => this.tooltipObj = t} target='.gs-cell' position='TopCenter'
                            beforeRender={this.onTooltipBeforeRender.bind(this)}>
                            <ScheduleComponent id='Schedule' ref={schedule => this.scheduleObj = schedule}
                                width='100%' height='650px' cssClass='group-summary-schedule'
                                selectedDate={new Date()} currentView='TimelineWeek' firstDayOfWeek={1}
                                startHour='08:00' endHour='18:00'
                                timeScale={{ enable: true, interval: 60, slotCount: 2 }}
                                allowDragAndDrop={true} allowResizing={true} rowAutoHeight={false} showQuickInfo={false}
                                group={{ resources: ['Departments', 'Doctors'] }}
                                eventSettings={{ dataSource: this.data }}
                                popupOpen={this.onPopupOpen.bind(this)}
                                eventRendered={this.onEventRendered.bind(this)}>
                                <ResourcesDirective>
                                    <ResourceDirective field='DepartmentId' title='Department' name='Departments' allowMultiple={false}
                                        dataSource={this.departments} textField='text' idField='id' colorField='color' expandedField='expanded' />
                                    <ResourceDirective field='DoctorId' title='Doctor' name='Doctors' allowMultiple={false}
                                        dataSource={this.doctors} textField='text' idField='id' groupIDField='departmentId' colorField='color' />
                                </ResourcesDirective>
                                <ViewsDirective>
                                    <ViewDirective option='TimelineDay' displayName='Timeline Day'
                                        resourceHeaderTemplate={this.resourceHeaderTemplate.bind(this)}
                                        groupSummary={{ enable: true, resources: ['Departments'], cellUnit: 'Hour', template: this.groupSummaryTemplate.bind(this) }} />
                                    <ViewDirective option='TimelineWeek' displayName='Timeline Week'
                                        resourceHeaderTemplate={this.resourceHeaderTemplate.bind(this)}
                                        groupSummary={{ enable: true, resources: ['Departments'], cellUnit: 'Hour', template: this.groupSummaryTemplate.bind(this) }} />
                                    <ViewDirective option='TimelineMonth' displayName='Timeline Month'
                                        resourceHeaderTemplate={this.resourceHeaderTemplate.bind(this)}
                                        groupSummary={{ enable: true, resources: ['Departments'], cellUnit: 'Week', template: this.groupSummaryTemplate.bind(this) }} />
                                </ViewsDirective>
                                <Inject services={[TimelineViews, TimelineMonth, Resize, DragAndDrop, Summary]} />
                            </ScheduleComponent>
                        </TooltipComponent>
                    </div>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates the group summary feature of the Scheduler in the Timeline views. Summary cells show the number of appointments for
                        each department in each time period. Select the <b>Collapsed Only</b> check box to show the summary only for
                        collapsed departments, or clear it to show the summary for all departments. Hover over a summary cell to view
                        the department, start time, and appointment count for each doctor.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The <code>Summary</code> module is injected, and the group summary is configured with the
                        <code>groupSummary</code> option. The <code>resources</code> option of
                        <code>groupSummary</code> sets the resource level to summarize, which is <code>Departments</code> in this
                        sample. The <code>cellUnit</code> option sets the period of each summary cell: <code>Hour</code> in the
                        Timeline Day and Timeline Week views, and <code>Week</code> in the Timeline Month view.
                    </p>
                    <p>
                        The summary content is defined with the <code>template</code> option. The template receives the resource, time
                        range, and appointments of the summary cell, and displays the total number of appointments for the department
                        in that period.
                    </p>
                    <p>
                        The template renders only when the <code>mode</code> argument is <code>Refresh</code>. The
                        <code>isCollapsed</code> argument is used to show the summary either for all departments or only for collapsed
                        departments. When the <code>Collapsed Only</code> check box changes, the <code>refreshSummary</code> method is
                        called to update the summary cells immediately.
                    </p>
                    <p>
                        A tooltip is attached to each summary cell. When the tooltip is rendered, it displays the department name, summary
                        start time, and the appointment count for each doctor in that department.
                    </p>
                    <p>
                        Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our <a target='_blank' rel='noopener noreferrer' href='https://www.syncfusion.com/scheduler-sdk/react-scheduler'>React Scheduler</a> component page.
                    </p>
                </div>
            </div>
        );
    }
}
export default GroupSummary;