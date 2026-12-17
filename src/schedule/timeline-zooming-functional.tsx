import * as React from 'react';
import { useRef, useEffect } from 'react';

import {
    ScheduleComponent,
    ResourcesDirective,
    ResourceDirective,
    Inject,
    TimelineViews,
    TimelineMonth,
    TimelineYear,
    Resize,
    DragAndDrop,
    ResourceDetails,
    ZoomLevel,
    ActionEventArgs
} from '@syncfusion/ej2-react-schedule';

import {
    SliderComponent,
    ChangeEventArgs as SliderChangeEventArgs
} from '@syncfusion/ej2-react-inputs';

import './timeline-zooming.css';
import { updateSampleSection } from '../common/sample-base';

/**
 * Schedule timeline zooming sample
 */

interface OwnerRecord {
    Id: number;
    Text: string;
    Designation: string;
    Initial: string;
    Color: string;
    ImageSrc: string;
}

interface EventRecord {
    Id: number;
    Subject: string;
    StartTime: Date;
    EndTime: Date;
    OwnerId: number;
}

const TimelineZooming = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const currentYear: number = new Date().getFullYear();
    const scheduleRef =
    useRef<ScheduleComponent | null>(null);

    const sliderRef =
        useRef<SliderComponent | null>(null);

    const getDate = (
        month: number,
        day: number
    ): Date => {
        return new Date(currentYear, month, day);
    };

    const createEvent = (
        id: number,
        subject: string,
        month: number,
        startDay: number,
        endDay: number,
        ownerId: number
    ): EventRecord => {
        return {
            Id: id,
            Subject: subject,
            StartTime: getDate(month, startDay),
            EndTime: getDate(month, endDay),
            OwnerId: ownerId
        };
    };

    const eventData: EventRecord[] = [
        // January to May
        createEvent(1, 'Project Kickoff', 0, 5, 8, 1),
        createEvent(2, 'Requirements Gathering', 0, 15, 18, 2),
        createEvent(3, 'Database Design', 1, 10, 13, 3),
        createEvent(4, 'UI Design', 2, 8, 11, 1),
        createEvent(5, 'API Development', 3, 3, 6, 2),
        createEvent(6, 'Database Optimization', 4, 8, 11, 3),

        // June
        createEvent(7, 'Mid-Year Planning', 5, 2, 5, 5),
        createEvent(8, 'Performance Tuning', 5, 7, 10, 2),
        createEvent(9, 'Security Assessment', 5, 11, 14, 3),
        createEvent(10, 'Design System Review', 5, 15, 18, 1),
        createEvent(11, 'Release Development', 5, 15, 18, 2),
        createEvent(12, 'Database Security Audit', 5, 15, 18, 3),
        createEvent(13, 'Regression Test Cycle', 5, 15, 18, 4),
        createEvent(14, 'Release Coordination', 5, 15, 18, 5),
        createEvent(15, 'CI/CD Pipeline Review', 5, 15, 18, 6),
        createEvent(16, 'Accessibility Review', 5, 16, 18, 1),
        createEvent(17, 'Integration Testing', 5, 16, 19, 4),
        createEvent(18, 'Deployment Validation', 5, 17, 20, 6),

        // July
        createEvent(20, 'User Acceptance Testing', 6, 2, 5, 4),
        createEvent(21, 'Mobile Design Review', 6, 6, 9, 1),
        createEvent(22, 'Service Layer Refactoring', 6, 10, 13, 2),
        createEvent(23, 'Product Design Workshop', 6, 15, 18, 1),
        createEvent(24, 'Feature Development Sprint', 6, 15, 18, 2),
        createEvent(25, 'Database Migration', 6, 15, 18, 3),
        createEvent(26, 'Feature Validation', 6, 15, 18, 4),
        createEvent(27, 'Sprint Coordination', 6, 15, 18, 5),
        createEvent(28, 'Production Deployment', 6, 15, 18, 6),
        createEvent(29, 'UI Polish and Review', 6, 16, 19, 1),
        createEvent(30, 'Performance Verification', 6, 16, 19, 4),
        createEvent(31, 'Release Readiness Review', 6, 17, 20, 5),
        createEvent(32, 'Infrastructure Monitoring', 6, 17, 20, 6),

        // August to December
        createEvent(34, 'Documentation Sprint', 7, 3, 6, 1),
        createEvent(35, 'Production Monitoring', 8, 8, 11, 6),
        createEvent(36, 'Feature Enhancement', 9, 5, 8, 2),
        createEvent(37, 'Year-End Testing', 10, 4, 7, 4),
        createEvent(38, 'Year-End Release', 11, 15, 18, 5)
    ];

    const zoomLevels: ZoomLevel[] = [
        {
            key: 'year-compact',
            option: 'TimelineYear',
            orientation: 'Vertical',
            displayName: 'Year (Compact)'
        },
        {
            key: 'month-compact',
            option: 'TimelineMonth',
            displayName: 'Month (Compact)',
            cellWidth: 50
        },
        {
            key: 'month-medium',
            option: 'TimelineMonth',
            displayName: 'Month (Medium)',
            cellWidth: 80
        },
        {
            key: 'month-wide',
            option: 'TimelineMonth',
            displayName: 'Month (Wide)',
            cellWidth: 120
        },
        {
            key: 'week-compact',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Compact)',
            cellWidth: 50,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'week-medium',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Medium)',
            cellWidth: 80,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'week-wide',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Wide)',
            cellWidth: 120,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-compact',
            option: 'TimelineDay',
            displayName: 'Day 60m (Compact)',
            cellWidth: 50,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-medium',
            option: 'TimelineDay',
            displayName: 'Day 60m (Medium)',
            cellWidth: 80,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-wide',
            option: 'TimelineDay',
            displayName: 'Day 60m (Wide)',
            cellWidth: 120,
            timeScale: {
                enable: true,
                interval: 60
            }
        }
    ];
    const initialZoomLevel: string = 'year-compact';

    const ownerData: OwnerRecord[] = [
        {
            Id: 1,
            Text: 'Alice',
            Designation: 'Designer',
            Initial: 'A',
            Color: '#ea7a57',
            ImageSrc: 'alice'
        },
        {
            Id: 2,
            Text: 'James',
            Designation: 'Developer',
            Initial: 'J',
            Color: '#7fa900',
            ImageSrc: 'James'
        },
        {
            Id: 3,
            Text: 'Grace',
            Designation: 'DB Administrator',
            Initial: 'G',
            Color: '#5978ee',
            ImageSrc: 'Grace'
        },
        {
            Id: 4,
            Text: 'David',
            Designation: 'Quality Analyst',
            Initial: 'D',
            Color: '#fec200',
            ImageSrc: 'David'
        },
        {
            Id: 5,
            Text: 'Emma',
            Designation: 'Project Manager',
            Initial: 'E',
            Color: '#df5286',
            ImageSrc: 'Emma'
        },
        {
            Id: 6,
            Text: 'Olivia',
            Designation: 'DevOps Engineer',
            Initial: 'O',
            Color: '#00bdae',
            ImageSrc: 'Olivia'
        }
    ];

    const getZoomIndex = (
        key: string
    ): number => {
        return zoomLevels.findIndex(
            (preset: ZoomLevel): boolean =>
                preset.key === key
        );
    };
    const setScheduleRef = (
        schedule: ScheduleComponent | null
    ): void => {
        scheduleRef.current = schedule;
    };

    const updateZoomLabel = (
        index: number
    ): void => {
        const zoomLabel: HTMLElement | null =
            scheduleRef.current?.element.querySelector(
                '#zoom-level-label'
            ) ?? null;

        if (zoomLabel) {
            zoomLabel.textContent =
                `Zoom ${index + 1} of ${zoomLevels.length}`;
        }
    };

    const applyZoomLevel = (
        index: number
    ): void => {
        const preset: ZoomLevel | undefined =
            zoomLevels[index];

        const schedule: ScheduleComponent | null =
            scheduleRef.current;

        if (
            !preset ||
            !preset.key ||
            !schedule ||
            preset.key === schedule.zoomLevel
        ) {
            return;
        }

        schedule.zoomLevel = preset.key;
        schedule.dataBind();
    };

    const updateZoomIndex = (
        activeZoomLevel: string
    ): void => {
        const zoomIndex: number =
            getZoomIndex(activeZoomLevel);

        if (zoomIndex < 0) {
            return;
        }

        if (
            sliderRef.current &&
            Number(sliderRef.current.value) !== zoomIndex
        ) {
            sliderRef.current.value = zoomIndex;
            sliderRef.current.dataBind();
        }

        updateZoomLabel(zoomIndex);
    };

    const onActionBegin = (
        args: any
    ): void => {
        if (
            args.requestType ===
            'toolbarItemRendering'
        ) {
            const zoomSliderItem = {
                align: 'Right',
                cssClass: 'zoom-slider-item',
                template: () => toolbarTemplate()
            };

            args.items.push(zoomSliderItem);
            return;
        }
    };

    const onActionComplete = (
        args: ActionEventArgs
    ): void => {
        if (
            args.requestType !== 'zoomChange' &&
            args.requestType !== 'zoomTo'
        ) {
            return;
        }

        const schedule: ScheduleComponent | null =
            scheduleRef.current;

        if (!schedule || !schedule.zoomLevel) {
            return;
        }

        updateZoomIndex(schedule.zoomLevel);
    };

    const onSliderChange = (
        args: SliderChangeEventArgs
    ): void => {
        const index: number = Number(args.value);

        if (
            Number.isNaN(index) ||
            index < 0 ||
            index >= zoomLevels.length
        ) {
            return;
        }

        applyZoomLevel(index);
    };

    const toolbarTemplate = (): JSX.Element => {
        
        const activeZoomLevel: string =
            scheduleRef.current?.zoomLevel ||
            initialZoomLevel;

        const activeZoomIndex: number = Math.max(
            0,
            getZoomIndex(activeZoomLevel)
        );

        return (
            <div className="zoom-toolbar-wrapper">
                <span
                    id="zoom-level-label"
                    className="zoom-level-label"
                >
                    Zoom {activeZoomIndex + 1} of{' '}
                    {zoomLevels.length}
                </span>

                <SliderComponent
                    ref={sliderRef}
                    id="zoom-slider"
                    min={0}
                    max={zoomLevels.length - 1}
                    step={1}
                    value={activeZoomIndex}
                    showButtons={true}
                    changed={onSliderChange}
                />
            </div>
        );
    };

    const headerIndentTemplate = (): JSX.Element => {
        return (
            <div className="resource-header-text">
                Staff
            </div>
        );
    };

    const resourceHeaderTemplate = (
        props: ResourceDetails
    ): JSX.Element => {
        const resourceData = props.resourceData;

        return (
            <div className="resource-template">
                <div className="resource-avatar">
                    {resourceData.ImageSrc ? (
                        <img
                            className="resource-image"
                            src={`src/schedule/images/${resourceData.ImageSrc}.png`}
                            alt={resourceData.Text}
                        />
                    ) : (
                        <div
                            className="resource-initial"
                            style={{
                                background: resourceData.Color
                            }}
                        >
                            {resourceData.Initial}
                        </div>
                    )}
                </div>

                <div className="resource-details">
                    <div className="resource-name">
                        {resourceData.Text}
                    </div>

                    <div className="resource-designation">
                        {resourceData.Designation}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="schedule-control-section">
            <div className="col-lg-12 control-section">
                <div className="control-wrapper">
                    <ScheduleComponent
                        ref={setScheduleRef}
                        cssClass="timeline-zooming-schedule"
                        width="100%"
                        height="650px"
                        selectedDate={
                            new Date(currentYear, 5, 1)
                        }
                        workDays={[0, 1, 2, 3, 4, 5]}
                        eventSettings={{
                            dataSource: eventData
                        }}
                        zoomLevels={zoomLevels}
                        zoomLevel={initialZoomLevel}
                        group={{
                            byGroupID: false,
                            resources: ['Owners']
                        }}
                        allowDragAndDrop={true}
                        allowResizing={true}
                        headerIndentTemplate={
                            headerIndentTemplate
                        }
                        resourceHeaderTemplate={
                            resourceHeaderTemplate
                        }
                        actionBegin={onActionBegin}
                        actionComplete={onActionComplete}
                    >
                        <ResourcesDirective>
                            <ResourceDirective
                                field="OwnerId"
                                title="Staff"
                                name="Owners"
                                allowMultiple={false}
                                dataSource={ownerData}
                                textField="Text"
                                idField="Id"
                                colorField="Color"
                            />
                        </ResourcesDirective>

                        <Inject
                            services={[
                                TimelineViews,
                                TimelineMonth,
                                TimelineYear,
                                Resize,
                                DragAndDrop
                            ]}
                        />
                    </ScheduleComponent>
                </div>
            </div>

            <div id="action-description">
                <p>
                    This demo showcases the React Scheduler with the built-in timeline zooming
                    feature. Drag the Syncfusion Slider on the right side of the toolbar to switch between
                    ten predefined zoom presets - from a year-long Timeline view down to a one-day view -
                    and inspect the project allocation of each team member at the desired level of detail.
                </p>
            </div>

            <div id="description">
                <p>
                    In this sample, the Scheduler is grouped by the <code>Owners</code> resource so the
                    appointments of each team member are rendered in their own row. The Scheduler is
                    configured with ten zoom presets through the <code>zoomLevels</code> property:
                    <code>Timeline Year</code> - Vertical,
                    <code>Timeline Month</code> (Compact, Medium, Wide),
                    <code>Timeline Week</code> 60m (Compact, Medium, Wide), and
                    <code>Timeline Day</code> 60m (Compact, Medium, Wide). A custom toolbar entry of
                    type <code>Input</code> hosts a Syncfusion <code>Slider</code> that drives the active
                    preset by updating the <code>zoomLevel</code> property. The
                    <code>Zoom X of 10</code> label inside the toolbar stays in sync with the selected
                    preset.
                </p>

                <p>
                    The <code>resourceHeaderTemplate</code> renders a circular avatar for each resource
                    - a real photo when one is available, otherwise a colored circle with the resource
                    initial - along with the resource name and designation. The
                    <code>headerIndentTemplate</code> shows the <code>Staff</code> label above the
                    resource column. In the <code>Timeline Year</code> preset, the appointment subject is
                    sized to <code>12px</code> and the appointment time text is hidden so the
                    year-long view remains compact and readable.
                </p>

                <p>
                    Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our <a target="_blank" href="https://www.syncfusion.com/scheduler-sdk/react-scheduler">React Scheduler</a> component page.
                </p>
            </div>
        </div>
    );
};

export default TimelineZooming;