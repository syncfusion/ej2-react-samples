import * as React from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, TimelineViews, ResourcesDirective, ResourceDirective,
    Inject, Resize, DragAndDrop, ScrollTracker, EventRenderedArgs, ScrollChangeEventArgs, ResourceDetails, ActionEventArgs
} from '@syncfusion/ej2-react-schedule';
import './partner-scheduler.css';
import { SampleBase } from '../common/sample-base';

/**
 * Schedule Partner Scheduler sample
 */
const baseDate: Date = new Date();
const getDate = (hours?: number, minutes?: number): Date => new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);

const sharedResources: Record<string, any>[] = [
    { Id: 1, Text: 'Arcady', Role: 'Core developer', Color: '#8e24aa' },
    { Id: 2, Text: 'Dave', Role: 'Tech Sales', Color: '#3949ab' },
    { Id: 3, Text: 'Henrik', Role: 'Sales', Color: '#1e88e5' },
    { Id: 4, Text: 'Linda', Role: 'Core developer', Color: '#00acc1' },
    { Id: 5, Text: 'Benjamin', Role: 'Core developer', Color: '#43a047' },
    { Id: 6, Text: 'Chloe', Role: 'Core developer', Color: '#fb8c00' }
];

const schedule1Resources = sharedResources;
const schedule2Resources = sharedResources;

const partnerEvents: Record<string, any>[] = [
    { Id: 1, Subject: 'First Task', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1, CategoryColor: '#8e24aa' },
    { Id: 2, Subject: 'Second Task', StartTime: getDate(12, 0), EndTime: getDate(13, 0), ResourceId: 2, CategoryColor: '#3949ab' },
    { Id: 3, Subject: 'Third Task', StartTime: getDate(14, 0), EndTime: getDate(16, 0), ResourceId: 3, CategoryColor: '#1e88e5' },
    { Id: 4, Subject: 'Fourth Task', StartTime: getDate(8, 0), EndTime: getDate(11, 0), ResourceId: 4, CategoryColor: '#00acc1' },
    { Id: 5, Subject: 'Fifth Task', StartTime: getDate(15, 0), EndTime: getDate(17, 0), ResourceId: 1, CategoryColor: '#43a047' },
    { Id: 6, Subject: 'Sixth Task', StartTime: getDate(16, 0), EndTime: getDate(18, 0), ResourceId: 2, CategoryColor: '#c0ca33' }
];

const getEmployeeName = (data: ResourceDetails): string => {
    if (!data) {
        return '';
    }
    if (data.resourceData && data.resource && data.resource.textField) {
        return (data.resourceData[data.resource.textField] as string) || '';
    }
    return data.resourceName || (data.resourceData ? (data.resourceData.Text as string) : '') || '';
};

const getEmployeeImage = (data: ResourceDetails): string => {
    const name: string = getEmployeeName(data);
    return name ? name.toLowerCase().replace(/\s+/g, '-') : '';
};

const getEmployeeRole = (data: ResourceDetails): string => {
    return data && data.resourceData && data.resourceData.Role ? data.resourceData.Role as string : '';
};

const resourceHeaderTemplate = (props: ResourceDetails) => (
    <div className="template-wrap">
        <div className={'resource-image ' + getEmployeeImage(props)}></div>
        <div className="resource-details">
            <div className="resource-name">{getEmployeeName(props)}</div>
            <div className="resource-designation">{getEmployeeRole(props)}</div>
        </div>
    </div>
);

const onEventRendered = (args: EventRenderedArgs): void => {
    const color: string = args.data.CategoryColor as string;
    if (color) {
        args.element.style.backgroundColor = color;
        args.element.style.borderColor = color;
    }
};

const eventSettings = {
    dataSource: partnerEvents,
    fields: {
        id: 'Id',
        subject: { name: 'Subject', title: 'Task Name' },
        startTime: { name: 'StartTime', title: 'Start Time' },
        endTime: { name: 'EndTime', title: 'End Time' }
    }
};

export class PartnerScheduler extends SampleBase<{}, {}> {
    private scheduler1: ScheduleComponent;
    private scheduler2: ScheduleComponent;
    private isScheduler1Syncing: boolean = false;
    private isScheduler2Syncing: boolean = false;
    private isNavigationSyncing: boolean = false;

    private syncScroll(args: ScrollChangeEventArgs, target: ScheduleComponent, isFirst: boolean): void {
        const partnerSyncing: boolean = isFirst ? this.isScheduler2Syncing : this.isScheduler1Syncing;
        if (partnerSyncing || !target) {
            return;
        }
        if (isFirst) {
            this.isScheduler1Syncing = true;
        } else {
            this.isScheduler2Syncing = true;
        }
        const scrollPos: number = (args.position && typeof args.position.left === 'number') ?
            args.position.left : (args as Record<string, any>).left;
        (target as Record<string, any>).setScrollPosition({
            region: args.region,
            top: args.position.top,
            left: scrollPos
        });
        window.requestAnimationFrame((): void => {
            if (isFirst) {
                this.isScheduler1Syncing = false;
            } else {
                this.isScheduler2Syncing = false;
            }
        });
    }

    private syncPartnerSchedulers(): void {
        if (this.isNavigationSyncing) {
            return;
        }
        this.isNavigationSyncing = true;
        this.scheduler2.currentView = this.scheduler1.currentView;
        this.scheduler2.selectedDate = new Date(this.scheduler1.selectedDate);
        this.scheduler2.dataBind();
        window.requestAnimationFrame((): void => {
            this.isNavigationSyncing = false;
        });
    }

    private onActionComplete(args: ActionEventArgs, isFirst: boolean): void {
        if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
            (isFirst ? this.scheduler2 : this.scheduler1).refreshEvents();
        }
        if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
            this.syncPartnerSchedulers();
        }
    }

    private renderSchedule(id: string, setRef: (s: ScheduleComponent) => void, height: string,
                            resources: Record<string, any>[], isFirst: boolean) {
        return (
            <ScheduleComponent id={id} ref={setRef} width='100%' height={height} selectedDate={baseDate}
                currentView='TimelineWeek'
                timeScale={{ enable: true, interval: 60, slotCount: 1 }} startHour='06:00' endHour='20:00'
                showHeaderBar={true} rowAutoHeight={true} group={{ resources: ['Projects'] }}
                resourceHeaderTemplate={resourceHeaderTemplate} eventSettings={eventSettings}
                eventRendered={onEventRendered}
                scrollChange={(args: ScrollChangeEventArgs) => this.syncScroll(args, isFirst ? this.scheduler2 : this.scheduler1, isFirst)}
                actionComplete={(args: ActionEventArgs) => this.onActionComplete(args, isFirst)}>
                <ResourcesDirective>
                    <ResourceDirective field='ResourceId' title='Resource' name='Projects' allowMultiple={false}
                        dataSource={resources} textField='Text' idField='Id' colorField='Color' />
                </ResourcesDirective>
                <ViewsDirective>
                    <ViewDirective option='TimelineWeek' />
                </ViewsDirective>
                <Inject services={[TimelineViews, Resize, DragAndDrop, ScrollTracker]} />
            </ScheduleComponent>
        );
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='content-wrapper partner-scheduler-wrapper'>
                        <div className='partner-scheduler-container'>
                            {this.renderSchedule('Scheduler1', (s: ScheduleComponent) => this.scheduler1 = s, '375px', schedule1Resources, true)}
                            {this.renderSchedule('Scheduler2', (s: ScheduleComponent) => this.scheduler2 = s, '300px', schedule2Resources, false)}
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates how two Scheduler instances that stay synchronized. Scrolling (horizontal and
                        vertical), date and view navigation, and creating, editing, or deleting appointments in one Scheduler are
                        reflected in the other. Each Scheduler shows a different set of resources, so multiple teams can be compared
                        side by side on the same timeline.
                    </p>
                </div>

                <div id="description">
                    <p>
                        The <code>ScrollTracker</code> module is injected to stay synchronized two Scheduler instances while scrolling. When the <code>scrollChange</code> event is
                        triggered, the current scroll position is applied to the partner Scheduler with the
                        <code>setScrollPosition</code> method. A synchronization flag stops the two Schedulers from updating each
                        other in a loop, and the flag is reset with <code>requestAnimationFrame</code>.
                    </p>
                    <p>
                        Both Schedulers use the same appointment data source, so a change made in one is available to the other.
                        Navigation and appointment changes are synchronized in the <code>actionComplete</code> event.
                    </p>
                    <p>
                        Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our <a target="_blank" rel="noopener noreferrer" href="https://www.syncfusion.com/scheduler-sdk/react-scheduler">React Scheduler</a> component page.
                    </p>
                </div>
            </div>
        );
    }
}
