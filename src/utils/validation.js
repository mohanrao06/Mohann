/**
 * Validates a single field. Returns an error string or null.
 * Extend as needed.
 */
export const validators = {
  required: (v) => (v && String(v).trim().length > 0 ? null : 'This field is required'),
  email: (v) =>
    !v
      ? 'Email is required'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? null
        : 'Please enter a valid email',
  minLength: (n) => (v) =>
    v && String(v).trim().length >= n ? null : `Must be at least ${n} characters`,
};

/**
 * Validates a form object against a schema.
 * @param {object} values
 * @param {object} schema  e.g. { email: [validators.required, validators.email] }
 * @returns {object}      errors map (empty if valid)
 */
export function validateForm(values, schema) {
  const errors = {};
  for (const field in schema) {
    for (const rule of schema[field]) {
      const err = rule(values[field]);
      if (err) {
        errors[field] = err;
        break;
      }
    }
  }
  return errors;
}
