// Get Quote field styling. Scoped to this page on purpose: the shared
// FormField classes are also used by Contact Us and Careers.
export const controlClass = (hasError, isOpen = false) =>
  `w-full min-h-[48px] px-4 py-3 bg-white border rounded-[12px] font-body text-sm font-medium text-surface-850 transition-all duration-150 focus:outline-none focus-visible:ring-4 ${
    hasError
      ? 'border-red-300 focus:border-red-400 focus-visible:ring-red-100 placeholder:text-red-300'
      : isOpen
        ? 'border-brand-600 ring-4 ring-brand-600/10'
        : 'border-surface-200 hover:border-surface-300 focus:border-brand-600 focus-visible:ring-brand-600/10 placeholder:text-surface-400'
  }`;

export const popoverClass =
  'absolute left-0 z-50 bg-white border border-surface-200 rounded-[14px] shadow-[0_18px_50px_rgba(0,0,0,0.14)]';
