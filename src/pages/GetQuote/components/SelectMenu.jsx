import { useEffect, useId, useRef, useState } from 'react';
import { controlClass, popoverClass } from './fieldStyles';
import usePopover from './usePopover';

// Custom dropdown with keyboard support and an optional search box.
// options: [{ value, label, flagCode? }]
function Flag({ code }) {
  if (!code) return null;
  return (
    <img
      src={`https://flagcdn.com/24x18/${code}.png`}
      srcSet={`https://flagcdn.com/48x36/${code}.png 2x`}
      width="20"
      height="15"
      alt=""
      loading="lazy"
      className="w-5 h-[15px] rounded-[2px] object-cover flex-shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
    />
  );
}

export default function SelectMenu({
  value,
  onChange,
  options,
  placeholder,
  ariaLabel,
  error,
  searchable = false,
  clearable = true,
}) {
  const { isOpen, opensUp, open, close, rootRef, triggerRef } = usePopover(340);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const searchRef = useRef(null);
  const listId = useId();

  const selected = options.find((option) => option.value === value);
  const allOptions = clearable && value ? [{ value: '', label: 'Clear selection', isClear: true }, ...options] : options;
  const term = query.trim().toLowerCase();
  const visible = term
    ? options.filter((option) => option.label.toLowerCase().includes(term))
    : allOptions;

  const openMenu = () => {
    setQuery('');
    setActiveIndex(Math.max(allOptions.findIndex((option) => option.value === value), 0));
    open();
  };

  const choose = (option) => {
    onChange(option.value);
    close(true);
  };

  useEffect(() => {
    if (isOpen && searchable) searchRef.current?.focus({ preventScroll: true });
  }, [isOpen, searchable]);

  // Keep the highlighted row visible without scrolling the page itself.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.children[activeIndex];
    if (!isOpen || !row) return;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
    }
  }, [isOpen, activeIndex]);

  const handleKeyDown = (event) => {
    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openMenu();
      }
      return;
    }
    const last = visible.length - 1;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, last));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Home' && !searchable) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End' && !searchable) {
      event.preventDefault();
      setActiveIndex(last);
    } else if (event.key === 'Enter' || (event.key === ' ' && !searchable)) {
      event.preventDefault();
      if (visible[activeIndex]) choose(visible[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (!searchable && event.key.length === 1) {
      const match = visible.findIndex((option) => option.label.toLowerCase().startsWith(event.key.toLowerCase()));
      if (match >= 0) setActiveIndex(match);
    }
  };

  const activeId = isOpen && visible[activeIndex] ? `${listId}-${activeIndex}` : undefined;

  return (
    <div ref={rootRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-invalid={error ? 'true' : undefined}
        aria-activedescendant={searchable ? undefined : activeId}
        onClick={() => (isOpen ? close() : openMenu())}
        className={`${controlClass(error, isOpen)} flex items-center justify-between gap-3 text-left cursor-pointer`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Flag code={selected?.flagCode} />
          <span className={`truncate ${selected ? '' : 'text-surface-400'}`}>
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <svg
          className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-brand-600' : 'text-surface-400'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className={`${popoverClass} w-full min-w-[180px] overflow-hidden ${opensUp ? 'bottom-full mb-2' : 'top-full mt-2'}`}>
          {searchable && (
            <div className="p-2 border-b border-surface-100">
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search…"
                aria-label={`Search ${ariaLabel}`}
                aria-controls={listId}
                aria-activedescendant={activeId}
                autoComplete="off"
                className="w-full px-3 py-2 rounded-[9px] bg-surface-100 border border-transparent font-body text-[13px] text-surface-850 placeholder:text-surface-400 focus:outline-none focus:bg-white focus:border-brand-600"
              />
            </div>
          )}
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={ariaLabel}
            data-lenis-prevent
            className="relative max-h-[260px] overflow-y-auto overscroll-contain p-1.5 m-0 list-none"
          >
            {visible.map((option, index) => {
              const isSelected = !option.isClear && option.value === value;
              return (
                <li
                  key={option.value || 'clear'}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onPointerMove={() => setActiveIndex(index)}
                  onClick={() => choose(option)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-[9px] font-body text-[13.5px] cursor-pointer ${
                    index === activeIndex ? 'bg-brand-50' : ''
                  } ${isSelected ? 'text-brand-600 font-bold' : option.isClear ? 'text-surface-400' : 'text-surface-700 font-medium'}`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Flag code={option.flagCode} />
                    <span>{option.label}</span>
                  </span>
                  {isSelected && (
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </li>
              );
            })}
          </ul>
          {visible.length === 0 && (
            <p className="px-4 pb-3 m-0 font-body text-[12.5px] text-surface-400">No matches found.</p>
          )}
        </div>
      )}
    </div>
  );
}
