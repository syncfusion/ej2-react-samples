import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, TimelineViews,
    ResourcesDirective, ResourceDirective, Inject, Resize, DragAndDrop, FixedRows,
    ActionEventArgs
} from '@syncfusion/ej2-react-schedule';
import './frozen-rows.css';
import { SampleBase } from '../common/sample-base';

/**
 * Schedule frozen rows sample
 */

interface Member {
    id: number;
    text: string;
    designation: string;
    color: string;
    fixed: boolean;
}

interface Block {
    subject: string;
    roles: string[];
}

const fixedRowsConfig = {
    enable: true,
    showSeparator: true
};

export class FrozenRowsSample extends SampleBase<{}, {}> {
    private scheduleObj: ScheduleComponent;
    private toastObj: ToastComponent;

    /* 20 realistic team members. Managers and leads default to pinned. */
    private members: Member[] = [
        { id: 1, text: 'Amelia Watson', designation: 'Engineering Manager', color: '#ea7a57', fixed: true },
        { id: 2, text: 'Daniel Carter', designation: 'Delivery Lead', color: '#357cd2', fixed: true },
        { id: 3, text: 'Sophia Reynolds', designation: 'Product Manager', color: '#7fa900', fixed: false },
        { id: 4, text: 'Liam Foster', designation: 'Tech Lead', color: '#df5286', fixed: false },
        { id: 5, text: 'Olivia Bennett', designation: 'Senior Developer', color: '#00bdae', fixed: false },
        { id: 6, text: 'Noah Mitchell', designation: 'Senior Developer', color: '#fec200', fixed: false },
        { id: 7, text: 'Emma Collins', designation: 'Developer', color: '#5978ee', fixed: false },
        { id: 8, text: 'Ethan Brooks', designation: 'Developer', color: '#1aaa55', fixed: false },
        { id: 9, text: 'Ava Morgan', designation: 'Developer', color: '#865fcf', fixed: false },
        { id: 10, text: 'Lucy Hayes', designation: 'QA Lead', color: '#f57f17', fixed: false },
        { id: 11, text: 'Mason Clark', designation: 'QA Engineer', color: '#cb6bb2', fixed: false },
        { id: 12, text: 'Isla Turner', designation: 'UX Designer', color: '#56ca85', fixed: false },
        { id: 13, text: 'Leo Parker', designation: 'UX Designer', color: '#e91e63', fixed: false },
        { id: 14, text: 'Chloe Diaz', designation: 'Scrum Master', color: '#00bcd4', fixed: false },
        { id: 15, text: 'Henry Walsh', designation: 'DevOps Engineer', color: '#ff9800', fixed: false },
        { id: 16, text: 'Grace Simmons', designation: 'Business Analyst', color: '#9c27b0', fixed: false },
        { id: 17, text: 'Oscar Reed', designation: 'Support Engineer', color: '#3f51b5', fixed: false },
        { id: 18, text: 'Ruby Nash', designation: 'Developer', color: '#8bc34a', fixed: false },
        { id: 19, text: 'Aiden Cole', designation: 'Developer', color: '#ff5722', fixed: false },
        { id: 20, text: 'Zoe Ellis', designation: 'Intern', color: '#795548', fixed: false }
    ];

    /* Monday of the current week — the sample always shows live data. */
    private weekStart: Date = ((): Date => {
        const t: Date = new Date();
        return new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay() + 6) % 7));
    })();

    private primaryBlocks: Block[] = [
        { subject: 'Sprint Planning', roles: ['Engineering Manager', 'Delivery Lead', 'Product Manager', 'Tech Lead', 'Scrum Master'] },
        { subject: 'Architecture Review', roles: ['Engineering Manager', 'Tech Lead', 'Senior Developer'] },
        { subject: 'Feature Development', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'Code Review & Refactoring', roles: ['Senior Developer', 'Developer'] },
        { subject: 'QA Regression Suite', roles: ['QA Lead', 'QA Engineer'] },
        { subject: 'UX Design Sprint', roles: ['UX Designer'] },
        { subject: 'Release Readiness', roles: ['Engineering Manager', 'Delivery Lead', 'QA Lead', 'DevOps Engineer'] },
        { subject: 'CI/CD Pipeline Optimization', roles: ['DevOps Engineer'] },
        { subject: 'Client Demos & Feedback', roles: ['Product Manager', 'Business Analyst'] },
        { subject: 'Scrum Ceremonies', roles: ['Scrum Master'] },
        { subject: 'Support Queue Triage', roles: ['Support Engineer'] },
        { subject: 'Production Deployment', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Performance Tuning', roles: ['Senior Developer', 'QA Engineer'] },
        { subject: 'Research Spike', roles: ['Developer'] },
        { subject: 'Stakeholder Sync', roles: ['Engineering Manager', 'Product Manager', 'Business Analyst'] },
        { subject: 'Mentoring & Onboarding', roles: ['Tech Lead', 'Senior Developer', 'Intern'] },
        { subject: 'Security Audit & Compliance', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Design Review Session', roles: ['UX Designer', 'Product Manager'] },
        { subject: 'Bug Triage', roles: ['QA Lead', 'Developer'] },
        { subject: 'Tech Debt Analysis', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'User Story Mapping', roles: ['Product Manager', 'Scrum Master', 'Business Analyst'] },
        { subject: 'API Gateway Migration', roles: ['Senior Developer', 'DevOps Engineer'] },
        { subject: 'Accessibility Audit', roles: ['UX Designer', 'QA Engineer'] },
        { subject: 'Database Optimization', roles: ['Senior Developer', 'Developer', 'QA Engineer'] }
    ];

    private dayPatterns: number[][] = [
        [4.5, 5], [5, 4.5], [3, 3.5, 3], [6, 3.5],
        [3.5, 6], [4, 5.5], [5.5, 4], [3, 3, 3.5]
    ];

    private buildAppointments(): Record<string, unknown>[] {
        const appointments: Record<string, unknown>[] = [];
        let id: number = 1;

        this.members.forEach((member: Member): void => {
            for (let day: number = 0; day < 5; day++) {
                const dayDate: Date = new Date(this.weekStart);
                dayDate.setDate(this.weekStart.getDate() + day);

                /* Different pattern for each member-day combination. */
                const patternIdx: number = (member.id * 7 + day * 13) % this.dayPatterns.length;
                const pattern: number[] = this.dayPatterns[patternIdx];

                /* Rotating subject pool matched to the designation. */
                const pool: Block[] = this.primaryBlocks.filter((b: Block): boolean =>
                    b.roles.indexOf(member.designation) !== -1);

                let cursor: number = 9;
                pattern.forEach((duration: number, slot: number): void => {
                    const block: Block = pool.length > 0
                        ? pool[(member.id * 3 + day * 5 + slot * 7) % pool.length]
                        : { subject: 'Focus Time', roles: [] };
                    const start: Date = new Date(dayDate);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    appointments.push({
                        Id: id++,
                        Subject: block.subject,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 60 * 60 * 1000),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5;
                });
            }
        });
        return appointments;
    }

    private resourceHeaderTemplate(props: any): JSX.Element {
        const member: Member = props.resourceData as Member;
        const isFixed: boolean = !!props.isFixed;
        const togglePin = (e: React.SyntheticEvent): void => {
            e.stopPropagation();
            e.preventDefault();
            if (isFixed && props.unpin) {
                props.unpin();
            } else if (!isFixed && props.pin) {
                props.pin();
            }
        };
        return (
            <div className='member-header'>
                <span
                    className={'member-fav' + (isFixed ? ' pinned' : '')}
                    title={isFixed ? 'Click to unpin' : 'Click to pin'}
                    role='button'
                    tabIndex={0}
                    onClick={togglePin}
                    onKeyDown={(e: React.KeyboardEvent<HTMLSpanElement>): void => {
                        if (e.key === 'Enter' || e.key === ' ' || e.keyCode === 13 || e.keyCode === 32) {
                            togglePin(e);
                        }
                    }}
                >
                    {isFixed ? '\u2605' : '\u2606'}
                </span>
                <div
                    className='member-avatar'
                    style={{ background: member.color }}
                >
                    {member.text.charAt(0)}
                </div>
                <div className='member-info'>
                    <span className='member-name'>{member.text}</span>
                    <span className='member-designation'>{member.designation}</span>
                </div>
            </div>
        );
    }

    private onActionBegin(args: ActionEventArgs): void {
        if (args.requestType === 'resourceFix') {
            const fixedRowsModule: any = (this.scheduleObj as any).fixedRowsModule;
            const fixedCount: number = fixedRowsModule ? fixedRowsModule.getFixedResources().length : 0;
            if (fixedCount >= 3) {
                args.cancel = true;
                if (this.toastObj) {
                    this.toastObj.show({
                        title: 'Resource limit reached',
                        content: 'Maximum of 3 resources can be pinned.'
                    });
                }
            }
        }
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='control-wrapper'>
                        <ScheduleComponent
                            width='100%'
                            height='650px'
                            cssClass='frozen-rows-schedule'
                            ref={schedule => this.scheduleObj = schedule}
                            selectedDate={new Date(this.weekStart)}
                            currentView='TimelineWeek'
                            rowAutoHeight={false}
                            allowDragAndDrop={true}
                            allowResizing={true}
                            group={{ resources: ['Members'], fixedRows: fixedRowsConfig }}
                            resourceHeaderTemplate={this.resourceHeaderTemplate.bind(this)}
                            eventSettings={{ dataSource: this.buildAppointments() }}
                            actionBegin={this.onActionBegin.bind(this)}
                        >
                            <ResourcesDirective>
                                <ResourceDirective
                                    field='MemberId'
                                    title='Team Member'
                                    name='Members'
                                    allowMultiple={false}
                                    dataSource={this.members}
                                    textField='text'
                                    idField='id'
                                    colorField='color'
                                    fixedField='fixed'
                                />
                            </ResourcesDirective>
                            <ViewsDirective>
                                <ViewDirective option='TimelineDay' />
                                <ViewDirective option='TimelineWeek' />
                            </ViewsDirective>
                            <Inject services={[TimelineViews, Resize, DragAndDrop, FixedRows]} />
                        </ScheduleComponent>
                        <ToastComponent
                            ref={toast => this.toastObj = toast}
                            cssClass='e-toast-warning'
                            position={{ X: 'Right', Y: 'Top' }}
                            newestOnTop={true}
                            showCloseButton={true}
                            timeOut={3000}
                            target='.frozen-rows-schedule'
                        />
                    </div>
                </div>

                <div id='action-description'>
                    <p>
                        This demo showcases the Scheduler Frozen Rows capability with a dedicated Fav
                        column. Critical team members &mdash; managers and leads &mdash; remain pinned at the
                        top while the rest of the team scrolls independently, keeping high-priority
                        schedules always visible in large resource-oriented timeline layouts.
                    </p>
                </div>

                <div id='description'>
                    <p>
                        In this example, the Scheduler opens in <code>TimelineWeek</code> view and also
                        supports <code>TimelineDay</code>. The Engineering Manager, Delivery Lead and
                        Product Manager are pinned by default, with a starred (<b>&#9733;</b>) Fav column
                        that visually distinguishes pinned resources from unpinned ones (<b>&#9734;</b>).
                        The <code>actionBegin</code> handler limits the pinned region to a maximum of 3 rows.
                    </p>
                    <p><b>How frozen rows work</b></p>
                    <p>
                        The <code>fixedField</code> of a resource collection maps to a boolean field
                        that marks rows to pin. The <code>group.fixedRows</code> settings control the
                        frozen region: <code>enable</code> turns it on or off,
                        <code>showSeparator</code> draws a separator between the two sections, and
                        <code>separatorTemplate</code> customises the separator content. The
                        <code>FixedRows</code> module (injected alongside the timeline views) is
                        required.
                    </p>
                    <p><b>Fav column and interactive pinning</b></p>
                    <p>
                        The resource header template includes a star icon: a filled star
                        (<b>&#9733;</b>) indicates a pinned resource, while an empty star
                        (<b>&#9734;</b>) indicates an unpinned resource. Clicking the star immediately
                        moves the resource between the frozen and scrollable sections without a page
                        refresh or loading indicator. The template context provides
                        <code>isFixed</code>, <code>canPin</code>, <code>canUnpin</code>,
                        <code>pin()</code> and <code>unpin()</code>.
                    </p>
                    <p><b>What stays consistent</b></p>
                    <p>
                        Frozen rows stay fixed while the rows below scroll vertically. Timeline headers
                        and appointments remain aligned between the two regions. Selection, the Quick
                        Info popup, event editor, drag-and-drop and resizing work identically in both
                        the frozen and scrollable areas. Switching between <code>TimelineDay</code> and
                        <code>TimelineWeek</code> keeps all pinned states intact.
                    </p>
                    <p>
                        For the complete React Scheduler overview, features, pricing and
                        documentation, visit our <a target='_blank' rel='noopener noreferrer' href='https://www.syncfusion.com/scheduler-sdk/react-scheduler'>React Scheduler</a> page.
                    </p>
                </div>
            </div>
        );
    }
}
export default FrozenRowsSample;
