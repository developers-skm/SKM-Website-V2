// Rules for the contact step. Mirrors backend/src/routes/quote.js - change both.
export const LIMITS = {
  firstName: 20,
  lastName: 20,
  jobRole: 20,
  company: 120,
  email: 254,
  phone: 20, // typed characters, including spaces and hyphens
  message: 2000,
};

export const MESSAGE_MIN = 20;

// Letters from any language, plus spaces, dots, apostrophes and hyphens.
const NAME_PATTERN = /^[\p{L}\p{M} .'’-]+$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9]{7,15}$/;

const checkName = (value, label, min) => {
  if (value.length < min || value.length > 20) {
    return min > 1 ? `${label} must be ${min}–20 characters.` : `${label} must be 20 characters or fewer.`;
  }
  return NAME_PATTERN.test(value) ? '' : `${label} can contain letters only.`;
};

const RULES = {
  firstName: (v) => (!v ? 'First name is required.' : checkName(v, 'First name', 2)),
  lastName: (v) => (!v ? '' : checkName(v, 'Last name', 1)),
  company: (v) => {
    if (!v) return 'Company name is required.';
    return v.length < 2 || v.length > LIMITS.company ? `Company name must be 2–${LIMITS.company} characters.` : '';
  },
  jobRole: (v) => (v.length > LIMITS.jobRole ? `Job role must be ${LIMITS.jobRole} characters or fewer.` : ''),
  email: (v) => {
    if (!v) return 'Email is required.';
    if (!v.includes('@')) return 'Email must include the @ symbol.';
    return !EMAIL_PATTERN.test(v) || v.length > LIMITS.email ? 'Enter a valid email address, like name@company.com.' : '';
  },
  phone: (v) => {
    if (!v) return 'Phone number is required.';
    return PHONE_PATTERN.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid phone number (7–15 digits).';
  },
  message: (v) => {
    if (!v) return 'Please tell us about your requirement.';
    if (v.length < MESSAGE_MIN) return `Message must be at least ${MESSAGE_MIN} characters.`;
    return v.length > LIMITS.message ? `Message must be under ${LIMITS.message} characters.` : '';
  },
};

export const CONTACT_FIELDS = Object.keys(RULES);

// Returns the error text for one field, or '' when it is valid.
export const validateContactField = (name, value) => RULES[name](String(value ?? '').trim());
