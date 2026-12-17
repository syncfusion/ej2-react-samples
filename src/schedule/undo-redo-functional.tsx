import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
  ScheduleComponent, Day, Week, TimelineViews, TimelineMonth, Inject, Resize, DragAndDrop, UndoRedo,
  ActionEventArgs, EventRenderedArgs
} from '@syncfusion/ej2-react-schedule';
import { extend } from '@syncfusion/ej2-base';
import { updateSampleSection } from '../common/sample-base';
import './undo-redo.css';

/**
 *  Schedule undo / redo sample
 */

const getWeekMonday = (): Date => {
  const today = new Date();
  const day = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() + (day === 0 ? -6 : 1 - day));
  monday.setHours(0, 0, 0, 0);
  return monday;
};

const baseDate: Date = getWeekMonday();
const getDate = (dayOffset: number, hour: number, minute: number): Date => {
  const date = new Date(baseDate);
  date.setDate(baseDate.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  return date;
};

const teamTaskData: Record<string, any>[] = [
  { Id: 1, Subject: 'Sprint Planning Meeting', StartTime: getDate(0, 9, 0), EndTime: getDate(0, 10, 30), CategoryColor: '#1aaa55', Description: 'Plan sprint backlog and assign sprint goals to the dev team.' },
  { Id: 2, Subject: 'Architecture & Code Review', StartTime: getDate(0, 11, 30), EndTime: getDate(0, 13, 0), CategoryColor: '#357cd2', Description: 'Review pull requests and discuss module decoupling strategy.' },
  { Id: 3, Subject: 'Customer Discussion - Enterprise Sync', StartTime: getDate(1, 10, 0), EndTime: getDate(1, 11, 30), CategoryColor: '#7fa900', Description: 'Present upcoming calendar synchronization milestones.' },
  { Id: 4, Subject: 'Release Validation & Testing', StartTime: getDate(1, 13, 30), EndTime: getDate(1, 15, 0), CategoryColor: '#ea7a57', Description: 'Validate release candidate build against regression suites.' },
  { Id: 5, Subject: 'UI/UX Design Alignment', StartTime: getDate(2, 9, 30), EndTime: getDate(2, 11, 0), CategoryColor: '#00bdae', Description: 'Align on toolbar styling and history manager feedback.' },
  { Id: 6, Subject: 'Tech Stack Synchronization', StartTime: getDate(2, 11, 30), EndTime: getDate(2, 13, 0), CategoryColor: '#f57f17', Description: 'Review dependency updates and pipeline optimizations.' },
  { Id: 7, Subject: 'Database Migration Strategy', StartTime: getDate(4, 10, 0), EndTime: getDate(4, 12, 0), CategoryColor: '#8e24aa', Description: 'Review schema migration scripts for customer deployment.' },
  { Id: 8, Subject: 'Product Roadmap Discussion', StartTime: getDate(5, 11, 0), EndTime: getDate(5, 12, 30), CategoryColor: '#357cd2', Description: 'Review upcoming quarterly goals and deliverables.' }
];

const UndoRedoSample = () => {
  const scheduleObj = useRef<ScheduleComponent>(null);
  const [undoCount, setUndoCount] = useState<number>(0);
  const [redoCount, setRedoCount] = useState<number>(0);
  const data = useRef<Record<string, any>[]>(extend([], teamTaskData, null, true) as Record<string, any>[]).current;

  useEffect(() => {
    updateSampleSection();
  }, []);

  const updateToolbarState = (): void => {
    if (!scheduleObj.current) {
      return;
    }
    const history: any = scheduleObj.current.getUndoRedoHistory ?
      scheduleObj.current.getUndoRedoHistory() : { undoStack: [], redoStack: [] };
    setUndoCount(history && history.undoStack ? history.undoStack.length : 0);
    setRedoCount(history && history.redoStack ? history.redoStack.length : 0);
  };

  const onEventRendered = (args: EventRenderedArgs): void => {
    if (args.data && args.data.CategoryColor) {
      args.element.style.backgroundColor = args.data.CategoryColor as string;
    }
  };

  const onActionComplete = (args: ActionEventArgs): void => {
    if (['eventCreated', 'eventChanged', 'eventRemoved', 'undoAction', 'redoAction'].indexOf(args.requestType) > -1) {
      updateToolbarState();
    }
  };

  const onClear = (): void => {
    scheduleObj.current.clearUndoRedoHistory();
    updateToolbarState();
  };

  return (
    <div className='schedule-control-section'>
      <div id='scheduleUndoRedo' className='col-lg-12 control-section'>
        <div className='control-wrapper undo-redo-sample-wrapper'>
          <div className='undo-redo-toolbar-container'>
            <div className='undo-redo-action-group'>
              <button id='undoBtn' className='e-btn undo-redo-btn' title='Revert last action (Ctrl+Z)'
                disabled={undoCount === 0} onClick={() => scheduleObj.current.undo()}>
                <span className='e-btn-icon e-icons e-undo'></span>
                <span className='e-tbar-btn-text'>Undo</span>
                <span id='undoCount'>{undoCount}</span>
              </button>
              <button id='redoBtn' className='e-btn undo-redo-btn' title='Re-apply reverted action (Ctrl+Y)'
                disabled={redoCount === 0} onClick={() => scheduleObj.current.redo()}>
                <span className='e-btn-icon e-icons e-redo'></span>
                <span className='e-tbar-btn-text'>Redo</span>
                <span id='redoCount'>{redoCount}</span>
              </button>
              <div className='undo-redo-separator'></div>
              <button id='clearBtn' className='e-btn e-flat undo-redo-btn' title='Clear all history'
                disabled={undoCount === 0 && redoCount === 0} onClick={onClear}>
               <span className='e-btn-icon e-icons e-trash'></span>
                <span className='e-tbar-btn-text'>Clear History</span>
              </button>
            </div>
          </div>
          <ScheduleComponent id='schedule' width='100%' height='650px' selectedDate={baseDate} currentView='Week'
            ref={scheduleObj} views={['Day', 'Week', 'TimelineWeek', 'TimelineMonth']}
            undoRedoSettings={{ enable: true, historyLimit: 50 }}
            eventSettings={{ dataSource: data }} eventRendered={onEventRendered} actionComplete={onActionComplete}>
            <Inject services={[Day, Week, TimelineViews, TimelineMonth, Resize, DragAndDrop, UndoRedo]} />
          </ScheduleComponent>
        </div>
      </div>
      <div id='action-description'>
        <p>
          This demo showcases the <strong>Undo and Redo</strong> capability of the Scheduler component in a Team Task Planning scenario.
          Users can effortlessly revert and re-apply event creations, updates, deletions, drag-and-drop movements, and duration resizes.
        </p>
      </div>
      <div id='description'>
        <p>
            The <strong>Undo / Redo</strong> feature enables complete tracking of user modifications in the Scheduler. Once the <code>UndoRedo</code> module is injected, all add, edit, delete, drag, and resize actions are automatically recorded and can be reverted or restored as needed.
        </p>
        <p>
            In this demo, a compact right-aligned toolbar provides immediate control and visibility over action history:
        </p>
        <ul>
            <li>
                <strong>Undo:</strong> Reverts the last add, edit, delete, drag, or resize operation, or can be triggered using the standard Undo keyboard shortcut
                (<code>Ctrl + Z</code> on Windows/Linux, <code>⌘ + Z</code> on macOS).
            </li>
            <li>
                <strong>Redo:</strong> Re-applies the most recently reverted action, or can be triggered using the standard Redo keyboard shortcut
                (<code>Ctrl + Y</code> or <code>Ctrl + Shift + Z</code> on Windows/Linux,
                <code>⌘ + Shift + Z</code> on macOS).
            </li>
            <li>
                <strong>Clear History:</strong> Clears both undo and redo stacks, removing all recorded action history.
            </li>
        </ul>
        <p>
            <strong>Module Injection</strong>
        </p>
        <p>
            To enable undo and redo support, import the <code>UndoRedo</code> module from <code>@syncfusion/ej2-schedule</code> and inject it using <code>Schedule.Inject(UndoRedo)</code>.
        </p>
        <p>
          Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our <a target="_blank" href="https://www.syncfusion.com/scheduler-sdk/react-scheduler">React Scheduler</a> component page.
        </p>
      </div>
    </div>
  );
};
export default UndoRedoSample;
