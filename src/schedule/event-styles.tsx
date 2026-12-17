import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, TimelineViews, ResourcesDirective,
    ResourceDirective, Inject, Resize, DragAndDrop, EventRenderedArgs
} from '@syncfusion/ej2-react-schedule';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import './event-styles.css';
import { SampleBase } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';

/**
 * Schedule event styles sample
 */

const STYLES: string[] = [
    'filled', 'bordered', 'traced', 'outlined', 'tonal',
    'indented', 'rounded', 'line', 'dashed'
];

interface ResourceRow {
    id: number;
    name: string;
    EventColor: string;
    StyleColor: string;
}

const resourceData: ResourceRow[] = [
    { id: 1, name: 'Angelo', EventColor: '#f44336', StyleColor: 'red' },
    { id: 2, name: 'Celia', EventColor: '#2196F3', StyleColor: 'blue' },
    { id: 3, name: 'Dan', EventColor: '#4CAF50', StyleColor: 'green' },
    { id: 4, name: 'Emilia', EventColor: '#FF9800', StyleColor: 'orange' },
    { id: 5, name: 'Gloria', EventColor: '#9C27B0', StyleColor: 'purple' },
    { id: 6, name: 'Hitesh', EventColor: '#009688', StyleColor: 'teal' }
];

const today: Date = new Date();
const at = (h: number, m: number = 0): Date =>
    new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m);

const eventData: Object[] = [
    { Id: 1, Subject: 'Kick-off', StartTime: at(8), EndTime: at(10), ResourceId: 1 },
    { Id: 2, Subject: 'Design review', StartTime: at(11), EndTime: at(13), ResourceId: 1 },
    { Id: 3, Subject: 'Sprint planning', StartTime: at(9), EndTime: at(11, 30), ResourceId: 2 },
    { Id: 4, Subject: 'Client call', StartTime: at(13), EndTime: at(14, 30), ResourceId: 2 },
    { Id: 5, Subject: 'Workshop', StartTime: at(8, 30), EndTime: at(12), ResourceId: 3 },
    { Id: 6, Subject: 'Retro', StartTime: at(14), EndTime: at(16), ResourceId: 3 },
    { Id: 7, Subject: 'Onboarding', StartTime: at(10), EndTime: at(12), ResourceId: 4 },
    { Id: 8, Subject: 'QA session', StartTime: at(13), EndTime: at(15), ResourceId: 4 },
    { Id: 9, Subject: 'Support', StartTime: at(9), EndTime: at(12), ResourceId: 5 },
    { Id: 10, Subject: 'Release prep', StartTime: at(15), EndTime: at(17), ResourceId: 5 },
    { Id: 11, Subject: 'Demo', StartTime: at(10, 30), EndTime: at(12), ResourceId: 6 },
    { Id: 12, Subject: 'Planning', StartTime: at(14), EndTime: at(16, 30), ResourceId: 6 }
];

export class EventStyles extends SampleBase<{}, {}> {
    private scheduleObj: ScheduleComponent;
    private eventStyle: string = 'bordered';

    private styleData: Record<string, any>[] = STYLES.map((value: string) => ({
        text: value.charAt(0).toUpperCase() + value.slice(1),
        value: value
    }));
    private fields: Record<string, any> = { text: 'text', value: 'value' };

    private onStyleChange(args: ChangeEventArgs): void {
        this.eventStyle = args.value as string;
        this.scheduleObj.refreshEvents();
    }

    private onEventRendered(args: EventRenderedArgs): void {
        const ev: Record<string, any> = args.data as Record<string, any>;
        const res: ResourceRow | undefined = resourceData.find((r: ResourceRow) => r.id === ev.ResourceId);
        const color: string = (res?.StyleColor ?? 'blue') as string;

        args.element.className = args.element.className
            .split(' ')
            .filter((c: string) => !c.startsWith('ev-style-') && !c.startsWith('ev-color-'))
            .join(' ');
        args.element.classList.add('ev-style-' + this.eventStyle, 'ev-color-' + color);

        // Provides a 2px visual gap between adjacent timeline appointments.
        const appointmentWidth: number = parseFloat(args.element.style.width);
        if (!isNaN(appointmentWidth) && appointmentWidth > 2) {
            args.element.style.width = (appointmentWidth - 2) + 'px';
        }
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-9 control-section'>
                    <div className='control-wrapper'>
                        <ScheduleComponent cssClass='event-style' width='100%' height='650px'
                            ref={schedule => this.scheduleObj = schedule}
                            selectedDate={new Date()} currentView='TimelineDay'
                            startHour='07:00' endHour='19:00'
                            timeScale={{ enable: true, interval: 60, slotCount: 2 }}
                            eventSettings={{
                                dataSource: eventData,
                                fields: {
                                    id: 'Id', subject: { name: 'Subject' },
                                    startTime: { name: 'StartTime' }, endTime: { name: 'EndTime' }
                                }
                            }}
                            group={{ resources: ['Resources'] }}
                            eventRendered={this.onEventRendered.bind(this)}>
                            <ResourcesDirective>
                                <ResourceDirective field='ResourceId' title='Resource' name='Resources'
                                    dataSource={resourceData} textField='name' idField='id' colorField='EventColor'>
                                </ResourceDirective>
                            </ResourcesDirective>
                            <ViewsDirective>
                                <ViewDirective option='TimelineDay' />
                                <ViewDirective option='TimelineWeek' />
                            </ViewsDirective>
                            <Inject services={[TimelineViews, Resize, DragAndDrop]} />
                        </ScheduleComponent>
                    </div>
                </div>
                <div className='col-lg-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '100%' }}>
                                        <div className='property-panel-label'>Event Style</div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '100%' }}>
                                        <div>
                                            <DropDownListComponent style={{ padding: '6px' }} value={this.eventStyle}
                                                dataSource={this.styleData} fields={this.fields}
                                                change={this.onStyleChange.bind(this)} floatLabelType='Always'>
                                            </DropDownListComponent>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
                <div id="action-description">
                    <p>This demo showcases the different ways of styling the events that are displayed on Scheduler. The style of the
                        events can be changed dynamically with the help of the <code>eventRendered</code> event of the Scheduler.
                    </p>
                </div>
                <div id="description">
                    <p>
                        In this demo, an event style (filled, bordered, traced, outlined, tonal, indented, rounded, line or
                        dashed) can be selected from the property panel. The <code>eventRendered</code> event is used to apply the
                        selected CSS class to the appointment elements, and <code>refreshEvents</code> re-applies the styling when the
                        selection changes.
                    </p>
                    <p>
                        The event style changes only the appearance of the appointments. Their colors are bound to the
                        <code>colorField</code> of the resource, so each resource keeps its own color in every style.
                    </p>
                    <p>Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our <a href="https://www.syncfusion.com/scheduler-sdk/react-scheduler">React Scheduler</a> page.</p>
                </div>
            </div>
        );
    }
}