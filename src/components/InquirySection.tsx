import {useEffect, useState, type FormEvent} from 'react';
import {motion} from 'motion/react';
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  MessageCircle,
  ArrowDown,
} from 'lucide-react';
import {SERVICES_LIST} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../config/siteConfig';

export interface SelectedPlanPrefill {
  serviceLabel: string;
  packageName: string;
  pricePkr: string;
  delivery: string;
  maintenance: string;
  nonce: number;
}

interface InquirySectionProps {
  selectedService: string;
  selectedPlan?: SelectedPlanPrefill | null;
}

interface FormValues {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  service: string;
  description: string;
}

interface SubmittedResult {
  inquiryId: string;
  submittedAt: string;
  summaryText: string;
}

const SERVICE_OPTIONS = [
  'Basic Package (Rs. 12,000)',
  'Standard Package (Rs. 30,000)',
  'Premium Package (Rs. 55,000)',
  ...SERVICES_LIST.map((s) => s.title),
  'General Web Consultation',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,22}$/;

export function InquirySection({selectedService, selectedPlan}: InquirySectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessName: '',
    email: '',
    whatsapp: '',
    service: selectedService || SERVICE_OPTIONS[0],
    description: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null);
  const [activePlanBanner, setActivePlanBanner] = useState<SelectedPlanPrefill | null>(null);

  useEffect(() => {
    if (selectedService && SERVICE_OPTIONS.includes(selectedService)) {
      setValues((prev) => ({...prev, service: selectedService}));
      setSubmitted(null);
    }
  }, [selectedService]);

  useEffect(() => {
    if (!selectedPlan) return;
    const prefilledDescription = `Selected Plan: ${selectedPlan.packageName} Package (${selectedPlan.pricePkr} · Delivery: ${selectedPlan.delivery} · Maintenance: ${selectedPlan.maintenance}).\nI would like to proceed with this package for my business website.`;

    setValues((prev) => ({
      ...prev,
      service: SERVICE_OPTIONS.includes(selectedPlan.serviceLabel)
        ? selectedPlan.serviceLabel
        : prev.service,
      description: prefilledDescription,
    }));
    setActivePlanBanner(selectedPlan);
    setSubmitted(null);
    setFieldErrors((prev) => {
      const next = {...prev};
      delete next.service;
      delete next.description;
      return next;
    });
  }, [selectedPlan]);

  const validateClient = (data: FormValues): Partial<Record<keyof FormValues, string>> => {
    const errors: Partial<Record<keyof FormValues, string>> = {};
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!PHONE_PATTERN.test(data.whatsapp.trim())) {
      errors.whatsapp = 'Please enter a valid WhatsApp number (e.g., +92 300 1234567).';
    }
    if (!SERVICE_OPTIONS.includes(data.service)) {
      errors.service = 'Please select a service.';
    }
    if (data.description.trim().length < 10) {
      errors.description = 'Please describe your project goals (at least 10 characters).';
    }
    return errors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = {...prev};
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const errors = validateClient(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        inquiryId?: string;
        submittedAt?: string;
        error?: string;
        fieldErrors?: Partial<Record<keyof FormValues, string>>;
      };

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setSubmitError(result.error || 'Could not submit your inquiry. Please check your details.');
        return;
      }

      const businessLine = values.businessName.trim()
        ? `Business: ${values.businessName.trim()}\n`
        : '';
      const summaryText = `Hello WEBIFY Digital Solutions, I just submitted an inquiry (${result.inquiryId}).\nName: ${values.fullName.trim()}\n${businessLine}Service: ${values.service}\nDetails: ${values.description.trim()}`;

      setSubmitted({
        inquiryId: result.inquiryId || 'SUBMITTED',
        submittedAt: result.submittedAt || new Date().toISOString(),
        summaryText,
      });

      setValues({
        fullName: '',
        businessName: '',
        email: '',
        whatsapp: '',
        service: selectedService || SERVICE_OPTIONS[0],
        description: '',
      });
      setActivePlanBanner(null);
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Network error while sending your inquiry. Please try again or contact us directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const focusInquiryForm = () => {
    const input = document.getElementById('inquiry-full-name');
    if (input) {
      input.focus();
    }
  };

  return (
    <section id="inquiry" className="bg-[#EFF2F6] pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="relative rounded-3xl bg-[#008B7B] px-6 pt-14 pb-8 sm:px-10 sm:pt-16 sm:pb-12 lg:p-14 shadow-[0_24px_60px_-15px_rgba(0,139,123,0.38)]"
        >
          {/* Overlapping Circular Down Arrow Badge (Signature reference motif) */}
          <motion.button
            type="button"
            onClick={focusInquiryForm}
            animate={{y: [0, 4, 0]}}
            transition={{duration: 2.4, repeat: Infinity, ease: 'easeInOut'}}
            aria-label="Focus project inquiry form"
            className="neu-btn absolute -top-6 left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full text-[#101B2D] cursor-pointer"
          >
            <ArrowDown className="h-5 w-5" aria-hidden="true" />
          </motion.button>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Emerald-Teal Headline */}
            <div className="lg:col-span-5 text-white">
              <p className="text-sm font-semibold text-teal-100">Build With Zain</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Have an Idea? Let&apos;s Build It.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-teal-50/90">
                Tell us about your business and what you want to achieve online.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/20 pt-8 text-sm">
                <div>
                  <p className="font-display font-semibold text-white">What happens next</p>
                  <p className="mt-1 text-teal-50/85 leading-relaxed">
                    Your inquiry is saved securely on our server and reviewed directly so we can
                    respond with clear scope options and next steps.
                  </p>
                </div>
                <div>
                  <p className="font-display font-semibold text-white">Ideal for</p>
                  <p className="mt-1 text-teal-50/85 leading-relaxed">
                    Business websites, restaurant &amp; cafe menus, e-commerce stores, custom web
                    apps, admin dashboards, and redesigns.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Soft-Elevated Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#F4F6FA] p-6 sm:p-8 shadow-[0_20px_50px_rgba(16,27,45,0.22)]">
                {submitted ? (
                  <motion.div
                    initial={{opacity: 0, scale: 0.97}}
                    animate={{opacity: 1, scale: 1}}
                    className="py-6 text-center sm:text-left"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#008B7B] border border-emerald-200">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#101B2D]">
                      Inquiry Received Successfully
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Thank you for reaching out to WEBIFY Digital Solutions. Your project inquiry
                      has been saved with reference{' '}
                      <span className="font-semibold text-[#101B2D] tabular-nums">
                        {submitted.inquiryId}
                      </span>
                      .
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(submitted.summaryText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#008B7B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#007466]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Continue on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmitted(null)}
                        className="neu-btn inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-[#101B2D] cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {activePlanBanner && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#008B7B]/25 bg-[#008B7B]/10 px-4 py-3 text-xs sm:text-sm text-[#101B2D]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#008B7B]" aria-hidden="true" />
                          <span>
                            Selected Plan:{' '}
                            <strong className="font-semibold">{activePlanBanner.packageName}</strong>{' '}
                            <span className="text-slate-600 tabular-nums">
                              ({activePlanBanner.pricePkr})
                            </span>
                          </span>
                        </div>
                        <span className="text-xs text-[#008B7B] font-medium">
                          Fill your details below to submit
                        </span>
                      </div>
                    )}

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-full-name"
                          className="block text-sm font-semibold text-[#101B2D]"
                        >
                          Full Name <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="inquiry-full-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          placeholder="Your full name"
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          aria-describedby={fieldErrors.fullName ? 'err-full-name' : undefined}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                            fieldErrors.fullName
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-[#008B7B] focus:ring-[#008B7B]/20'
                          }`}
                        />
                        {fieldErrors.fullName && (
                          <p id="err-full-name" className="mt-1.5 text-xs font-medium text-red-600">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-business-name"
                          className="block text-sm font-semibold text-[#101B2D]"
                        >
                          Business Name{' '}
                          <span className="text-xs font-normal text-slate-500">(Optional)</span>
                        </label>
                        <input
                          id="inquiry-business-name"
                          name="businessName"
                          type="text"
                          autoComplete="organization"
                          value={values.businessName}
                          onChange={(e) => handleChange('businessName', e.target.value)}
                          placeholder="Cafe, store, or startup name"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#101B2D] placeholder:text-slate-400 focus:border-[#008B7B] focus:outline-none focus:ring-2 focus:ring-[#008B7B]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-semibold text-[#101B2D]"
                        >
                          Email Address <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                            fieldErrors.email
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-[#008B7B] focus:ring-[#008B7B]/20'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p id="err-email" className="mt-1.5 text-xs font-medium text-red-600">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-whatsapp"
                          className="block text-sm font-semibold text-[#101B2D]"
                        >
                          WhatsApp Number <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="inquiry-whatsapp"
                          name="whatsapp"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={values.whatsapp}
                          onChange={(e) => handleChange('whatsapp', e.target.value)}
                          placeholder="+92 300 1234567"
                          aria-invalid={Boolean(fieldErrors.whatsapp)}
                          aria-describedby={fieldErrors.whatsapp ? 'err-whatsapp' : undefined}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                            fieldErrors.whatsapp
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-[#008B7B] focus:ring-[#008B7B]/20'
                          }`}
                        />
                        {fieldErrors.whatsapp && (
                          <p id="err-whatsapp" className="mt-1.5 text-xs font-medium text-red-600">
                            {fieldErrors.whatsapp}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-sm font-semibold text-[#101B2D]"
                      >
                        Required Service <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="inquiry-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.service)}
                        aria-describedby={fieldErrors.service ? 'err-service' : undefined}
                        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#101B2D] focus:outline-none focus:ring-2 ${
                          fieldErrors.service
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#008B7B] focus:ring-[#008B7B]/20'
                        }`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.service && (
                        <p id="err-service" className="mt-1.5 text-xs font-medium text-red-600">
                          {fieldErrors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="inquiry-description"
                          className="block text-sm font-semibold text-[#101B2D]"
                        >
                          Project Description <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <span className="text-xs text-slate-400 tabular-nums">
                          {values.description.length}/2000
                        </span>
                      </div>
                      <textarea
                        id="inquiry-description"
                        name="description"
                        rows={4}
                        required
                        maxLength={2000}
                        value={values.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        placeholder="Share your business type, key pages or features needed, and your timeline goals..."
                        aria-invalid={Boolean(fieldErrors.description)}
                        aria-describedby={fieldErrors.description ? 'err-description' : undefined}
                        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#101B2D] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          fieldErrors.description
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#008B7B] focus:ring-[#008B7B]/20'
                        }`}
                      />
                      {fieldErrors.description && (
                        <p id="err-description" className="mt-1.5 text-xs font-medium text-red-600">
                          {fieldErrors.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{y: -1}}
                        whileTap={{scale: 0.98}}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#008B7B] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_22px_rgba(0,139,123,0.28)] transition-colors duration-200 hover:bg-[#007466] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008B7B] focus-visible:ring-offset-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Submitting Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Inquiry</span>
                            <Send className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
