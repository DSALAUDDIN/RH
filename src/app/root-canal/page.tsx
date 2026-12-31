'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, AnimatePresence, Variants } from 'framer-motion';
import {
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Award,
  CheckCircle2,
  Sparkles,
  Clock,
  Stethoscope,
  Zap,
  Heart,
  ScanLine,
  MessageCircle,
  ChevronRight,
  ChevronDown,
  Activity,
  Target,
  Globe,
  User,
  Microscope,
  Layers,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
} from 'lucide-react';
import '../implants/implants.css';
import './root-canal.css';
import BranchCTA from '@/components/branch/BranchCTA';

import heroImg from '@/assets/rootcanal/root-cover.jpeg';
import contentImg from '@/assets/rootcanal/microscope.png';
import otImg from '@/assets/clinic-operatory-real.jpg';
import newImg from '@/assets/rootcanal/img.png';
import endoFilesXrayImg from '@/assets/rootcanal/endodontic-files-xray.jpg';
import rubberDamImg from '@/assets/rootcanal/rubber-dam-isolation.jpg';
import JsonLd from '@/components/seo/JsonLd';
import { faqSchema, publishedFaq } from '@/lib/seo/schema';
import { rootCanalFaq } from '@/lib/treatment-faq';
import RelatedGuidesCluster from '@/components/seo/RelatedGuidesCluster';

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const heroStats = [
  { val: '1 Visit', label: 'Complete Treatment' },
  { val: '2', label: 'Branches' },
  { val: '6 Tech', label: 'Advanced Systems' },
];

/* Portrait Video Player — Autoplay */
function RCVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const inView = useInView(videoRef, { once: false, margin: '-100px' });

  useEffect(() => {
    if (!videoRef.current) return;
    if (inView && !paused) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [inView, paused]);

  return (
    <div className="rc-video-wrapper">
      <video
        ref={videoRef}
        className="rc-video"
        loop
        muted={muted}
        playsInline
        autoPlay
        preload="auto"
      >
        <source src="/assets/videos/root-canal-clinical.mp4" type="video/mp4" />
      </video>
      <div className="rc-video-controls">
        <button
          onClick={() => {
            setPaused(!paused);
            if (videoRef.current) {
              if (paused) void videoRef.current.play();
              else videoRef.current.pause();
            }
          }}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button onClick={() => setMuted(!muted)}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button onClick={() => videoRef.current?.requestFullscreen()}>
          <Maximize size={16} />
        </button>
      </div>
    </div>
  );
}

const pageFaqs = [
  {
    q: 'Is a root canal painful?',
    a: 'With modern local anaesthesia and microscope-guided techniques, root canal treatment is carried out with profound local anaesthesia for your comfort. Most patients report the procedure feels no different from a routine filling.',
  },
  {
    q: 'Can it really be done in one visit?',
    a: 'Yes — for most cases including vital teeth and early-stage infections, single-visit root canal is entirely safe and clinically superior. Only complex cases or active abscesses may require two visits.',
  },
  {
    q: 'How do I know if I need a root canal?',
    a: 'Common signs include severe toothache, prolonged sensitivity to hot/cold, darkening of the tooth, and swelling. However, some infected teeth cause no pain — regular check-ups matter.',
  },
  {
    q: 'Will I need a crown after treatment?',
    a: 'In most cases, yes. A root-canal-treated tooth becomes more brittle over time. A crown restores full strength, protects from fracture, and can provide long-lasting function with proper care.',
  },
  {
    q: 'How long does a treated tooth last?',
    a: 'With a well-placed crown and proper oral hygiene, a root-canal-treated tooth can function for many years. Regular check-ups help ensure continued health.',
  },

  {
    q: 'Is it suitable for international patients?',
    a: 'Absolutely. Our single-visit protocol is purpose-built for medical tourism. Complete treatment in one appointment with digital follow-up support.',
  },
];

/** Page questions plus the shared treatment FAQ, rendered once. */
const faqs = [...pageFaqs, ...publishedFaq(rootCanalFaq).map(({ q, a }) => ({ q, a }))];

export default function RootCanalPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="imp-hero rc-hero">
        <div className="imp-hero-bg">
          <Image
            src={heroImg}
            alt="Root Canal Treatment at RH Dental Care"
            fill
            priority
            quality={90}
          />
        </div>
        <div className="imp-hero-overlay rc-overlay" />
        <div className="imp-hero-content">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="rc-breadcrumb">
              Home <ChevronRight size={12} /> <span>Specialties</span> <ChevronRight size={12} />{' '}
              <span className="rc-breadcrumb-active">Root Canal</span>
            </Link>
          </motion.div>
          <motion.div
            className="imp-badge rc-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Sparkles size={14} /> Precision Endodontics
          </motion.div>
          <motion.h1
            className="imp-hero-title"
            initial={{ opacity: 0.001, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Microscopic Root Canal <span>Treatment in Dhaka</span>
          </motion.h1>
          <motion.p
            className="imp-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Microscope-guided, comfort-focused endodontics. Single-visit root canal treatment is
            available for suitable cases following clinical assessment; complex infections may
            require additional appointments.
          </motion.p>
          <motion.div
            className="rc-hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            {heroStats.map((s, i) => (
              <div key={i} className="rc-stat-pill">
                <span className="rc-stat-val">{s.val}</span>
                <span className="rc-stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
          <motion.div
            className="imp-hero-cta-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <BranchCTA action="book" service="Root Canal Treatment" className="imp-btn-primary">
              Book Consultation <ArrowUpRight size={18} />
            </BranchCTA>
            <BranchCTA action="call" service="Root Canal Treatment" className="imp-btn-glass">
              <Phone size={16} /> Call Now
            </BranchCTA>
            <BranchCTA
              action="whatsapp"
              service="Root Canal Treatment"
              className="imp-btn-glass"
              style={{ color: '#25D366' }}
            >
              <MessageCircle size={16} /> WhatsApp
            </BranchCTA>
          </motion.div>
        </div>
        <div className="imp-scroll-indicator">
          <span>Scroll</span>
          <div className="imp-scroll-line" />
        </div>
      </section>

      {/* Trust strip */}
      <section className="rc-trust-strip">
        <div className="container">
          <div className="rc-trust-inner">
            {[
              { icon: <ShieldCheck size={20} />, text: 'Comfort Under Local Anaesthesia' },
              { icon: <Clock size={20} />, text: 'Single Visit for Suitable Cases' },
              { icon: <Microscope size={20} />, text: 'Microscope-Guided Precision' },
              { icon: <Globe size={20} />, text: 'Optimised for International Patients' },
            ].map((t, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div className="rc-trust-item">
                  <div className="rc-trust-icon">{t.icon}</div>
                  <span>{t.text}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Local vs international */}
      <section className="imp-section imp-section-white">
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span className="imp-label">
                <Heart size={14} /> Tailored for Everyone
              </span>
              <h2 className="imp-title">
                Care Designed <span className="imp-accent">for You</span>
              </h2>
              <p className="imp-subtitle">
                Whether you are a local patient or traveling from abroad — our single-visit protocol
                is built around your timeline.
              </p>
            </div>
          </FadeIn>
          <div className="rc-patient-grid">
            <FadeIn delay={0.1}>
              <div className="rc-patient-card rc-local-card">
                <div className="rc-patient-header">
                  <div className="rc-patient-icon rc-local-icon">
                    <User size={28} />
                  </div>
                  <div>
                    <div className="rc-patient-tag rc-local-tag">Local Patients</div>
                    <h3 className="rc-patient-title">Fast, Comfortable &amp; Reliable Care</h3>
                  </div>
                </div>
                <p className="rc-patient-desc">
                  We understand the demands of a busy lifestyle. Our single visit root canal ensures
                  you receive efficient, pain-relieving treatment in a single sitting—so you can
                  return to your routine without delay.
                </p>
                <div className="rc-patient-benefits">
                  {[
                    'One visit solution',
                    'Immediate relief from pain and infection',
                    'Fewer injections and reduced chair time',
                    'Safe, predictable, and modern technique',
                  ].map((b, i) => (
                    <div key={i} className="rc-patient-benefit">
                      <CheckCircle2 size={15} /> <span>{b}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="rc-patient-cta rc-local-cta">
                  Book Appointment <ArrowUpRight size={16} />
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="rc-patient-card rc-intl-card">
                <div className="rc-patient-header">
                  <div className="rc-patient-icon rc-intl-icon">
                    <Globe size={28} />
                  </div>
                  <div>
                    <div className="rc-patient-tag rc-intl-tag">International Patients</div>
                    <h3 className="rc-patient-title">Endodontics, Optimized for Your Time</h3>
                  </div>
                </div>
                <p className="rc-patient-desc">
                  For patients traveling abroad, every day matters. Our single visit protocol is
                  designed to deliver premium-quality treatment within a limited stay, without
                  compromising clinical excellence.
                </p>
                <div className="rc-patient-benefits">
                  {[
                    'Complete treatment in one appointment',
                    'International standard sterilization and protocols',
                    'Advanced digital and minimally invasive techniques',
                    'Coordinated treatment for visiting patients',
                  ].map((b, i) => (
                    <div key={i} className="rc-patient-benefit rc-intl-benefit">
                      <CheckCircle2 size={15} /> <span>{b}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="rc-patient-cta rc-intl-cta">
                  Plan Your Visit <ArrowUpRight size={16} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Excellence in endodontics */}
      <section className="imp-section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="imp-what-grid">
            <FadeIn>
              <div className="imp-what-content">
                <span className="imp-label">
                  <Award size={14} /> Uncompromised Quality
                </span>
                <h2>
                  Excellence in <span style={{ color: '#0ea5e9' }}>Endodontics</span>
                </h2>
                <p>
                  Microscopic endodontic therapies are overseen by Senior Dental Surgeon{' '}
                  <Link
                    href="/dr-shimia"
                    style={{ color: '#0ea5e9', textDecoration: 'underline', fontWeight: 700 }}
                  >
                    Dr. Shimia Binte Taher
                  </Link>{' '}
                  (BMDC 8496) and our specialist endodontic team. Treatment is available at both our{' '}
                  <Link href="/banani" style={{ color: '#0ea5e9', textDecoration: 'underline' }}>
                    Banani Private Suite
                  </Link>{' '}
                  and{' '}
                  <Link href="/banasree" style={{ color: '#0ea5e9', textDecoration: 'underline' }}>
                    Banasree Flagship Hospital
                  </Link>
                  .
                </p>
                <p>
                  We are committed to providing root canal therapies that are gentle,
                  comfort-focused, and meticulously precise. By leveraging operating microscopes and
                  rotary endodontic systems, every canal is thoroughly cleaned, disinfected, and
                  sealed.
                </p>
                <div className="imp-gallery-checks">
                  {[
                    'Biocompatible Materials',
                    'Minimally Invasive Techniques',
                    'Focus on Tooth Preservation',
                  ].map((t, i) => (
                    <div key={i} className="imp-gallery-check">
                      <CheckCircle2 size={16} />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="imp-what-img">
                <Image
                  src={newImg}
                  alt="Endodontic Excellence"
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Technology — 3 categories */}
      <section className="imp-section rc-tech-section">
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span className="imp-label">
                <Zap size={14} /> Technology-Driven Endodontics
              </span>
              <h2 className="imp-title">
                Precision at <span className="imp-accent">Every Level</span>
              </h2>
              <p className="imp-subtitle">
                Technology is not an addition — it is the foundation. Every root canal is performed
                using a comprehensive digital and microscopic workflow.
              </p>
            </div>
          </FadeIn>

          {/* Diagnostics */}
          <FadeIn>
            <div className="rc-tech-category">
              <div className="rc-tech-cat-label">
                <ScanLine size={16} /> Advanced Diagnostic &amp; Imaging
              </div>
            </div>
          </FadeIn>
          <motion.div
            className="rc-tech-grid rc-tech-grid-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div
              className="rc-tech-card"
              variants={fadeUp}
              style={{ '--card-color': '#0ea5e9', '--card-bg': '#e0f2fe' } as React.CSSProperties}
            >
              <div className="rc-tech-icon" style={{ background: '#e0f2fe', color: '#0ea5e9' }}>
                <ScanLine size={26} />
              </div>
              <div className="rc-tech-title">CBCT (3D Imaging · Diagnostic Partner)</div>
              <p className="rc-tech-desc">
                When clinically required, 3D CBCT imaging is arranged through a nearby diagnostic
                partner for detailed anatomical evaluation (in-house CBCT is not currently available).
              </p>
              <div className="rc-tech-line" style={{ background: '#0ea5e9' }} />
            </motion.div>
            <motion.div
              className="rc-tech-card"
              variants={fadeUp}
              style={{ '--card-color': '#6366f1', '--card-bg': '#ede9fe' } as React.CSSProperties}
            >
              <div className="rc-tech-icon" style={{ background: '#ede9fe', color: '#6366f1' }}>
                <Activity size={26} />
              </div>
              <div className="rc-tech-title">RVG (Digital X-Ray)</div>
              <p className="rc-tech-desc">
                Instant, high-resolution imaging with minimal radiation exposure, allowing real-time
                evaluation and monitoring throughout the procedure.
              </p>
              <div className="rc-tech-line" style={{ background: '#6366f1' }} />
            </motion.div>
          </motion.div>

          {/* Clinical Precision */}
          <FadeIn>
            <div className="rc-tech-category" style={{ marginTop: '3rem' }}>
              <div className="rc-tech-cat-label">
                <Target size={16} /> Enhanced Clinical Precision
              </div>
            </div>
          </FadeIn>
          <motion.div
            className="rc-tech-grid rc-tech-grid-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div
              className="rc-tech-card"
              variants={fadeUp}
              style={{ '--card-color': '#f59e0b', '--card-bg': '#fef3c7' } as React.CSSProperties}
            >
              <div className="rc-tech-icon" style={{ background: '#fef3c7', color: '#f59e0b' }}>
                <Microscope size={26} />
              </div>
              <div className="rc-tech-title">Dental Operating Microscope</div>
              <p className="rc-tech-desc">
                High magnification and illumination enable detection of complex or hidden canals,
                cracks, and anatomical variations — significantly improving treatment accuracy.
              </p>
              <div className="rc-tech-line" style={{ background: '#f59e0b' }} />
            </motion.div>
            <motion.div
              className="rc-tech-card"
              variants={fadeUp}
              style={{ '--card-color': '#0073e6', '--card-bg': '#e0f2fe' } as React.CSSProperties}
            >
              <div className="rc-tech-icon" style={{ background: '#e0f2fe', color: '#0073e6' }}>
                <Target size={26} />
              </div>
              <div className="rc-tech-title">Apex Locator</div>
              <p className="rc-tech-desc">
                Electronic working length measurement ensures precise canal preparation and reduces
                the risk of procedural errors.
              </p>
              <div className="rc-tech-line" style={{ background: '#0073e6' }} />
            </motion.div>
          </motion.div>

          {/* Modern Systems */}
          <FadeIn>
            <div className="rc-tech-category" style={{ marginTop: '3rem' }}>
              <div className="rc-tech-cat-label">
                <Zap size={16} /> Modern Endodontic Systems
              </div>
            </div>
          </FadeIn>
          <motion.div
            className="rc-tech-grid rc-tech-grid-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div
              className="rc-tech-card"
              variants={fadeUp}
              style={{ '--card-color': '#ef4444', '--card-bg': '#fee2e2' } as React.CSSProperties}
            >
              <div className="rc-tech-icon" style={{ background: '#fee2e2', color: '#ef4444' }}>
                <Zap size={26} />
              </div>
              <div className="rc-tech-title">Rotary Endodontics</div>
              <p className="rc-tech-desc">
                Advanced flexible instruments allow efficient, smooth, and minimally invasive canal
                shaping.
              </p>
              <div className="rc-tech-line" style={{ background: '#ef4444' }} />
            </motion.div>
            <motion.div
              className="rc-tech-card"
              variants={fadeUp}
              style={{ '--card-color': '#8b5cf6', '--card-bg': '#ede9fe' } as React.CSSProperties}
            >
              <div className="rc-tech-icon" style={{ background: '#ede9fe', color: '#8b5cf6' }}>
                <Layers size={26} />
              </div>
              <div className="rc-tech-title">Advanced Irrigation &amp; Disinfection</div>
              <p className="rc-tech-desc">
                Enhanced protocols ensure deep cleaning of even the most complex canal systems,
                eliminating bacteria effectively.
              </p>
              <div className="rc-tech-line" style={{ background: '#8b5cf6' }} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Clinical environment (OT image) */}
      <section className="imp-section imp-section-alt">
        <div className="container">
          <div className="imp-what-grid">
            <FadeIn>
              <div className="imp-what-content">
                <span className="imp-label">
                  <ShieldCheck size={14} /> State-of-the-Art Care
                </span>
                <h2>
                  Premium Clinical <span style={{ color: '#059669' }}>Environment</span>
                </h2>
                <p>
                  Experience root canal treatment in a modern, fully-equipped clinical setting
                  designed for maximum precision, sterility, and patient comfort.
                </p>
                <div className="imp-gallery-checks">
                  {[
                    'Advanced Sterilization Protocols',
                    'Ergonomic Patient Seating',
                    'Integrated Digital Workflow',
                    'Calm & Relaxing Atmosphere',
                    'Dedicated Micro-Endodontics Setup',
                  ].map((t, i) => (
                    <div key={i} className="imp-gallery-check">
                      <CheckCircle2 size={16} />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="imp-what-img">
                <Image
                  src={otImg}
                  alt="Root Canal Clinical Facility"
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Clinical Precision & Isolation Showcase */}
      <section className="imp-section imp-section-white">
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span className="imp-label">
                <Microscope size={14} /> Real Clinical Standards
              </span>
              <h2 className="imp-title">
                Endodontic Isolation &amp; <span className="imp-accent">Instrumentation</span>
              </h2>
              <p className="imp-subtitle">
                Every root canal at RH Dental Care follows strict aseptic isolation and
                radiograph-guided canal shaping for predictable long-term healing.
              </p>
            </div>
          </FadeIn>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
            }}
          >
            <FadeIn delay={0.1}>
              <div
                style={{
                  background: '#f8fafc',
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.06)',
                }}
              >
                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
                  <Image
                    src={endoFilesXrayImg}
                    alt="Endodontic K-files and canal instruments verified against digital dental radiograph at RH Dental Care"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
                    Radiograph-Guided Canal Shaping
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                    Color-coded ISO endodontic files matched to digital X-ray measurements ensure
                    complete cleaning to the exact root apex.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div
                style={{
                  background: '#f8fafc',
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.06)',
                }}
              >
                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
                  <Image
                    src={rubberDamImg}
                    alt="Rubber dam isolation clamp kit and single-tooth isolation during root canal treatment at RH Dental Care"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
                    100% Rubber Dam Isolation
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                    Strict rubber dam isolation protects the airway and keeps the root canal system
                    completely free of saliva and bacterial contamination.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Video — portrait */}
      <section className="rc-video-section">
        <div className="rc-vid-orb rc-vid-orb-1" />
        <div className="rc-vid-orb rc-vid-orb-2" />
        <div className="container">
          <FadeIn>
            <div className="imp-section-header" style={{ color: '#fff' }}>
              <span
                className="imp-label"
                style={{
                  background: 'rgba(16,185,129,0.15)',
                  borderColor: 'rgba(16,185,129,0.3)',
                  color: '#6ee7b7',
                }}
              >
                <Play size={14} /> Watch the Procedure
              </span>
              <h2 className="imp-title" style={{ color: '#f1f5f9' }}>
                See Precision{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #38bdf8, #60a5fa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  in Action
                </span>
              </h2>
              <p className="imp-subtitle" style={{ color: 'rgba(203,213,225,0.8)' }}>
                Watch a real single-visit root canal treatment performed at RH Dental Care with
                microscope guidance and digital workflow.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <RCVideo />
          </FadeIn>
          <FadeIn delay={0.25}>
            <div className="imp-video-badges">
              {[
                { icon: <Microscope size={16} />, text: 'Microscope-Guided' },
                { icon: <ShieldCheck size={16} />, text: 'Single Visit Protocol' },
                { icon: <Zap size={16} />, text: 'Rotary Endodontics' },
              ].map((b, i) => (
                <div
                  key={i}
                  className="imp-video-badge-item"
                  style={{ borderColor: 'rgba(16,185,129,0.15)' }}
                >
                  <span style={{ color: '#6ee7b7' }}>{b.icon}</span> <span>{b.text}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Restoration + candidate */}
      <section className="imp-section imp-section-white">
        <div className="container">
          <div className="imp-what-grid">
            <FadeIn>
              <div className="imp-what-img">
                <Image
                  src={contentImg}
                  alt="Dental operating microscope at RH Dental Care for precision root canal treatment"
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
                <div className="rc-img-badge">
                  <Microscope size={14} /> Microscope-Guided
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="imp-what-content">
                <span className="imp-label">
                  <ShieldCheck size={14} /> Long-Term Success
                </span>
                <h2>
                  Save Your Natural <span style={{ color: '#059669' }}>Tooth for Life</span>
                </h2>
                <p>
                  Following root canal treatment, a dental crown is strongly recommended to restore
                  structural integrity and function. With proper care, a treated tooth can last many
                  years — even a lifetime.
                </p>
                <div className="imp-anatomy-list">
                  {[
                    {
                      icon: <Layers size={18} />,
                      title: 'Biocompatible Filling',
                      desc: 'Aims to eliminate infection, seal the root canal system and reduce the risk of reinfection; long-term success depends on clinical condition, restoration quality and ongoing oral care.',
                      bg: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                    },
                    {
                      icon: <Award size={18} />,
                      title: 'Post-Endodontic Crown',
                      desc: 'Restores strength, function, and long-term durability of the treated tooth.',
                      bg: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                    },
                    {
                      icon: <Activity size={18} />,
                      title: 'Digital Follow-Up',
                      desc: 'Remote monitoring ensures smooth healing — especially for international patients.',
                      bg: 'linear-gradient(135deg, #0073e6, #0284c7)',
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="imp-anatomy-item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="imp-anatomy-icon" style={{ background: item.bg }}>
                        {item.icon}
                      </div>
                      <div>
                        <div className="imp-anatomy-title">{item.title}</div>
                        <p className="imp-anatomy-desc">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="rc-candidate-box">
                  <div className="rc-candidate-title">
                    <Target size={16} /> Is Single Visit Right for You?
                  </div>
                  <p className="rc-candidate-desc">
                    Ideal for vital teeth, early-stage infections, and patients without severe
                    swelling or active abscess. For more complex conditions, a multi-visit approach
                    may be recommended for optimal healing.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Treatment packages */}

      <JsonLd nodes={[faqSchema(faqs)]} />
      {/* FAQ */}
      <section className="imp-section imp-section-light">
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span className="imp-label">
                <Stethoscope size={14} /> Common Questions
              </span>
              <h2 className="imp-title">
                Root Canal <span className="imp-accent">FAQs</span>
              </h2>
            </div>
          </FadeIn>
          <div className="ortho-faq-list" style={{ maxWidth: 800, margin: '0 auto' }}>
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.04}>
                <div className={`ortho-faq-item rc-faq-item ${openFaq === i ? 'open' : ''}`}>
                  <button
                    className="ortho-faq-q"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} className="ortho-faq-icon" />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        className="ortho-faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Topic Cluster: Clinical Guides */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <RelatedGuidesCluster
          category="endodontics"
          title="Microscopic Root Canal Guides & Aftercare Protocols"
          subtitle="Learn why surgical operating microscopes, 3D imaging, and rotary files preserve natural teeth and prevent extractions."
        />
      </div>

      {/* CTA */}
      <section className="imp-cta">
        <div className="imp-cta-orb" />
        <div
          className="imp-cta-orb"
          style={{
            top: 'auto',
            bottom: -120,
            left: -80,
            right: 'auto',
            background: 'radial-gradient(circle, rgba(16,185,129,0.1), transparent 70%)',
          }}
        />
        <div className="container">
          <FadeIn>
            <div className="imp-cta-inner">
              <div
                className="imp-badge"
                style={{
                  margin: '0 auto 1.5rem',
                  background: 'rgba(16,185,129,0.15)',
                  borderColor: 'rgba(16,185,129,0.3)',
                  color: '#6ee7b7',
                }}
              >
                <Sparkles size={14} /> Experience the Future of Dentistry
              </div>
              <h2 className="imp-cta-title">
                Faster Treatment. Greater Precision.{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #38bdf8, #60a5fa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Exceptional Results.
                </span>
              </h2>
              <p className="imp-cta-sub">
                At RH Dental Care, we combine advanced technology, clinical precision, and
                patient-focused care to deliver dentistry that meets international standards.
              </p>
              <div className="imp-cta-btns">
                <BranchCTA
                  action="book"
                  service="Root Canal Treatment"
                  className="imp-btn-primary"
                  style={{ background: 'linear-gradient(135deg, #0073e6, #0284c7)' }}
                >
                  Book Your Appointment <ArrowUpRight size={18} />
                </BranchCTA>
                <BranchCTA action="call" service="Root Canal Treatment" className="imp-btn-glass">
                  <Phone size={16} /> Call Now
                </BranchCTA>
                <BranchCTA
                  action="whatsapp"
                  service="Root Canal Treatment"
                  className="imp-btn-glass"
                  style={{ color: '#25D366' }}
                >
                  <MessageCircle size={16} /> WhatsApp
                </BranchCTA>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
