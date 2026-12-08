import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Instagram, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../context/ThemeContext';
import { subscribeNewsletter } from '../lib/api';

export const Footer: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusError, setStatusError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/\S+@\S+\.\S+/.test(cleaned)) {
      setStatusError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setStatusError('');
    setStatusMessage('');
    try {
      const res = await subscribeNewsletter(cleaned);
      setStatusMessage(
        res.alreadySubscribed
          ? 'You are already subscribed to Intrax Solutions briefings.'
          : 'Subscribed to Intrax Solutions briefings.'
      );
      setEmail('');
      setTimeout(() => setStatusMessage(''), 5000);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Unable to subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#F8FAFC] text-[#0F172A] pt-8 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-7">
          <div className="space-y-4">
            <Link to="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8] rounded-lg">
              <Logo variant={resolvedTheme === 'dark' ? 'dark' : 'light'} size="lg" />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              We work with a passion of taking challenges and creating new horizons in digital engineering &amp; performance marketing.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.instagram.com/faizanaliforex"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 bg-white shadow-xs text-slate-700 hover:bg-[#086CE8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8]"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/faizanalifx/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 bg-white shadow-xs text-slate-700 hover:bg-[#086CE8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086CE8]"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-display font-extrabold mb-4 text-[#0F172A] uppercase tracking-widest">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700 font-medium">
              <li>
                <Link to="/services" className="hover:text-[#086CE8] transition-colors inline-flex items-center group">
                  <ArrowRight size={14} className="mr-2 text-[#086CE8] group-hover:translate-x-1 transition-transform" />
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#086CE8] transition-colors inline-flex items-center group">
                  <ArrowRight size={14} className="mr-2 text-[#086CE8] group-hover:translate-x-1 transition-transform" />
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-[#086CE8] transition-colors inline-flex items-center group">
                  <ArrowRight size={14} className="mr-2 text-[#086CE8] group-hover:translate-x-1 transition-transform" />
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#086CE8] transition-colors inline-flex items-center group">
                  <ArrowRight size={14} className="mr-2 text-[#086CE8] group-hover:translate-x-1 transition-transform" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#086CE8] transition-colors inline-flex items-center group">
                  <ArrowRight size={14} className="mr-2 text-[#086CE8] group-hover:translate-x-1 transition-transform" />
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#086CE8] transition-colors inline-flex items-center group">
                  <ArrowRight size={14} className="mr-2 text-[#086CE8] group-hover:translate-x-1 transition-transform" />
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-display font-extrabold mb-4 text-[#0F172A] uppercase tracking-widest">
              Newsletter
            </h3>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Sign up for our latest growth insights, conversion frameworks, and digital marketing briefings.
            </p>
            <form onSubmit={handleSubscribe} className="relative group">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (statusError) setStatusError('');
                }}
                placeholder="Email Address"
                aria-label="Email Address"
                required
                disabled={submitting}
                className="w-full bg-white text-[#0F172A] px-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#086CE8] text-sm transition-all pr-14 placeholder-slate-400 shadow-xs"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                disabled={submitting}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#086CE8] rounded-full flex items-center justify-center hover:bg-[#0B8FF3] text-white transition-colors shadow-md cursor-pointer disabled:opacity-60"
              >
                {statusMessage ? <Check size={16} /> : <Send size={15} />}
              </button>
            </form>
            {statusMessage && (
              <p className="text-xs font-semibold text-[#16A36A] mt-2">{statusMessage}</p>
            )}
            {statusError && (
              <p className="text-xs font-semibold text-[#E5484D] mt-2">{statusError}</p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-display font-extrabold mb-4 text-[#0F172A] uppercase tracking-widest">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start space-x-3 group">
                <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#086CE8] transition-colors">
                  <Phone size={15} className="text-[#086CE8] group-hover:text-white" />
                </div>
                <a
                  href="https://wa.me/923126109121"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 font-semibold text-[#0F172A] group-hover:text-[#086CE8] transition-colors"
                >
                  +92312-6109121
                </a>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#086CE8] transition-colors">
                  <Mail size={15} className="text-[#086CE8] group-hover:text-white" />
                </div>
                <a
                  href="mailto:contact@intrexsolutions.com"
                  className="mt-1.5 font-semibold text-[#0F172A] group-hover:text-[#086CE8] transition-colors break-all"
                >
                  contact@intrexsolutions.com
                </a>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#086CE8] transition-colors">
                  <MapPin size={15} className="text-[#086CE8] group-hover:text-white" />
                </div>
                <span className="mt-1 font-medium text-slate-600 leading-relaxed">
                  222 Broadway, New York, NY 10038, United States
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-slate-500">
          <div className="max-w-3xl text-left">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#086CE8] mb-1.5">
              Intrax Solutions · Top E-Commerce &amp; Performance Marketing Agency
            </h4>
            <p className="text-xs leading-relaxed text-slate-500">
              Intrax Solutions (intrexsolutions.com) is a technology-driven digital marketing, Shopify &amp; WordPress engineering, and paid media scaling agency dedicated to helping ambitious e-commerce and B2B brands achieve compounding growth globally.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end shrink-0">
            <p className="font-semibold text-slate-700">
              © {new Date().getFullYear()} Intrax Solutions. All Rights Reserved.
            </p>
            <div className="flex space-x-6 mt-2 font-semibold text-slate-600">
              <Link to="/privacy-policy" className="hover:text-[#086CE8] transition-colors">
                Privacy
              </Link>
              <Link to="/terms-conditions" className="hover:text-[#086CE8] transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
