import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

type FormState = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  timeline: string;
  budget: string;
  details: string;
};

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

const initialFormState: FormState = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  location: '',
  timeline: '',
  budget: '',
  details: '',
};

const contactFormName = 'project-enquiry';

export function openContactDrawer() {
  window.dispatchEvent(new Event('open-contact-drawer'));
}

export function ContactDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initialFormState);
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleContactClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest('a[href="#contact"], a[href="/#contact"]');

      if (!link) return;

      event.preventDefault();
      setIsOpen(true);
    };

    window.addEventListener('open-contact-drawer', handleOpen);
    document.addEventListener('click', handleContactClick, true);

    return () => {
      window.removeEventListener('open-contact-drawer', handleOpen);
      document.removeEventListener('click', handleContactClick, true);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const updateField = (field: keyof FormState, value: string) => {
    if (submissionState !== 'idle') setSubmissionState('idle');
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmissionState('submitting');

    const payload = new URLSearchParams({
      'form-name': contactFormName,
      'bot-field': '',
      ...form,
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) throw new Error('Contact form submission failed');

      setForm(initialFormState);
      setSubmissionState('success');
    } catch {
      setSubmissionState('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EXPO_OUT }}
          className="fixed inset-0 z-[9999]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-enquiry-title"
        >
          <button
            type="button"
            aria-label="Close project enquiry"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 h-full w-full cursor-pointer bg-neutral-950/65 backdrop-blur-[5px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.62, ease: EXPO_OUT }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[50rem] flex-col overflow-y-auto bg-neutral-950 p-5 text-zinc-50 sm:p-6 md:p-10"
          >
            <div className="mb-10 flex flex-col gap-8 sm:mb-14 sm:flex-row sm:justify-between">
              <div className="max-w-[30rem] sm:max-w-[24rem]">
                <div className="mb-4 text-sm uppercase">(Project Enquiry)</div>
                <h2 id="project-enquiry-title" className="sr-only">
                  Project enquiry
                </h2>
                <p className="text-lg leading-[1.28] text-zinc-200 sm:text-xl sm:leading-[1.25]">
                  To get started, share a few details about your residential drafting
                  or rendering project. We will review the information and be in touch
                  to discuss next steps within 5 business days.
                </p>
              </div>

              <div className="flex shrink-0 items-start justify-between gap-5 sm:flex-col sm:items-end sm:justify-start sm:gap-6">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-2 text-sm uppercase transition-opacity hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-50/50"
                >
                  <X className="h-4 w-4" />
                  Close
                </button>
                <div className="image-frame aspect-[0.736/1] w-24 sm:w-32 md:w-40">
                  <img src="/img/HERO/hero-custom-front.jpeg" alt="JG Designs residential rendering" />
                </div>
              </div>
            </div>

            <form
              name={contactFormName}
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="mt-auto"
            >
              <input type="hidden" name="form-name" value={contactFormName} />
              <input type="hidden" name="bot-field" />
              <div className="mb-5 flex items-center justify-between border-b-2 border-neutral-700 pb-3 text-sm uppercase">
                <span>Your personal details</span>
                <span>(01/02)</span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Name" required>
                  <input
                    name="name"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className="contact-input"
                    placeholder="Your Name"
                    required
                    type="text"
                  />
                </Field>

                <Field label="Email Address" required>
                  <input
                    name="email"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className="contact-input"
                    placeholder="Your Email Address"
                    required
                    type="email"
                  />
                </Field>

                <Field label="Phone Number">
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    className="contact-input"
                    placeholder="(956) 123-4567"
                    type="tel"
                  />
                </Field>

                <Field label="Project Type">
                  <input
                    name="projectType"
                    value={form.projectType}
                    onChange={(event) => updateField('projectType', event.target.value)}
                    className="contact-input"
                    placeholder="New home, remodel, rendering..."
                    type="text"
                  />
                </Field>
              </div>

              <div className="mb-5 mt-10 flex items-center justify-between border-b-2 border-neutral-700 pb-3 text-sm uppercase">
                <span>Project details</span>
                <span>(02/02)</span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Project Location">
                  <input
                    name="location"
                    value={form.location}
                    onChange={(event) => updateField('location', event.target.value)}
                    className="contact-input"
                    placeholder="Brownsville, Harlingen, RGV..."
                    type="text"
                  />
                </Field>

                <Field label="Timeline">
                  <input
                    name="timeline"
                    value={form.timeline}
                    onChange={(event) => updateField('timeline', event.target.value)}
                    className="contact-input"
                    placeholder="When would you like to start?"
                    type="text"
                  />
                </Field>

                <Field label="Budget">
                  <input
                    name="budget"
                    value={form.budget}
                    onChange={(event) => updateField('budget', event.target.value)}
                    className="contact-input"
                    placeholder="Optional"
                    type="text"
                  />
                </Field>

                <Field label="Project Notes">
                  <textarea
                    name="details"
                    value={form.details}
                    onChange={(event) => updateField('details', event.target.value)}
                    className="contact-input min-h-32 resize-none py-4"
                    placeholder="Tell us what you are hoping to draft, render, or build."
                  />
                </Field>
              </div>

              <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-end">
                <p
                  className="min-h-5 text-sm text-zinc-300 sm:mr-auto"
                  role={submissionState === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {submissionState === 'success' && 'Thanks. Your enquiry has been sent.'}
                  {submissionState === 'error' && 'Something went wrong. Please try again.'}
                </p>
                <button
                  type="submit"
                  disabled={submissionState === 'submitting'}
                  className="template-button template-button-light group w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-36"
                >
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
                    {submissionState === 'submitting' ? 'Sending' : 'Send'}
                  </span>
                  <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                    {submissionState === 'submitting' ? 'Sending' : 'Send'}
                  </span>
                </button>
              </div>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ children, label, required = false }: { children: ReactNode; label: string; required?: boolean }) {
  return (
    <label className="block text-sm text-zinc-50">
      <span className="mb-3 block">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}
