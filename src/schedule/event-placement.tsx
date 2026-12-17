import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, Month, TimelineMonth, ResourcesDirective, ResourceDirective,
    ResourceDetails, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import './event-placement.css';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';
import { getEmployeeDesignation, getEmployeeImage, getEmployeeName } from './helper';

/**
 * Schedule Event Placement sample
 */

const resourceData: Record<string, any>[] = [
    { text: 'Nancy', id: 1, color: '#df5286', designation: 'Product manager' },
    { text: 'Robert', id: 2, color: '#ea7a57', designation: 'Software engineer' },
    { text: 'Laura', id: 3, color: '#865fcf', designation: 'Designer' },
    { text: 'Margaret', id: 4, color: '#1aaa55', designation: 'Content analyst' },
    { text: 'Alice', id: 5, color: '#5978ee', designation: 'Support engineer' }
];

const subjects: string[] = [
    'Client review', 'Design workshop', 'Sprint planning', 'Status call',
    'Demo rehearsal', 'Code review', 'Hiring interview', 'Budget sync',
    'Onboarding', 'Release check', 'Team sync', 'Product walkthrough'
];

const generateEventData = (today: Date): Record<string, any>[] => {
    const year: number = today.getFullYear();
    const month: number = today.getMonth();
    const daysInMonth: number = new Date(year, month + 1, 0).getDate();
    const events: Record<string, any>[] = [];
    let id: number = 1;
    const addEvent = (
        resourceId: number, subjectIndex: number, startDay: number, startHour: number, startMinute: number,
        endDay: number, endHour: number, endMinute: number, isAllDay: boolean
    ): void => {
        events.push({
            Id: id++,
            Subject: subjects[subjectIndex % subjects.length],
            StartTime: new Date(year, month, startDay, isAllDay ? 0 : startHour, isAllDay ? 0 : startMinute),
            EndTime: new Date(year, month, endDay, isAllDay ? 0 : endHour, isAllDay ? 0 : endMinute),
            IsAllDay: isAllDay,
            OwnerId: resourceId
        });
    };

    const eventTemplates: [number, number, number, number, boolean][] = [
        [2, 0, 1, 0, true],
        [5, 10, 1, 11, false],
        [8, 9, 2, 13, false],
        [13, 7, 1, 19, false],
        [18, 9, 2, 17, false]
    ];
    const dayJumps: number[] = [11, 13, 15];

    resourceData.forEach((resource: Record<string, any>, resourceIndex: number) => {
        eventTemplates.forEach((template: [number, number, number, number, boolean], templateIndex: number) => {
            let day: number = template[0] + (resourceIndex * 2);
            while (day <= daysInMonth) {
                if (day + template[2] <= daysInMonth) {
                    addEvent(resource.id, day + resourceIndex + templateIndex, day, template[1], 0,
                        day + template[2], template[3], 0, template[4] === true);
                }
                day += dayJumps[(day + resourceIndex) % 3];
            }
        });

        if (resource.id === 2 || resource.id === 4) {
            const specialDay: number = 7 + (resourceIndex * 4);
            if (specialDay + 1 <= daysInMonth) {
                addEvent(resource.id, specialDay, specialDay, 14, 0, specialDay + 1, 18, 0, false);
            }
        }

        if (resource.id === 1 || resource.id === 5) {
            const shortDay: number = 10 + (resourceIndex * 3);
            if (shortDay + 2 <= daysInMonth) {
                addEvent(resource.id, shortDay, shortDay, 8, 30, shortDay + 2, 9, 30, false);
            }
        }
    });

    const earlyEvents: number[][] = [
        [3, 2, 9, 4, 17],
        [4, 5, 7, 6, 19],
        [5, 1, 9, 3, 17],
        [3, 6, 7, 8, 19],
        [5, 4, 9, 6, 13],
        [1, 10, 9, 12, 17],
        [3, 15, 7, 16, 19],
        [4, 9, 9, 11, 13]
    ];
    earlyEvents.forEach((event: number[], index: number) => {
        addEvent(event[0], index, event[1], event[2], 0, event[3], event[4], 0, false);
    });

    return events;
};

export class EventPlacement extends SampleBase<{}, {}> {
    private scheduleObj: ScheduleComponent;
    private today: Date = new Date();
    private eventData: Record<string, any>[] = generateEventData(this.today);

    private resourceHeaderTemplate(props: ResourceDetails): JSX.Element {
        return (
            <div className='template-wrap'>
                <div className='employee-category'>
                    <div className={'employee-image ' + getEmployeeImage(props)} />
                    <div className='employee-name'>{getEmployeeName(props)}</div>
                    <div className='employee-designation'>{getEmployeeDesignation(props)}</div>
                </div>
            </div>
        );
    }

    private onPlacementChange(args: ChangeEventArgs): void {
        this.scheduleObj.eventSettings.placement = args.checked ? 'Exact' : 'Slot';
        this.scheduleObj.dataBind();
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-9 control-section'>
                    <div className='control-wrapper'>
                        <ScheduleComponent cssClass='event-placement' width='100%' height='650px'
                            ref={schedule => this.scheduleObj = schedule}
                            selectedDate={this.today}
                            currentView='TimelineMonth'
                            resourceHeaderTemplate={this.resourceHeaderTemplate.bind(this)}
                            group={{ resources: ['Owners'] }}
                            eventSettings={{ dataSource: this.eventData, placement: 'Exact', enableTooltip: true }}>
                            <ResourcesDirective>
                                <ResourceDirective field='OwnerId' title='Owner' name='Owners' allowMultiple={true}
                                    dataSource={resourceData} textField='text' idField='id' colorField='color'>
                                </ResourceDirective>
                            </ResourcesDirective>
                            <ViewsDirective>
                                <ViewDirective option='TimelineMonth' />
                                <ViewDirective option='Month' />
                            </ViewsDirective>
                            <Inject services={[Month, TimelineMonth, Resize, DragAndDrop]} />
                        </ScheduleComponent>
                    </div>
                </div>
                <div className='col-lg-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td>
                                        <CheckBoxComponent id='exact-placement' checked={true} label='Exact Placement'
                                            change={this.onPlacementChange.bind(this)} />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
                <div id='action-description'>
                    <p>
                        This sample demonstrates on how the events are rendered at exact time placement in day based slot views.
                        With Exact placement, each appointment is drawn from its actual start time to its end time within the
                        day cell. With Slot placement, each appointment fills the whole day cell. Use the
                        <b>Exact Placement</b> check box in the property panel to switch between the two placements.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The placement is set with the <code>placement</code> option of <code>eventSettings</code>, which accepts
                        <code>Exact</code> or <code>Slot</code>. When the check box is selected, its <code>change</code> event
                        sets <code>eventSettings.placement</code> to <code>Exact</code>, and when it is cleared, to <code>Slot</code>.
                        It then calls <code>dataBind</code> to apply the change.
                    </p>
                    <p>
                        Looking for a complete overview of the React Scheduler component, including its features, documentation,
                        demos, and pricing? Visit the <a target='_blank' href='https://www.syncfusion.com/scheduler-sdk/react-scheduler'>React Scheduler</a> page.
                    </p>
                </div>
            </div>
        );
    }
}
