'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Phone,
  CheckCircle2,
  Sparkles,
  Award,
  Shield,
  Zap,
  Target,
  Monitor,
  ChevronRight,
  ShieldCheck,
  MessageCircle,
  Star,
  Info,
} from 'lucide-react';
import '../implants/implants.css';
import '../zirconia-crown/zirconia.css';
import BranchCTA from '@/components/branch/BranchCTA';
import RelatedGuidesCluster from '@/components/seo/RelatedGuidesCluster';

import heroImg from '@/assets/specialties/aesthetic_new.png';
import veneersBeforeAfterReal from '@/assets/specialties/veneers-before-after-real.jpg';
import veneers3dBefore from '@/assets/specialties/veneers-3d-before.jpg';
import veneers3dAfter from '@/assets/specialties/veneers-3d-after.jpg';
import typesOfCrownsImg from '@/assets/specialties/types-of-dental-crowns.jpg';
import compositeSyringesImg from '@/assets/specialties/composite-veneers-syringes.jpg';
import brilliantEverglowImg from '@/assets/specialties/brilliant-everglow-composite.jpg';

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Page metadata */
const advantages = [
  {
    icon: <Sparkles size={22} />,
    title: 'Exceptional Natural Appearance',
    desc: 'Modern zirconia veneers mimic the translucency and shine of natural teeth, creating a highly aesthetic and realistic smile.',
    color: '#10b981',
    bg: '#d1fae5',
  },
  {
    icon: <Shield size={22} />,
    title: 'Strong & Durable',
    desc: 'Zirconia is one of the strongest dental ceramics, highly resistant to fracture, wear, and discoloration for long-term smile rehabilitation.',
    color: '#0ea5e9',
    bg: '#e0f2fe',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Stain Resistant',
    desc: 'Resists staining from tea, coffee, smoking, and colored foods, helping maintain a bright smile for years.',
    color: '#ec4899',
    bg: '#fce7f3',
  },
  {
    icon: <Zap size={22} />,
    title: 'Minimal Tooth Reduction',
    desc: 'Our minimally invasive technique preserves maximum natural tooth structure while delivering outstanding cosmetic improvement.',
    color: '#f59e0b',
    bg: '#fef3c7',
  },
  {
    icon: <Monitor size={22} />,
    title: 'Digitally Customized Smile',
    desc: 'Using advanced 3D scanning technology, we create highly accurate designs tailored specifically to your facial aesthetics.',
    color: '#6366f1',
    bg: '#ede9fe',
  },
];

const steps = [
  {
    num: '01',
    title: 'Advanced 3D Intraoral Scanning',
    desc: 'Accurate and comfortable digital impression of your teeth without the mess.',
  },
  {
    num: '02',
    title: 'Digital Smile Designing',
    desc: 'Designing your perfect smile tailored to your unique facial profile and lip support.',
  },
  {
    num: '03',
    title: 'CAD/CAM Precision Planning',
    desc: 'Highly precise computer-aided planning for perfect shape and harmony.',
  },
  {
    num: '04',
    title: 'High-Quality Zirconia Fabrication',
    desc: 'Precision milling from premium zirconia for ultimate strength and beauty.',
  },
  {
    num: '05',
    title: 'Custom Shade Matching & Bonding',
    desc: 'Minimally invasive preparation and secure bonding for a seamless, long-lasting smile.',
  },
];

const whyUs = [
  'Experienced Cosmetic Dental Team',
  'Modern Technology & Equipment',
  'Personalized Treatment Planning',
  'Comfortable & Patient-Friendly Environment',
  'Advanced 3D Digital Scanning',
  'High-Quality Zirconia Materials',
];

const perfectFor = [
  'Discolored or stained teeth',
  'Chipped or fractured teeth',
  'Uneven or irregular teeth',
  'Gaps between teeth',
  'Mildly crowded or misaligned teeth',
  'Worn down teeth',
  'Old unaesthetic restorations',
  'Smile asymmetry',
];

export default function ZirconiaVeneersPage() {
  return (
    <div>
      {/* Hero */}
      <section className="imp-hero zircon-hero">
        <div className="imp-hero-bg">
          <Image
            src={heroImg}
            alt="Zirconia Veneers at RH Dental Care"
            fill
            priority
            quality={90}
          />
        </div>
        <div className="imp-hero-overlay zircon-overlay" />
        <div className="imp-hero-content">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/"
              style={{
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '1rem',
              }}
            >
              Home <ChevronRight size={12} />{' '}
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Zirconia &amp; Composite Veneers</span>
            </Link>
          </motion.div>

          <motion.div
            className="imp-badge zircon-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Sparkles size={14} /> Premium Smile Transformation
          </motion.div>

          <motion.h1
            className="imp-hero-title"
            initial={{ opacity: 0.001, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Zirconia &amp; Composite <span>Veneers in Dhaka</span>
          </motion.h1>

          <motion.p
            className="imp-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A Premium Smile Transformation with Advanced Digital Dentistry. Achieve a naturally
            beautiful, long-lasting, and confident smile.
          </motion.p>

          <motion.div
            className="imp-hero-cta-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <BranchCTA
              action="book"
              service="Zirconia Veneers"
              className="imp-btn-primary zircon-btn"
            >
              Book Consultation <ArrowUpRight size={18} />
            </BranchCTA>
            <BranchCTA action="call" service="Zirconia Veneers" className="imp-btn-glass">
              <Phone size={18} /> Call Now
            </BranchCTA>
            <BranchCTA
              action="whatsapp"
              service="Zirconia Veneers"
              className="imp-btn-glass"
              style={{ color: '#25D366' }}
            >
              <MessageCircle size={18} /> WhatsApp
            </BranchCTA>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="imp-section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="imp-what-grid" style={{ alignItems: 'center' }}>
            <FadeIn>
              <div className="imp-what-content">
                <span
                  className="imp-label"
                  style={{
                    background: 'rgba(5,150,105,0.1)',
                    color: '#059669',
                    borderColor: 'rgba(5,150,105,0.2)',
                  }}
                >
                  <Star size={14} /> The Gold Standard in Aesthetics
                </span>
                <h2 className="imp-title">
                  What Are Indirect{' '}
                  <span
                    className="imp-accent"
                    style={{
                      background: 'linear-gradient(135deg, #0073e6, #38bdf8)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Zirconia Veneers?
                  </span>
                </h2>
                <div className="imp-description">
                  <p>
                    Indirect zirconia veneers are ultra-thin customized ceramic shells made from
                    premium zirconia material that are bonded to the front surface of teeth to
                    improve appearance and smile aesthetics.
                  </p>
                  <p>
                    Unlike direct composite veneers, these veneers are digitally designed and
                    fabricated outside the mouth using advanced CAD/CAM technology, ensuring
                    superior precision, strength, and natural beauty.
                  </p>
                  <p>
                    At RH Dental Care, every veneer is individually crafted according to the
                    patient’s facial profile, smile line, lip support, and tooth anatomy to achieve
                    the most natural and elegant result possible.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div
                className="imp-what-img"
                style={{
                  borderRadius: '1.75rem',
                  overflow: 'hidden',
                  boxShadow: '0 20px 45px rgba(0,0,0,0.18)',
                  border: '1px solid rgba(15,23,42,0.12)',
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/9',
                  background: '#000000',
                }}
              >
                <Image
                  src={veneersBeforeAfterReal}
                  alt="Zirconia Veneers Before and After Smile Transformation at RH Dental Care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="imp-section">
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span className="imp-label">
                <Award size={14} /> Why Choose Zirconia Veneers?
              </span>
              <h2 className="imp-title">
                Precision, Strength, and <span className="imp-accent">Elegance</span>
              </h2>
              <p className="imp-subtitle">
                Discover the outstanding benefits of modern zirconia veneers over conventional
                cosmetic options.
              </p>
            </div>
          </FadeIn>

          <motion.div
            className="imp-types-grid"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {advantages.map((adv, i) => (
              <motion.div
                key={i}
                className="imp-type-card"
                style={{ borderTop: `4px solid ${adv.color}` }}
                variants={{
                  hidden: { opacity: 0, y: 36 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                <div className="imp-type-icon" style={{ background: adv.bg, color: adv.color }}>
                  {adv.icon}
                </div>
                <div className="imp-type-title">{adv.title}</div>
                <p className="imp-type-desc">{adv.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Perfect for */}
      <section
        className="imp-section"
        style={{
          background: '#f1f5f9',
          borderTop: '1px solid rgba(0,0,0,0.05)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <div className="container">
          <div className="imp-what-grid" style={{ alignItems: 'center' }}>
            <FadeIn>
              <div className="imp-what-content">
                <span
                  className="imp-label"
                  style={{
                    background: 'rgba(99,102,241,0.1)',
                    color: '#4f46e5',
                    borderColor: 'rgba(99,102,241,0.2)',
                  }}
                >
                  <Target size={14} /> Treatment Indications
                </span>
                <h2 className="imp-title">
                  Conditions That Can Be{' '}
                  <span
                    className="imp-accent"
                    style={{
                      background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Corrected
                  </span>
                </h2>
                <p
                  className="imp-subtitle"
                  style={{ textAlign: 'left', margin: '0 0 2rem 0', maxWidth: '100%' }}
                >
                  Indirect zirconia veneers can dramatically improve a wide variety of cosmetic
                  dental issues to give you a flawless smile.
                </p>

                <div
                  className="imp-perfect-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem',
                  }}
                >
                  {perfectFor.map((item, i) => (
                    <div
                      key={i}
                      className="imp-perfect-item"
                      style={{
                        background: '#fff',
                        padding: '1rem',
                        borderRadius: '1rem',
                        border: '1px solid rgba(99,102,241,0.1)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                      }}
                    >
                      <CheckCircle2
                        size={18}
                        style={{ color: '#4f46e5', flexShrink: 0, marginTop: '0.1rem' }}
                      />
                      <span style={{ fontSize: '0.95rem', fontWeight: 500, color: '#334155' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div
                className="imp-what-content"
                style={{
                  background: '#fff',
                  padding: '2.5rem',
                  borderRadius: '2rem',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                  border: '1px solid rgba(0,0,0,0.05)',
                }}
              >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '64px',
                      height: '64px',
                      background: 'rgba(99,102,241,0.1)',
                      color: '#4f46e5',
                      borderRadius: '50%',
                      marginBottom: '1rem',
                    }}
                  >
                    <Info size={32} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>
                    Smile with Confidence
                  </h3>
                  <p
                    style={{
                      color: '#64748b',
                      fontSize: '0.95rem',
                      marginTop: '0.5rem',
                      lineHeight: 1.6,
                    }}
                  >
                    A beautiful smile can improve confidence, personality, and overall appearance.
                    Our goal is to create confident, healthy, and attractive smiles through modern
                    digital dentistry.
                  </p>
                </div>

                <div
                  style={{
                    background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                    padding: '1.5rem',
                    borderRadius: '1.25rem',
                    border: '1px solid rgba(0,0,0,0.03)',
                  }}
                >
                  <h4
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: '#1e293b',
                      marginBottom: '1rem',
                    }}
                  >
                    The RH Difference
                  </h4>
                  <ul
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    {whyUs.slice(0, 4).map((benefit, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          fontSize: '0.9rem',
                          color: '#475569',
                          fontWeight: 500,
                        }}
                      >
                        <div
                          style={{
                            width: '6px',
                            height: '6px',
                            background: '#4f46e5',
                            borderRadius: '50%',
                          }}
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Digital procedure */}
      <section className="imp-section imp-section-white">
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span
                className="imp-label"
                style={{
                  background: 'rgba(16,185,129,0.08)',
                  borderColor: 'rgba(16,185,129,0.2)',
                  color: '#059669',
                }}
              >
                <Monitor size={14} /> Our Digital Workflow
              </span>
              <h2 className="imp-title">
                Seamless{' '}
                <span
                  className="imp-accent"
                  style={{
                    background: 'linear-gradient(135deg, #0073e6, #38bdf8)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Digital Procedure
                </span>
              </h2>
              <p className="imp-subtitle">
                This digital workflow improves treatment accuracy, patient comfort, fit precision,
                and final aesthetic outcome while reducing conventional impression-related
                discomfort.
              </p>
            </div>
          </FadeIn>

          <div className="imp-what-grid" style={{ alignItems: 'start' }}>
            <FadeIn delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {steps.map((step, i) => (
                  <motion.div
                    key={i}
                    className="imp-anatomy-item"
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      background: '#fff',
                      border: '1.5px solid rgba(0,0,0,0.05)',
                      borderRadius: '1.25rem',
                      padding: '1.5rem',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div
                      className="imp-anatomy-icon"
                      style={{
                        background: 'linear-gradient(135deg, #0073e6, #0284c7)',
                        minWidth: '48px',
                        height: '48px',
                        fontSize: '0.95rem',
                        fontWeight: 900,
                      }}
                    >
                      {step.num}
                    </div>
                    <div>
                      <div className="imp-anatomy-title" style={{ marginBottom: '0.35rem' }}>
                        {step.title}
                      </div>
                      <p className="imp-anatomy-desc" style={{ margin: 0 }}>
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div style={{ position: 'sticky', top: '100px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '1rem',
                    marginBottom: '2.25rem',
                  }}
                >
                  <div
                    style={{
                      background: '#0b1426',
                      borderRadius: '1.25rem',
                      overflow: 'hidden',
                      border: '1px solid rgba(15, 23, 42, 0.14)',
                      boxShadow: '0 12px 30px rgba(15, 23, 42, 0.12)',
                    }}
                  >
                    <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
                      <Image
                        src={veneers3dBefore}
                        alt="3D Digital Intraoral Scan Before Zirconia Veneers at RH Dental Care"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        style={{ objectFit: 'cover' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          background: 'rgba(2, 6, 23, 0.85)',
                          color: '#f8fafc',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Before · 3D Scan
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      background: '#0b1426',
                      borderRadius: '1.25rem',
                      overflow: 'hidden',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      boxShadow: '0 12px 30px rgba(15, 23, 42, 0.12)',
                    }}
                  >
                    <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
                      <Image
                        src={veneers3dAfter}
                        alt="3D Digital Smile Design After Zirconia Veneers at RH Dental Care"
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        style={{ objectFit: 'cover' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          background: '#059669',
                          color: '#ffffff',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                        }}
                      >
                        After · 3D Design
                      </span>
                    </div>
                  </div>
                </div>

                <h4
                  style={{
                    fontWeight: 900,
                    color: '#0f172a',
                    fontSize: '1.1rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  Advantages of Choosing RH Dental Care
                </h4>
                <div className="imp-gallery-checks">
                  {whyUs.map((t, i) => (
                    <div key={i} className="imp-gallery-check">
                      <CheckCircle2 size={16} style={{ color: '#10b981' }} />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Treatment Materials & Clinical Systems */}
      <section className="imp-section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <FadeIn>
            <div className="imp-section-header">
              <span
                className="imp-label"
                style={{
                  background: 'rgba(0,115,230,0.08)',
                  borderColor: 'rgba(0,115,230,0.2)',
                  color: '#0073e6',
                }}
              >
                <Sparkles size={14} /> Treatment Materials
              </span>
              <h2 className="imp-title">
                Zirconia &amp; Composite{' '}
                <span className="imp-accent">Veneer Systems</span>
              </h2>
              <p className="imp-subtitle">
                From layered zirconia and IPS e.max ceramics to Swiss submicron hybrid composites,
                we select the ideal restorative system for your smile goals.
              </p>
            </div>
          </FadeIn>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {[
              {
                img: typesOfCrownsImg,
                alt: 'Types of Dental Crowns and Veneer Ceramics: IPS e.max, Layered Zirconia, Monolithic Zirconia, and PFM',
                tag: 'Ceramic & Zirconia Options',
                title: 'IPS e.max, Layered & Monolithic Zirconia',
                desc: 'Precision-milled ceramic and zirconia restorations tailored for anterior translucency and posterior strength.',
                bg: '#000000',
                fit: 'contain' as const,
              },
              {
                img: compositeSyringesImg,
                alt: 'Complete range of aesthetic composite veneer and bonding syringes at RH Dental Care',
                tag: 'Multi-Shade Composite',
                title: 'Direct Composite & Bonding Array',
                desc: 'Multi-layered enamel, dentin, and opaquing shades for natural polychromatic direct composite veneers.',
                bg: '#000000',
                fit: 'cover' as const,
              },
              {
                img: brilliantEverglowImg,
                alt: 'COLTENE BRILLIANT EverGlow Universal Submicron Hybrid Composite and One Coat 7 Universal bonding',
                tag: 'Swiss Aesthetic System',
                title: 'BRILLIANT EverGlow & One Coat 7',
                desc: 'Universal submicron hybrid composite paired with high-bond adhesive and fine sculpting instruments for seamless polish.',
                bg: '#ffffff',
                fit: 'cover' as const,
              },
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: '1.5rem',
                    overflow: 'hidden',
                    border: '1px solid rgba(15, 23, 42, 0.08)',
                    boxShadow: '0 14px 35px rgba(15, 23, 42, 0.06)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '4 / 3',
                      background: item.bg,
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: item.fit }}
                    />
                  </div>
                  <div style={{ padding: '1.5rem', flex: 1 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: '#0073e6',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {item.tag}
                    </span>
                    <h3
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: '#475569',
                        lineHeight: 1.65,
                        margin: 0,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Authority Guides Cluster */}
      <section className="container" style={{ margin: '3rem auto 1rem' }}>
        <RelatedGuidesCluster
          category="zirconia"
          title="Veneers, Smile Design & Aesthetic Guides"
          subtitle="Doctor-reviewed guides on zirconia veneers, prep vs minimal prep, shade selection, and cost comparisons in Dhaka."
        />
      </section>

      {/* CTA */}
      <section
        className="imp-video-section"
        style={{ background: 'linear-gradient(135deg, #020617 0%, #022c22 50%, #020617 100%)' }}
      >
        <div
          className="imp-video-orb imp-video-orb-1"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.12), transparent 70%)' }}
        />
        <div
          className="imp-video-orb imp-video-orb-2"
          style={{ background: 'radial-gradient(circle, rgba(5,150,105,0.07), transparent 70%)' }}
        />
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
                <Sparkles size={14} /> Enhance Your Beauty
              </span>
              <h2 className="imp-title" style={{ color: '#f1f5f9' }}>
                Ready for a{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #38bdf8, #60a5fa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Beautiful Smile?
                </span>
              </h2>
              <p className="imp-subtitle" style={{ color: 'rgba(203,213,225,0.8)' }}>
                Visit RH Dental Care today and experience advanced digital dentistry designed for
                comfort, aesthetics, and long-term success. Your dream smile is just one appointment
                away.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="imp-hero-cta-row" style={{ justifyContent: 'center' }}>
              <BranchCTA
                action="book"
                service="Zirconia Veneers"
                className="imp-btn-primary"
                style={{
                  background: 'linear-gradient(135deg, #0073e6, #0284c7)',
                  boxShadow: '0 8px 32px rgba(0,115,230,0.35)',
                  padding: '1rem 2.5rem',
                  fontSize: '1rem',
                }}
              >
                Book Your Appointment Now <ArrowUpRight size={18} />
              </BranchCTA>
              <BranchCTA action="call" service="Zirconia Veneers" className="imp-btn-glass">
                <Phone size={16} /> Call Now
              </BranchCTA>
              <BranchCTA
                action="whatsapp"
                service="Zirconia Veneers"
                className="imp-btn-glass"
                style={{ color: '#25D366' }}
              >
                <MessageCircle size={16} /> WhatsApp
              </BranchCTA>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
