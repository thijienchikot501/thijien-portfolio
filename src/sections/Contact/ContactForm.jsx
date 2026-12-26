import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { delivery, formFields, getEffectiveDeliveryMode } from '@/data/contact.js';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const effectiveMode = getEffectiveDeliveryMode();
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validateField = (field, value) => {
    const v = value.trim();
    const limits = formFields[field];
    if (!v) return 'This field is required.';
    if (limits.min && v.length < limits.min) return `Must be at least ${limits.min} characters.`;
    if (limits.max && v.length > limits.max) return `Must be at most ${limits.max} characters.`;
    if (field === 'email' && !EMAIL_RE.test(v)) return 'Please enter a valid email address.';
    return '';
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(values).forEach((key) => {
      const err = validateField(key, values[key]);
      if (err) newErrors[key] = err;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (touched[field]) {
      const err = validateField(field, e.target.value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const resetForm = () => {
    setValues({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setTouched({});
  };

  /**
   * Send via Laravel API — POST to /api/contact.
   * Returns true on success, false on failure.
   * 422 responses are mapped to per-field errors.
   */
  const sendViaApi = async () => {
    const url = `${delivery.api.url}${delivery.api.endpoint}`;

    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
    } catch (networkError) {
      // Network failure — API is unreachable
      throw networkError;
    }

    // Try to parse JSON regardless of status
    let data = null;
    try {
      data = await res.json();
    } catch {
      // Non-JSON response — treat as generic failure
      throw new Error('Unexpected server response');
    }

    // 422 — validation errors from Laravel
    if (res.status === 422 && data?.errors) {
      const fieldErrors = {};
      Object.entries(data.errors).forEach(([field, msgs]) => {
        if (Array.isArray(msgs) && msgs.length > 0) {
          fieldErrors[field] = msgs[0];
        }
      });
      setErrors(fieldErrors);
      // Mark all errored fields as touched so messages display
      setTouched((prev) => {
        const next = { ...prev };
        Object.keys(fieldErrors).forEach((f) => {
          next[f] = true;
        });
        return next;
      });
      setStatus('error');
      setStatusMessage(data.message ?? 'Please fix the errors and try again.');
      return false;
    }

    // 201 — success
    if (res.ok) {
      setStatus('success');
      setStatusMessage(
        data?.message ?? 'Thank you — your message has been received.'
      );
      resetForm();
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 6000);
      return true;
    }

    // 429 — rate limit or duplicate
    if (res.status === 429) {
      setStatus('error');
      setStatusMessage(
        data?.message ??
          'You recently sent this message. Please wait a moment before trying again.'
      );
      return false;
    }

    // 500 — server error
    setStatus('error');
    setStatusMessage(
      data?.message ??
        'Something went wrong while sending. Please try again or use the email card on the left.'
    );
    return false;
  };

  /**
   * Fallback — mailto. Opens visitor's email client.
   */
  const sendViaMailto = () => {
    const body = `From: ${values.name} <${values.email}>\n\n${values.message}`;
    const href = `mailto:${delivery.mailto.to}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus('success');
    setStatusMessage(
      'Opening your email app… If nothing happens, use the email card on the left.'
    );
    setTimeout(() => {
      setStatus('idle');
      setStatusMessage('');
      resetForm();
    }, 4000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;
    if (effectiveMode === 'disabled') return;

    if (!validateAll()) {
      const firstError =
        Object.keys(errors)[0] ||
        Object.keys(formFields).find((f) => validateField(f, values[f]));
      if (firstError) {
        const el = document.getElementById(`contact-${firstError}`);
        el?.focus();
      }
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      if (effectiveMode === 'api') {
        const success = await sendViaApi();
        if (success) return;
        // If sendViaApi returned false (validation/rate limit/server error),
        // status is already set — don't fall through to mailto
        return;
      }

      // Fallback modes
      if (effectiveMode === 'mailto') {
        sendViaMailto();
        return;
      }

      // Unknown mode
      setStatus('error');
      setStatusMessage('Email delivery is not configured.');
    } catch {
      // Network error — try mailto fallback if available
      if (delivery.mailto?.to) {
        setStatus('error');
        setStatusMessage(
          'API is unreachable. Falling back to email client…'
        );
        // Give the user a moment to see the message
        setTimeout(() => {
          sendViaMailto();
        }, 500);
      } else {
        setStatus('error');
        setStatusMessage(
          'Something went wrong while sending. Please try again later.'
        );
      }
    }
  };

  const fieldClass = (field) =>
    cn(
      'mt-1.5 block w-full rounded-card border bg-bg-base/60 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50',
      'transition-all duration-200 outline-none',
      'focus:border-white/40 focus:ring-2 focus:ring-white/20',
      errors[field] && touched[field]
        ? 'border-red-500/60 focus:border-red-500/60 focus:ring-red-500/30'
        : 'border-border-subtle hover:border-white/25'
    );

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: durations.base, ease: easings.easeOut }}
      className="rounded-panel border border-border-subtle bg-bg-surface/55 p-6 backdrop-blur-xl sm:p-8"
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-text-primary">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={formFields.name.max}
            value={values.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            aria-invalid={Boolean(errors.name && touched.name)}
            aria-describedby={errors.name && touched.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className={fieldClass('name')}
          />
          {errors.name && touched.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-text-primary">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={formFields.email.max}
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            aria-invalid={Boolean(errors.email && touched.email)}
            aria-describedby={errors.email && touched.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className={fieldClass('email')}
          />
          {errors.email && touched.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-text-primary">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={formFields.subject.max}
            value={values.subject}
            onChange={handleChange('subject')}
            onBlur={handleBlur('subject')}
            aria-invalid={Boolean(errors.subject && touched.subject)}
            aria-describedby={errors.subject && touched.subject ? 'contact-subject-error' : undefined}
            placeholder="Internship opportunity, collaboration, etc."
            className={fieldClass('subject')}
          />
          {errors.subject && touched.subject && (
            <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="contact-message" className="block text-sm font-medium text-text-primary">
              Message
            </label>
            <span className="text-[11px] text-text-secondary/60">
              {values.message.length} / {formFields.message.max}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={formFields.message.max}
            value={values.message}
            onChange={handleChange('message')}
            onBlur={handleBlur('message')}
            aria-invalid={Boolean(errors.message && touched.message)}
            aria-describedby={errors.message && touched.message ? 'contact-message-error' : undefined}
            placeholder="Tell me a bit about the opportunity, project or question."
            className={cn(fieldClass('message'), 'resize-y min-h-[120px]')}
          />
          {errors.message && touched.message && (
            <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2 rounded-card border border-white/30 bg-white/5 p-3 text-sm text-text-primary"
        >
          <CheckCircle2 size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-white" />
          <span>{statusMessage}</span>
        </div>
      )}
      {status === 'error' && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-card border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200"
        >
          <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting' || effectiveMode === 'disabled'}
          className={cn(
            'inline-flex items-center justify-center gap-2 rounded-button bg-white px-5 py-3 text-sm font-semibold text-black',
            'shadow-[0_0_24px_rgba(255,255,255,0.15)] transition-all duration-200',
            'hover:bg-zinc-100 hover:shadow-[0_0_32px_rgba(255,255,255,0.3)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
            'disabled:cursor-not-allowed disabled:opacity-60'
          )}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 size={16} aria-hidden="true" className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send size={16} aria-hidden="true" />
              Send Message
            </>
          )}
        </button>

        {effectiveMode === 'disabled' && (
          <p className="text-xs text-text-secondary">
            Email delivery is currently disabled. Use the email card to reach out.
          </p>
        )}
        {effectiveMode === 'mailto' && (
          <p className="text-xs text-text-secondary">
            Submitting opens your email app with the message prefilled.
          </p>
        )}
        {effectiveMode === 'api' && (
          <p className="text-xs text-text-secondary">
            Your message will be delivered securely.
          </p>
        )}
      </div>
    </motion.form>
  );
}