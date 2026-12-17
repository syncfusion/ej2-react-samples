import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState, useRef, useMemo } from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, Day, TimelineViews,
    ResourcesDirective, ResourceDirective, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { SliderComponent, ChangeEventArgs as SliderChangeEventArgs } from '@syncfusion/ej2-react-inputs';
import './event-spacing.css';
import { updateSampleSection } from '../common/sample-base';
import { PropertyPane } from '../common/property-pane';

/**
 * Schedule event spacing sample
 */

const EventSpacing = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const scheduleObj = useRef<ScheduleComponent>(null);
    const today: Date = useMemo(() => new Date(), []);

    const [eventSpacing, setEventSpacing] = useState({
        gap: 4,
        leadingSpace: 4,
        trailingSpace: 4
    });

    const resourceColors: string[] = [
        '#1aaa55', '#357cd2', '#7fa900', '#ea7a57', '#00bdae', '#f57f17'
    ];
    const resourceNames: string[] = ['Nancy', 'Steven', 'Janet', 'Andrew', 'Michael', 'Robert'];

    const resourceDataSource: Record<string, any>[] = useMemo(() => {
        return resourceNames.map((name: string, index: number) => ({
            Text: name, Id: index + 1, Color: resourceColors[index]
        }));
    }, []);

    const eventData: Record<string, any>[] = useMemo(() => {
        const overlappingSlots: Record<string, any>[] = [
            { startH: 9, startM: 0, endH: 12, endM: 0 },
            { startH: 10, startM: 0, endH: 13, endM: 0 },
            { startH: 11, startM: 30, endH: 15, endM: 0 }
        ];

        const appointmentSubjects: string[] = [
            'Planning Meeting', 'Design Review', 'Sprint Standup', 'Project Kickoff',
            'Code Review', 'Team Sync', 'Client Meeting', 'QA Testing',
            'Documentation Sprint', 'Lunch & Learn', 'Architecture Discussion', 'Retrospective'
        ];

        const dayOfWeek: number = today.getDay();
        const mondayOffset: number = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
        const weekStart: Date = new Date(today);
        weekStart.setDate(today.getDate() + mondayOffset);

        const data: Record<string, any>[] = [];
        let id: number = 1;

        for (let day: number = 0; day < 7; day++) {
            const currentDate: Date = new Date(weekStart);
            currentDate.setDate(currentDate.getDate() + day);

            for (let rIdx: number = 0; rIdx < resourceNames.length; rIdx++) {
                for (let a: number = 0; a < overlappingSlots.length; a++) {
                    const slot: Record<string, any> = overlappingSlots[a];
                    const startTime: Date = new Date(currentDate);
                    startTime.setHours(slot.startH, slot.startM, 0, 0);
                    const endTime: Date = new Date(currentDate);
                    endTime.setHours(slot.endH, slot.endM, 0, 0);

                    data.push({
                        Id: id,
                        Subject: appointmentSubjects[(rIdx * 3 + a) % appointmentSubjects.length],
                        StartTime: startTime,
                        EndTime: endTime,
                        AttendeeId: rIdx + 1
                    });
                    id++;
                }
            }
        }
        return data;
    }, [today]);

    const onGapChange = (args: SliderChangeEventArgs): void => {
        setEventSpacing(prev => ({
            ...prev,
            gap: args.value as number
        }));
    };

    const onLeadingSpaceChange = (args: SliderChangeEventArgs): void => {
        setEventSpacing(prev => ({
            ...prev,
            leadingSpace: args.value as number
        }));
    };

    const onTrailingSpaceChange = (args: SliderChangeEventArgs): void => {
        setEventSpacing(prev => ({
            ...prev,
            trailingSpace: args.value as number
        }));
    };

    return (
        <div className='schedule-control-section'>
            <div className='col-lg-9 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent width='100%' height='650px'
                        ref={scheduleObj}
                        selectedDate={today}
                        currentView='TimelineWeek'
                        rowAutoHeight={true}
                        group={{ resources: ['Attendees'] }}
                        eventSettings={{ dataSource: eventData }}
                        eventSpacing={eventSpacing}>
                        <ResourcesDirective>
                            <ResourceDirective field='AttendeeId' title='Attendee' name='Attendees'
                                dataSource={resourceDataSource}
                                textField='Text' idField='Id' colorField='Color'>
                            </ResourceDirective>
                        </ResourcesDirective>
                        <ViewsDirective>
                            <ViewDirective option='Day' />
                            <ViewDirective option='TimelineDay' />
                            <ViewDirective option='TimelineWeek' />
                        </ViewsDirective>
                        <Inject services={[Day, TimelineViews, Resize, DragAndDrop]} />
                    </ScheduleComponent>
                </div>
            </div>
            <div className='col-lg-3 property-section event-spacing-property'>
                <PropertyPane title='Properties'>
                    <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                        <tbody>
                            <tr>
                                <td>
                                    <div className='property-label' id='gap-label'>Event Gap</div>
                                    <SliderComponent id='gap-slider' min={0} max={10} step={2} value={eventSpacing.gap}
                                        type='MinRange' tooltip={{ placement: 'Before', isVisible: true, showOn: 'Hover' }}
                                        change={onGapChange} aria-labelledby='gap-label' />
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className='property-label' id='lead-label'>Event Leading Space</div>
                                    <SliderComponent id='lead-slider' min={0} max={10} step={2} value={eventSpacing.leadingSpace}
                                        type='MinRange' tooltip={{ placement: 'Before', isVisible: true, showOn: 'Hover' }}
                                        change={onLeadingSpaceChange} aria-labelledby='lead-label' />
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className='property-label' id='trail-label'>Event Trailing Space</div>
                                    <SliderComponent id='trail-slider' min={0} max={10} step={2} value={eventSpacing.trailingSpace}
                                        type='MinRange' tooltip={{ placement: 'Before', isVisible: true, showOn: 'Hover' }}
                                        change={onTrailingSpaceChange} aria-labelledby='trail-label' />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </PropertyPane>
            </div>
            <div id="action-description">
                <p>
                    This demo demonstrates the Event Spacing feature of the React Scheduler, which allows you to dynamically
                    adjust the space between overlapping appointments.
                </p>
            </div>
            <div id="description">
                <p>
                    In this demo, overlapping appointments are intentionally placed across multiple resources so that the impact of
                    event spacing is clearly visible. The <code>eventSpacing</code> property controls three spacing dimensions:
                </p>
                <ul>
                    <li><strong>Gap</strong> — The space in pixels between two adjacent events on the stacking axis.</li>
                    <li><strong>Leading Space</strong> — The space reserved before the first column or level of a track.</li>
                    <li><strong>Trailing Space</strong> — The space reserved after the last column or level of a track.</li>
                </ul>
                <p>
                    Key features demonstrated:
                </p>
                <ul>
                    <li>TimelineWeek view is the default, with overlapping appointments across multiple resources.</li>
                    <li>Day and TimelineDay views — all with resource grouping.</li>
                    <li>Six resources: Nancy, Steven, Janet, Andrew, Michael, and Robert.</li>
                    <li><code>rowAutoHeight</code> enabled for clear visibility of spacing changes.</li>
                    <li>Slider controls (0 to 10, step 2) for real-time spacing adjustments.</li>
                    <li>Spacing settings persist across view switches.</li>
                </ul>
                <p>
                    Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our <a target="_blank" rel="noopener noreferrer" href="https://www.syncfusion.com/scheduler-sdk/react-scheduler">React Scheduler</a> page.
                </p>
            </div>
        </div>
    );
};
export default EventSpacing;
