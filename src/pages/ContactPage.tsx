import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Video,
} from 'lucide-react';
import { Button } from '../components/Button';
import { CalendlyEmbed } from '../components/CalendlyEmbed';
import { submitContactMessage } from '../lib/api';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'Full name is required.';
    } else if (formData.fullName.length < 3) {
      errs.fullName = 'Name must be at least 3 characters.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!/^\+?[\d\s-]{7,}$/.test(formData.phone)) {
      errs.phone = 'Please enter a valid phone number.';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      errs.message = 'Message is required.';
    } else if (formData.message.length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitContactMessage({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });
      setSubmitted(true);
      setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Failed to send message. Please check your connection.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#0F172A] font-sans overflow-x-hidden">
      {/* Section 1: Contact Hero & Inquiry Form */}
      <section className="pt-6 sm:pt-8 pb-6 sm:pb-8 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 text-center mb-6">
          <p className="text-[#086CE8] font-bold text-xs uppercase tracking-[0.2em] mb-2">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-[#0F172A] mb-3 leading-[1.03] tracking-tight text-balance">
            Contact Our <span className="text-[#086CE8] font-extrabold">E-commerce</span> Experts
          </h1>
          <p className="text-[#64748B] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Have a project in mind? Send us a message and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-[#F8FAFC]">
                <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#086CE8] shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-1">
                    Email Us
                  </h2>
                  <a
                    href="mailto:contact@intrexsolutions.com"
                    className="text-base sm:text-lg font-display font-bold text-[#0F172A] hover:text-[#086CE8] transition-colors break-all"
                  >
                    contact@intrexsolutions.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-[#F8FAFC]">
                <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#086CE8] shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-1">
                    Call Us
                  </h2>
                  <a
                    href="https://wa.me/923126109121"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-lg font-display font-bold text-[#0F172A] hover:text-[#086CE8] transition-colors tabular-nums"
                  >
                    +92312-6109121
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-[#F8FAFC]">
                <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#086CE8] shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h2 className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-1">
                    Visit Us
                  </h2>
                  <p className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
                    222 Broadway, New York, NY 10038
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <h3 className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-2.5">
                  Follow Our Journey
                </h3>
                <div className="flex space-x-3">
                  <a
                    href="https://www.instagram.com/faizanaliforex"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-xl bg-[#F8FAFC] flex items-center justify-center text-[#0F172A] hover:text-white hover:bg-[#086CE8] transition-colors shadow-xs"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/faizanalifx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-xl bg-[#F8FAFC] flex items-center justify-center text-[#0F172A] hover:text-white hover:bg-[#086CE8] transition-colors shadow-xs"
                  >
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F8FAFC] p-5 sm:p-7 rounded-3xl shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 bg-[#16A36A] rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-md">
                      <CheckCircle size={28} />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-2 text-[#0F172A]">
                      Message Sent Successfully
                    </h3>
                    <p className="text-[#64748B] font-medium max-w-md mx-auto">
                      Thank you for reaching out to Intrax Solutions. Our team will review your
                      project inquiry and reply within 24 hours.
                    </p>
                    <Button
                      variant="black"
                      className="mt-5"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          placeholder="John Doe"
                          value={formData.fullName}
                          onChange={handleChange}
                          className={`w-full bg-white rounded-xl px-4 py-3 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 ${
                            errors.fullName ? 'ring-2 ring-[#E5484D]' : 'focus:ring-[#086CE8]'
                          } transition-colors text-sm font-medium shadow-xs`}
                        />
                        {errors.fullName && (
                          <p className="text-[#E5484D] text-xs font-semibold">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full bg-white rounded-xl px-4 py-3 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 ${
                            errors.email ? 'ring-2 ring-[#E5484D]' : 'focus:ring-[#086CE8]'
                          } transition-colors text-sm font-medium shadow-xs`}
                        />
                        {errors.email && (
                          <p className="text-[#E5484D] text-xs font-semibold">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full bg-white rounded-xl px-4 py-3 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 ${
                            errors.phone ? 'ring-2 ring-[#E5484D]' : 'focus:ring-[#086CE8]'
                          } transition-colors text-sm font-medium shadow-xs`}
                        />
                        {errors.phone && (
                          <p className="text-[#E5484D] text-xs font-semibold">{errors.phone}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                          Subject
                        </label>
                        <input
                          type="text"
                          name="subject"
                          placeholder="Project Inquiry"
                          value={formData.subject}
                          onChange={handleChange}
                          className={`w-full bg-white rounded-xl px-4 py-3 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 ${
                            errors.subject ? 'ring-2 ring-[#E5484D]' : 'focus:ring-[#086CE8]'
                          } transition-colors text-sm font-medium shadow-xs`}
                        />
                        {errors.subject && (
                          <p className="text-[#E5484D] text-xs font-semibold">
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Tell us about your project..."
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full bg-white rounded-2xl px-4 py-3 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 ${
                          errors.message ? 'ring-2 ring-[#E5484D]' : 'focus:ring-[#086CE8]'
                        } transition-colors text-sm font-medium resize-none shadow-xs`}
                      />
                      {errors.message && (
                        <p className="text-[#E5484D] text-xs font-semibold">{errors.message}</p>
                      )}
                    </div>

                    {submitError && (
                      <div className="p-3.5 bg-red-50 rounded-xl flex items-center text-[#E5484D] text-sm font-semibold">
                        <AlertCircle size={16} className="mr-2 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="black"
                      fullWidth
                      size="lg"
                      className="rounded-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <div className="flex items-center justify-center">
                          <span>Send Message</span>
                          <Send size={16} className="ml-2" />
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Calendly Strategy Booking */}
      <section className="py-6 sm:py-8 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.08)] bg-white">
            <div className="p-6 sm:p-8 flex flex-col justify-center bg-white">
              <div className="w-10 h-0.5 bg-[#086CE8] mb-4" />
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold leading-tight text-[#0F172A] mb-3">
                Ready to <span className="text-[#086CE8]">Scale?</span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-5">
                Book a free strategy session with our{' '}
                <span className="text-[#086CE8] font-bold">Growth Specialists</span>. We&apos;ll
                audit your brand and show you exactly how to hit your targets.
              </p>
              <div className="space-y-3.5">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FF] flex items-center justify-center text-[#086CE8]">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <span className="block font-display font-bold text-sm sm:text-base text-[#0F172A]">
                      30 MINUTE SESSION
                    </span>
                    <span className="text-xs text-[#64748B] font-semibold uppercase tracking-wider">
                      Strategy Call
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FF] flex items-center justify-center text-[#086CE8]">
                    <Video size={18} />
                  </div>
                  <div>
                    <span className="block font-display font-bold text-sm sm:text-base text-[#0F172A]">
                      VIDEO CONFERENCE
                    </span>
                    <span className="text-xs text-[#64748B] font-semibold uppercase tracking-wider">
                      Google Meet / Zoom
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F0F6FF] p-4 sm:p-6 flex flex-col justify-center">
              <div className="text-center mb-3">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A]">SELECT A DATE</h3>
                <p className="text-xs text-[#086CE8] font-bold mt-1 uppercase tracking-widest">
                  Limited Slots Available
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <CalendlyEmbed url="https://calendly.com/intraxmedia/30min" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
