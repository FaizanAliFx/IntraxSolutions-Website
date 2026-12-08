import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AboutPage } from './pages/AboutPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { VisionaryPage } from './pages/VisionaryPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { CaseStudyManagerPage } from './pages/admin/CaseStudyManagerPage';
import { MessagesManagerPage } from './pages/admin/MessagesManagerPage';
import { PortfolioManagerPage } from './pages/admin/PortfolioManagerPage';
import { ReviewManagerPage } from './pages/admin/ReviewManagerPage';
import { VideoReviewManagerPage } from './pages/admin/VideoReviewManagerPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Intrax Solutions | E-Commerce Growth Partner & Performance Marketing Agency',
  '/services': 'Services & Growth Capabilities | Intrax Solutions',
  '/case-studies': 'Case Studies & Verified Metrics | Intrax Solutions',
  '/portfolio': 'Client Portfolio & Scaled Brands | Intrax Solutions',
  '/testimonials': 'Verified Client Testimonials | Intrax Solutions',
  '/visionary': 'Faizan Ali — Founder & CEO | Intrax Solutions',
  '/about': 'About Us & Methodology | Intrax Solutions',
  '/contact': 'Get In Touch & Strategy Call | Intrax Solutions',
  '/login': 'Admin Login | Intrax Solutions',
  '/privacy-policy': 'Privacy Policy | Intrax Solutions',
  '/terms-conditions': 'Terms & Conditions | Intrax Solutions',
  '/admin': 'Admin Console | Intrax Solutions',
};

const ScrollHandler: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const matchedTitle =
      ROUTE_TITLES[pathname] ||
      (pathname.startsWith('/portfolio/')
        ? 'Brand Portfolio Showcase | Intrax Solutions'
        : pathname.startsWith('/about/')
          ? 'About Us | Intrax Solutions'
          : pathname.startsWith('/admin')
            ? 'Admin Console | Intrax Solutions'
            : ROUTE_TITLES['/']);
    document.title = matchedTitle;
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (
      pathname.startsWith('/about/') ||
      pathname.startsWith('/portfolio/') ||
      pathname.startsWith('/services/')
    ) {
      const section = pathname.split('/').pop();
      if (section) {
        setTimeout(() => {
          const el = document.getElementById(section);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 180);
      }
    } else if (pathname === '/portfolio') {
      setTimeout(() => {
        const el = document.getElementById('portfolio');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 180);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
};

const PublicPage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Layout>{children}</Layout>
);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AdminAuthProvider>
          <BrowserRouter>
        <ScrollHandler />
        <Routes>
          <Route path="/login" element={<AdminLoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="case-studies" element={<CaseStudyManagerPage />} />
            <Route path="case-studies/new" element={<CaseStudyManagerPage />} />
            <Route path="portfolios" element={<PortfolioManagerPage />} />
            <Route path="portfolios/new" element={<PortfolioManagerPage />} />
            <Route path="reviews" element={<ReviewManagerPage />} />
            <Route path="reviews/new" element={<ReviewManagerPage />} />
            <Route path="video-reviews" element={<VideoReviewManagerPage />} />
            <Route path="video-reviews/new" element={<VideoReviewManagerPage />} />
            <Route path="messages" element={<MessagesManagerPage />} />
          </Route>

          <Route
            path="/"
            element={
              <PublicPage>
                <HomePage />
              </PublicPage>
            }
          />
          <Route
            path="/services"
            element={
              <PublicPage>
                <ServicesPage />
              </PublicPage>
            }
          />
          <Route
            path="/services/:section"
            element={
              <PublicPage>
                <ServicesPage />
              </PublicPage>
            }
          />
          <Route
            path="/case-studies"
            element={
              <PublicPage>
                <CaseStudiesPage />
              </PublicPage>
            }
          />
          <Route
            path="/portfolio"
            element={
              <PublicPage>
                <CaseStudiesPage scrollToSection="portfolio" />
              </PublicPage>
            }
          />
          <Route
            path="/portfolio/:section"
            element={
              <PublicPage>
                <CaseStudiesPage />
              </PublicPage>
            }
          />
          <Route
            path="/testimonials"
            element={
              <PublicPage>
                <TestimonialsPage />
              </PublicPage>
            }
          />
          <Route
            path="/visionary"
            element={
              <PublicPage>
                <VisionaryPage />
              </PublicPage>
            }
          />
          <Route
            path="/about"
            element={
              <PublicPage>
                <AboutPage />
              </PublicPage>
            }
          />
          <Route
            path="/about/:section"
            element={
              <PublicPage>
                <AboutPage />
              </PublicPage>
            }
          />
          <Route
            path="/contact"
            element={
              <PublicPage>
                <ContactPage />
              </PublicPage>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <PublicPage>
                <PrivacyPolicyPage />
              </PublicPage>
            }
          />
          <Route
            path="/terms-conditions"
            element={
              <PublicPage>
                <TermsConditionsPage />
              </PublicPage>
            }
          />
          <Route
            path="*"
            element={
              <PublicPage>
                <HomePage />
              </PublicPage>
            }
          />
          </Routes>
          </BrowserRouter>
        </AdminAuthProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
