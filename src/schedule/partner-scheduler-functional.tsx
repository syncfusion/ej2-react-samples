import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, TimelineViews, ResourcesDirective, ResourceDirective,
    Inject, Resize, DragAndDrop, ScrollTracker, EventRenderedArgs, ScrollChangeEventArgs, ResourceDetails, ActionEventArgs
} from '@syncfusion/ej2-react-schedule';
import './partner-scheduler.css';
import { updateSampleSection } from '../common/sample-base';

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

const PartnerScheduler = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);
    const scheduler1 = useRef<ScheduleComponent>(null);
    const scheduler2 = useRef<ScheduleComponent>(null);
    const isScheduler1Syncing = useRef<boolean>(false);
    const isScheduler2Syncing = useRef<boolean>(false);
    const isNavigationSyncing = useRef<boolean>(false);

    const syncScroll = (args: ScrollChangeEventArgs, target: ScheduleComponent, isFirst: boolean): void => {
        const partnerFlag: React.MutableRefObject<boolean> = isFirst ? isScheduler2Syncing : isScheduler1Syncing;
        const selfFlag: React.MutableRefObject<boolean> = isFirst ? isScheduler1Syncing : isScheduler2Syncing;
        if (partnerFlag.current || !target) {
            return;
        }
        selfFlag.current = true;
        const scrollPos: number = (args.position && typeof args.position.left === 'number') ?
            args.position.left : (args as Record<string, any>).left;
        (target as Record<string, any>).setScrollPosition({
            region: args.region,
            top: args.position.top,
            left: scrollPos
        });
        window.requestAnimationFrame((): void => {
            selfFlag.current = false;
        });
    };

    const syncPartnerSchedulers = (): void => {
        if (isNavigationSyncing.current) {
            return;
        }
        isNavigationSyncing.current = true;
        scheduler2.current.currentView = scheduler1.current.currentView;
        scheduler2.current.selectedDate = new Date(scheduler1.current.selectedDate);
        scheduler2.current.dataBind();
        window.requestAnimationFrame((): void => {
            isNavigationSyncing.current = false;
        });
    };

    const onActionComplete = (args: ActionEventArgs, isFirst: boolean): void => {
        if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
            (isFirst ? scheduler2 : scheduler1).current.refreshEvents();
        }
        if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
            syncPartnerSchedulers();
        }
    };

    const renderSchedule = (id: string, ref: React.RefObject<ScheduleComponent>, height: string,
                            resources: Record<string, any>[], isFirst: boolean) => (
        <ScheduleComponent id={id} ref={ref} width='100%' height={height} selectedDate={baseDate}
            currentView='TimelineWeek'
            timeScale={{ enable: true, interval: 60, slotCount: 1 }} startHour='06:00' endHour='20:00'
            showHeaderBar={true} rowAutoHeight={true} group={{ resources: ['Projects'] }}
            resourceHeaderTemplate={resourceHeaderTemplate} eventSettings={eventSettings}
            eventRendered={onEventRendered}
            scrollChange={(args: ScrollChangeEventArgs) => syncScroll(args, isFirst ? scheduler2.current : scheduler1.current, isFirst)}
            actionComplete={(args: ActionEventArgs) => onActionComplete(args, isFirst)}>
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

    return (
        <div className='schedule-control-section'>
            <div className='col-lg-12 control-section'>
                <div className='content-wrapper partner-scheduler-wrapper'>
                    <div className='partner-scheduler-container'>
                        {renderSchedule('Scheduler1', scheduler1, '375px', schedule1Resources, true)}
                        {renderSchedule('Scheduler2', scheduler2, '300px', schedule2Resources, false)}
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
};
export default PartnerScheduler;
