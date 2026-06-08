import { useState, useCallback } from 'react';

/**
 * useForm — lightweight form state + validation
 *
 * @param {Object} initialValues   - field name → initial value
 * @param {Object} validators      - field name → (value, allValues) => errorString | null
 *
 * @returns {Object} { values, errors, touched, isSubmitting, dirty,
 *                     handleChange, handleBlur, setValue,
 *                     validateAll, reset, setIsSubmitting }
 *
 * Example:
 *   const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(
 *     { email: '', name: '' },
 *     {
 *       email: (v) => !v ? 'Required' : !v.includes('@') ? 'Invalid email' : null,
 *       name:  (v) => !v ? 'Required' : v.length < 2 ? 'Too short' : null,
 *     }
 *   );
 */
export function useForm(initialValues = {}, validators = {}) {
  const [values, setValues]           = useState(initialValues);
  const [errors, setErrors]           = useState({});
  const [touched, setTouched]         = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Run a single field's validator
  const validateField = useCallback((name, value, allValues) => {
    const fn = validators[name];
    if (!fn) return null;
    return fn(value, allValues) || null;
  }, [validators]);

  // onChange — update value; re-validate if already touched
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setValues(prev => {
      const next = { ...prev, [name]: newValue };
      if (touched[name]) {
        const err = validateField(name, newValue, next);
        setErrors(prev => ({ ...prev, [name]: err || '' }));
      }
      return next;
    });
  }, [touched, validateField]);

  // onBlur — mark touched and validate
  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const err = validateField(name, value, values);
    setErrors(prev => ({ ...prev, [name]: err || '' }));
  }, [values, validateField]);

  // Programmatically set a single value (e.g., amount buttons)
  const setValue = useCallback((name, value) => {
    setValues(prev => {
      const next = { ...prev, [name]: value };
      if (touched[name]) {
        const err = validateField(name, value, next);
        setErrors(prev => ({ ...prev, [name]: err || '' }));
      }
      return next;
    });
  }, [touched, validateField]);

  // Run all validators — returns true if form is valid
  const validateAll = useCallback(() => {
    const newErrors = {};
    const newTouched = {};
    let valid = true;

    Object.keys(validators).forEach(name => {
      newTouched[name] = true;
      const err = validateField(name, values[name] ?? '', values);
      if (err) {
        newErrors[name] = err;
        valid = false;
      }
    });

    setTouched(prev => ({ ...prev, ...newTouched }));
    setErrors(prev => ({ ...prev, ...newErrors }));
    return valid;
  }, [values, validators, validateField]);

  // Reset to initial state
  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const dirty = Object.keys(initialValues).some(k => values[k] !== initialValues[k]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    dirty,
    setValues,
    setValue,
    handleChange,
    handleBlur,
    validateAll,
    reset,
    setIsSubmitting,
  };
}

// ── Reusable validators ──────────────────────────────────────
export const validators = {
  required: (msg = 'This field is required.') =>
    (v) => (!v || String(v).trim() === '') ? msg : null,

  email: (msg = 'Please enter a valid email address.') =>
    (v) => v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? msg : null,

  phone: (msg = 'Please enter a valid phone number.') =>
    (v) => v && !/^[\d\s+\-()]{7,20}$/.test(v) ? msg : null,

  minLength: (n, msg) =>
    (v) => v && v.length < n ? (msg || `Must be at least ${n} characters.`) : null,

  maxLength: (n, msg) =>
    (v) => v && v.length > n ? (msg || `Must be no more than ${n} characters.`) : null,

  positiveNumber: (msg = 'Please enter a valid amount.') =>
    (v) => (!v || isNaN(Number(v)) || Number(v) <= 0) ? msg : null,

  // Compose multiple validators (all run; first error wins)
  compose: (...fns) => (v, all) => {
    for (const fn of fns) {
      const err = fn(v, all);
      if (err) return err;
    }
    return null;
  },
};
