import { useEffect, useRef, useState } from 'react';
import { controlClass, popoverClass } from './fieldStyles';
import usePopover from './usePopover';
import { addDays, addMonths, formatDate, fromISODate, toISODate } from './dateUtils';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const navButtonClass =
  'w-9 h-9 flex items-center justify-center rounded-full border border-surface-200 bg-white text-surface-600 cursor-pointer transition-colors hover:border-brand-600 hover:text-brand-600 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-surface-200 disabled:hover:text-surface-600';

const Chevron = ({ direction }) => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
  </svg>
);

// Calendar for a future delivery date: past days cannot be picked.
export default function DatePicker({ value, onChange, placeholder, ariaLabel }) {
  const { isOpen, opensUp, open, close, rootRef, triggerRef } = usePopover(400);
  const today = toISODate(new Date());
  const [cursor, setCursor] = useState(() => fromISODate(value || today));
  const gridRef = useRef(null);
  const focusDay = useRef(false);

  const cursorISO = toISODate(cursor);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday first
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const isFirstMonth = cursorISO.slice(0, 7) <= today.slice(0, 7);

  // Never let the cursor sit on a past day.
  const moveTo = (date) => setCursor(toISODate(date) < today ? fromISODate(today) : date);

  const openCalendar = () => {
    moveTo(fromISODate(value || today));
    focusDay.current = true;
    open();
  };

  const choose = (iso) => {
    onChange(iso);
    close(true);
  };

  useEffect(() => {
    if (!isOpen || !focusDay.current) return;
    gridRef.current?.querySelector(`[data-date="${cursorISO}"]`)?.focus({ preventScroll: true });
    focusDay.current = false;
  }, [isOpen, cursorISO]);

  const handleGridKeyDown = (event) => {
    const moves = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      PageUp: () => addMonths(cursor, -1),
      PageDown: () => addMonths(cursor, 1),
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    focusDay.current = true;
    moveTo(moves[event.key]());
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) {
          e.preventDefault();
          close(true);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={value ? `${ariaLabel}: ${formatDate(value)}` : ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? close() : openCalendar())}
        className={`${controlClass(false, isOpen)} flex items-center justify-between gap-3 text-left cursor-pointer`}
      >
        <span className={`truncate ${value ? '' : 'text-surface-400'}`}>{value ? formatDate(value) : placeholder}</span>
        <svg className={`w-[18px] h-[18px] flex-shrink-0 ${isOpen ? 'text-brand-600' : 'text-surface-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3M3 11h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
        </svg>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={ariaLabel}
          className={`${popoverClass} w-full max-w-[320px] min-w-[280px] p-3 ${opensUp ? 'bottom-full mb-2' : 'top-full mt-2'}`}
        >
          <div className="flex items-center justify-between gap-2 pb-3">
            <button type="button" aria-label="Previous month" disabled={isFirstMonth} onClick={() => moveTo(addMonths(cursor, -1))} className={navButtonClass}>
              <Chevron direction="left" />
            </button>
            <span className="font-heading font-bold text-[14px] text-heading" aria-live="polite">
              {cursor.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </span>
            <button type="button" aria-label="Next month" onClick={() => moveTo(addMonths(cursor, 1))} className={navButtonClass}>
              <Chevron direction="right" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 pb-1">
            {WEEKDAYS.map((day) => (
              <span key={day} className="text-center font-body text-[10.5px] font-bold uppercase text-surface-400">{day}</span>
            ))}
          </div>

          <div ref={gridRef} className="grid grid-cols-7 gap-1" onKeyDown={handleGridKeyDown}>
            {Array.from({ length: offset }, (_, i) => <span key={`blank-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const date = new Date(year, month, i + 1);
              const iso = toISODate(date);
              const isSelected = iso === value;
              const isPast = iso < today;
              return (
                <button
                  key={iso}
                  type="button"
                  data-date={iso}
                  disabled={isPast}
                  tabIndex={iso === cursorISO ? 0 : -1}
                  aria-label={formatDate(iso)}
                  aria-pressed={isSelected}
                  aria-current={iso === today ? 'date' : undefined}
                  onClick={() => choose(iso)}
                  className={`h-9 rounded-full font-body text-[13px] font-semibold border cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    isSelected
                      ? 'bg-brand-600 border-brand-600 text-white'
                      : isPast
                        ? 'border-transparent bg-transparent text-surface-300 cursor-not-allowed'
                        : iso === today
                          ? 'border-brand-300 bg-white text-brand-600 hover:bg-brand-50'
                          : 'border-transparent bg-transparent text-surface-700 hover:bg-brand-50 hover:text-brand-600'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 mt-2 border-t border-surface-100">
            <button type="button" onClick={() => choose('')} className="bg-transparent border-none cursor-pointer font-body text-[12px] font-semibold text-surface-400 hover:text-surface-700 px-1 py-1">
              Clear
            </button>
            <button type="button" onClick={() => choose(today)} className="bg-transparent border-none cursor-pointer font-body text-[12px] font-bold text-brand-600 px-1 py-1">
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
