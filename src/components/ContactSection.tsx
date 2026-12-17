import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Info, Mail, Send } from 'lucide-react';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(3, 'Please provide a brief subject.'),
  message: z.string().trim().min(10, 'Please enter a message of at least 10 characters.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactSection: React.FC = () => {
  const [demoNotice, setDemoNotice] = useState<{
    note: string;
    values: ContactFormValues;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setSubmitError(errData.error || 'Could not validate contact form.');
        return;
      }
      const data = await res.json();
      setDemoNotice({
        note:
          data.note ||
          'Demo Submission: No email delivery backend is configured. Use the button below to open a pre-filled draft in your email client.',
        values,
      });
    } catch {
      setDemoNotice({
        note: 'Demo Submission (Offline Preview): Your inquiry passed validation. Use the email draft option below to contact us directly.',
        values,
      });
    }
  };

  const mailtoHref = demoNotice
    ? `mailto:hello@resumespark.ai.example?subject=${encodeURIComponent(
        demoNotice.values.subject
      )}&body=${encodeURIComponent(
        `From: ${demoNotice.values.fullName} (${demoNotice.values.email})\n\n${demoNotice.values.message}`
      )}`
    : '#';

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white dark:bg-[#090B24]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5438E6] dark:text-[#A6F6DB]">
              Contact & Enquiries
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101440] dark:text-white tracking-tight">
              Questions or Campus Partnerships?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Reach out regarding university placement cell workshops, template feedback, or general
              product questions.
            </p>

            <div className="p-4 rounded-2xl bg-[#EDEBFF]/65 dark:bg-[#171B44] border border-[#5438E6]/20 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#101440] dark:text-white">
                <Info className="w-4 h-4 text-[#5438E6] dark:text-[#A6F6DB]" aria-hidden="true" />
                <span>Demo Form Notice</span>
              </div>
              <p className="leading-relaxed">
                This demonstration environment validates your inquiry locally and provides an email
                draft link instead of transmitting messages to a live mail server.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 dark:bg-[#111538] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    {...register('fullName')}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#090B24] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email')}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#090B24] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  {...register('subject')}
                  placeholder="How can we help?"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#090B24] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-600">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  {...register('message')}
                  placeholder="Tell us about your question or workshop request..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#090B24] border border-slate-200 dark:border-slate-700 text-[#101440] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5438E6]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>
                )}
              </div>

              {submitError && (
                <p className="text-xs text-rose-600 bg-rose-50 dark:bg-rose-950/40 p-3 rounded-xl">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#5438E6] hover:bg-[#4429D0] transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Validating...' : 'Submit Demo Inquiry'}</span>
              </button>
            </form>

            {demoNotice && (
              <div className="mt-5 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-3">
                <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                  Demo Mode Submission Recorded Locally (Not Sent via Email Server)
                </div>
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                  {demoNotice.note}
                </p>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#101440] text-white hover:opacity-90"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Email Draft in Mail App</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
