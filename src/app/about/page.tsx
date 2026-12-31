'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image, { type StaticImageData } from 'next/image';
import { motion, useInView, AnimatePresence, type Variants } from 'framer-motion';
import CertifiedGallery from '@/components/CertifiedGallery';
import {
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Award,
  Heart,
  Microscope,
  Users,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  CalendarCheck,
  Stethoscope,
  BadgeCheck,
  Smile,
  Activity,
  Eye,
  Layers,
  HeartPulse,
  Building2,
  FlaskConical,
  ScanLine,
  MonitorDot,
  Wifi,
  GraduationCap,
  X,
  Play,
} from 'lucide-react';
import './About.css';
import heroBg from '../../assets/clinic-operatory-real.jpg';
import heroprofile from '../../assets/dr-hasan-portrait-new.jpg';
import Testimonials from '@/components/Testimonials';

/* Doctor Images for Marquee (synced from team page) */
import imgMehediFlyer from '../../assets/Doctor_List/Mehedi.jpeg';
import imgShimiaFlyer from '../../assets/Doctor_List/shimia_flyer.jpeg';
import imgDrShaheen from '../../assets/doctors/dr_shaheen.png';
import imgAfzal from '../../assets/Doctor_List/Afzal.jpeg';
import imgTamima from '../../assets/Doctor_List/Tamima.jpeg';
import imgTamanna from '../../assets/Doctor_List/Tamanna.jpeg';
import imgHreedy from '../../assets/Doctor_List/Hreedy.jpeg';
import imgNabil from '../../assets/Doctor_List/Nabil.jpeg';
import imgUmaya from '../../assets/Doctor_List/Umaya.jpeg';
import imgPanna from '../../assets/Doctor_List/Panna.jpeg';
import imgBarsha from '../../assets/Doctor_List/Barsha.jpeg';
import imgFariha from '../../assets/Doctor_List/Fariha.jpeg';
import imgAsma from '../../assets/Doctor_List/Asma.png';
import imgShimiaPortrait from '../../assets/dr-shimia-portrait-new.jpg';
import BranchCTA from '@/components/branch/BranchCTA';

/* Counter */
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let c = 0;
    const inc = to / 80;
    const t = setInterval(() => {
      c += inc;
      if (c >= to) {
        setCount(to);
        clearInterval(t);
      } else setCount(Math.floor(c));
    }, 16);
    return () => clearInterval(t);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* Scroll reveal */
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
  { val: 2014, suf: '', label: 'Established' },
  { val: 12, suf: '+', label: 'Years of Excellence' },
  { val: 2, suf: '', label: 'Premium Branches' },
];

const specialties = [
  { icon: <Eye size={22} />, name: '3D Imaging', href: '/digital-dentistry' },
  { icon: <Activity size={22} />, name: 'Orthodontics', href: '/orthodontics' },
  { icon: <Layers size={22} />, name: 'Zirconia', href: '/zirconia-crown' },
  { icon: <Stethoscope size={22} />, name: 'Implants', href: '/implants' },
  { icon: <HeartPulse size={22} />, name: 'Root Canal', href: '/root-canal' },
  { icon: <Heart size={22} />, name: 'Gum Care', href: '/specialties/gum-care' },
  { icon: <Smile size={22} />, name: 'Kids Dental', href: '/kids-care' },
  { icon: <Sparkles size={22} />, name: 'Aesthetics', href: '/specialties/aesthetics' },
];

/* Real services from About text */
const services = [
  {
    icon: <ShieldCheck size={22} />,
    title: 'Preventive & General Dentistry',
    items: [
      'Routine check-ups and cleaning',
      'Fillings and cavity treatment',
      'Gum care and periodontal treatment',
    ],
  },
  {
    icon: <Sparkles size={22} />,
    title: 'Cosmetic & Smile Designing',
    items: [
      'Digital smile analysis and design',
      'Veneers (Porcelain, Zirconia, Composite)',
      'Teeth whitening and aesthetic restorations',
    ],
  },
  {
    icon: <Activity size={22} />,
    title: 'Orthodontics',
    items: [
      'Traditional braces',
      'Clear aligners for adults and teens',
      'Bite and alignment correction',
    ],
  },
  {
    icon: <HeartPulse size={22} />,
    title: 'Root Canal & Endodontic Care',
    items: [
      'Single-visit root canal treatment',
      'Advanced microscopic & digital techniques',
      'Pain-free, precise procedures',
    ],
  },
  {
    icon: <Stethoscope size={22} />,
    title: 'Dental Implants & Rehabilitation',
    items: [
      'Single & multiple dental implants',
      'Full mouth rehabilitation with digital planning',
      '7-day surgery & prosthesis option',
      'Custom abutments for perfect aesthetics',
    ],
  },
  {
    icon: <Layers size={22} />,
    title: 'Prosthetics, Crowns & Specialized Care',
    items: [
      'Zirconia and metal-free crowns',
      '3D-scanned impressions for precise fit',
      'GA OT setup for surgical procedures',
      'Special care for children & special needs patients',
    ],
  },
];

/* Real facilities */
const facilities = [
  {
    icon: <Building2 size={22} />,
    title: 'Two Premium Locations',
    desc: 'State-of-the-art clinics located in Banani and Banasree for your convenience.',
  },
  {
    icon: <ScanLine size={22} />,
    title: 'State-of-the-Art Technology',
    desc: '3D scanners, intraoral cameras, endo microscopes, and full digital imaging for accurate diagnosis and treatment.',
  },
  {
    icon: <FlaskConical size={22} />,
    title: 'In-House Dental Laboratory',
    desc: 'On-site lab gives complete control over prosthesis design — faster turnaround, superior aesthetics and precision fit.',
  },
  {
    icon: <Wifi size={22} />,
    title: 'Spacious Waiting Areas',
    desc: 'Comfortable waiting areas with WiFi, refreshments, and a calm, patient-friendly environment.',
  },
  {
    icon: <MonitorDot size={22} />,
    title: 'Digital Workflow',
    desc: 'End-to-end digital treatment planning from diagnosis to final restoration, ensuring accuracy and predictable outcomes.',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Hospital-Grade Sterilization',
    desc: 'Strict hygiene and sterilization protocols maintained across over 5,000 sq.ft of clinical space.',
  },
];

/* Why choose us */

const process = [
  {
    n: '01',
    title: 'Consultation',
    desc: 'Thorough digital examination and 3D scan to fully understand your dental health.',
  },
  {
    n: '02',
    title: 'Tailored Plan',
    desc: 'Transparent treatment plan with a digital preview of results.',
  },
  {
    n: '03',
    title: 'Expert Treatment',
    desc: 'BMDC-certified specialists using cutting-edge technology for precise outcomes.',
  },
  {
    n: '04',
    title: 'Aftercare',
    desc: 'Continuous follow-up and personalised guidance to protect your investment long-term.',
  },
];

/* Team photos — exact match with team page flyers */
const teamMembers = [
  {
    name: 'Dr. B. M. Rafiqul Hasan',
    role: 'Team Lead (Banasree & Banani)',
    badge: 'Managing Director',
    img: imgMehediFlyer,
    href: '/dr-hasan',
  },
  {
    name: 'Dr. Shimia Binte Taher',
    role: 'Team Lead (Banani) & Senior Doctor',
    badge: 'Team Lead (Banani)',
    img: imgShimiaFlyer,
    href: '/dr-shimia',
  },
  {
    name: 'Prof. Dr. Md. Shahidul Islam',
    role: 'Clinical Advisor',
    badge: 'Clinical Advisor',
    img: imgDrShaheen,
    href: '/team/prof-dr-md-shahidul-islam',
  },
  {
    name: 'Dr. Afzal Chowdhury',
    role: 'Consultant — Oral Surgery',
    badge: 'Oral Surgery',
    img: imgAfzal,
    href: '/team/dr-afzal-chowdhury',
  },
  {
    name: 'Dr. Mahaesa Tamima',
    role: 'Senior Consultant',
    badge: 'Endodontics',
    img: imgTamima,
    href: '/team/dr-mahaesa-tamima',
  },
  {
    name: 'Dr. Nishat Tamanna Alam',
    role: 'Senior Ortho Dental Surgeon',
    badge: 'Orthodontics',
    img: imgTamanna,
    href: '/team/dr-nishat-tamanna-alam',
  },
  {
    name: 'Dr. Monisha Haque Hreedy',
    role: 'Consultant',
    badge: 'Dental Surgeon',
    img: imgHreedy,
    href: '/team/dr-monisha-haque-hreedy',
  },
  {
    name: 'Dr. Nabil Rahman',
    role: 'Ortho Dentist',
    badge: 'Orthodontics',
    img: imgNabil,
    href: '/team/dr-nabil-rahman',
  },
  {
    name: 'Dr. Umaya Khanam',
    role: 'Consultant',
    badge: 'Dental Surgeon',
    img: imgUmaya,
    href: '/team/dr-umaya-khanam',
  },
  {
    name: 'Dr. Mansura Panna',
    role: 'Senior Dental Surgeon',
    badge: 'Dental Surgeon',
    img: imgPanna,
    href: '/team/dr-mansura-panna',
  },
  {
    name: 'Dr. Jeamima Tabassum Barsha',
    role: 'Consultant — Orthodontics',
    badge: 'Aligner & Orthodontics',
    img: imgBarsha,
    href: '/team/dr-jeamima-tabassum-barsha',
  },
  {
    name: 'Dr. Fariha Ferdous',
    role: 'Consultant',
    badge: 'Dental Surgeon',
    img: imgFariha,
    href: '/team/dr-fariha-ferdous',
  },
  {
    name: 'Dr. Asma Binte Faiz Tamanna',
    role: 'Consultant',
    badge: 'Aesthetic Dentistry',
    img: imgAsma,
    href: '/team/dr-asma-binte-faiz-tamanna',
  },
];

/* Page */
export default function AboutPage() {
  const [selectedImage, setSelectedImage] = useState<StaticImageData | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div>
      {/* Hero */}
      <section className="ab-hero">
        <div className="ab-hero-bg">
          <Image src={heroBg} alt="RH Dental Care clinic" fill priority quality={90} />
        </div>
        <div className="ab-mesh-1" />
        <div className="ab-hero-overlay" />
        <div className="ab-hero-noise" />

        <div className="container ab-hero-inner">
          <motion.div
            className="ab-breadcrumb"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">Home</Link>
            <ChevronRight size={12} className="ab-breadcrumb-sep" />
            <span className="ab-breadcrumb-current">About Us</span>
          </motion.div>

          <motion.div
            className="ab-hero-kicker"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="ab-kicker-dot" />
            RH Dental Care · Dhaka, Bangladesh
          </motion.div>

          <motion.h1
            className="ab-hero-title"
            initial={{ opacity: 0.001, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          >
            About RH Dental Care · <span className="ab-shine">Dhaka Dental Clinics</span>
          </motion.h1>

          <motion.p
            className="ab-hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Your Smile is Our Happiness
          </motion.p>

          <motion.p
            className="ab-hero-subtitle"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            At RH Dental Care, we are dedicated to transforming smiles and enhancing oral health —
            with careful dental care, advanced technology, and a patient-first approach for patients
            of all ages, including children and patients with special needs.
          </motion.p>

          <motion.div
            className="ab-hero-cta-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
          >
            <Link href="/contact" className="ab-btn-primary">
              Request an appointment <ArrowUpRight size={18} />
            </Link>
            <BranchCTA action="call" className="ab-btn-glass">
              <Phone size={16} /> Call us
            </BranchCTA>
            <span className="ab-trust-pill">
              <CheckCircle2 size={14} /> BMDC registered
            </span>
          </motion.div>

          <motion.div
            className="ab-hero-stats"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.75 }}
          >
            {heroStats.map((s, i) => (
              <div key={i} className="ab-stat-item">
                <span className="ab-stat-val">
                  <Counter to={s.val} suffix={s.suf} />
                </span>
                <span className="ab-stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dr. Hasan */}
      <section className="ab-section ab-section-dark">
        <div className="container">
          <div className="ab-doc-grid">
            {/* Photo */}
            <FadeIn>
              <div className="ab-doc-visual">
                <div className="ab-doc-ring" />
                <div className="ab-doc-img-frame">
                  <Image
                    src={heroprofile}
                    alt="Dr. B.M. Rafiqul Hasan Mehedi"
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    style={{ objectFit: 'cover', objectPosition: '74% 15%' }}
                  />
                  <div className="ab-doc-img-glow" />
                  <div className="ab-doc-info-card">
                    <div className="ab-doc-name">Dr. B.M. Rafiqul Hasan (Mehedi)</div>
                    <div className="ab-doc-role">Chief Consultant Oral &amp; Dental Surgeon</div>
                    <div className="ab-doc-creds-row">
                      <span className="ab-cred-chip">BDS — Sapporo Dental College</span>
                      <span className="ab-cred-chip">MPH — City University</span>
                      <span className="ab-cred-chip">BMDC 5169</span>
                      <span className="ab-verified-pill">
                        <CheckCircle2 size={10} /> Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Bio */}
            <FadeIn delay={0.15}>
              <div className="ab-doc-content">
                <span className="ab-label">
                  <Award size={14} /> Chief Consultant &amp; Founder
                </span>
                <h2 className="ab-section-title-dark">
                  Dr. B.M. Rafiqul Hasan <span className="ab-shine-text">(Mehedi)</span>
                </h2>
                <p className="ab-body-dark">
                  A distinguished Oral &amp; Dental Surgeon known for his precision, advanced
                  clinical expertise, and commitment to excellence. With over{' '}
                  <strong style={{ color: '#f6d289' }}>12 years of clinical experience</strong>, Dr.
                  Hasan combines professional expertise, modern technology, and patient-centred care
                  to deliver lasting, functional, and aesthetically pleasing results.
                </p>
                <p className="ab-body-dark">
                  He has undergone advanced international training in Dental Implantology from{' '}
                  <strong style={{ color: '#f6d289' }}>China, Korea, and India</strong>, and
                  completed specialised training in Minimally Invasive Cosmetic Dentistry (MICD) in
                  Nepal. He has over a decade of academic teaching experience at{' '}
                  <strong style={{ color: '#f6d289' }}>
                    MH Samorita Medical College &amp; Hospital (Dental Unit, 2014–2026)
                  </strong>
                  , and currently serves as Consultant at Lab Aid Dental Clinic, Gulshan Branch.
                </p>

                <div className="ab-doc-values">
                  {[
                    {
                      icon: <GraduationCap size={16} />,
                      title: 'BDS · MPH · PGT (OMS & Prosthodontics)',
                      desc: 'Sapporo Dental College (DU) • City University • BSM Medical University, Dhaka',
                    },
                    {
                      icon: <ScanLine size={16} />,
                      title: 'Digital & 3D Guided Implantology',
                      desc: 'Pioneer in digital treatment planning and 3D-guided implant surgery for predictable outcomes.',
                    },
                    {
                      icon: <FlaskConical size={16} />,
                      title: 'In-House Lab for Precision Prosthesis',
                      desc: 'Complete control over design, quality, and turnaround time for superior aesthetic & functional results.',
                    },
                    {
                      icon: <Microscope size={16} />,
                      title: 'Full Mouth Rehabilitation Expertise',
                      desc: 'Numerous complex rehabilitation cases completed restoring both function and patient confidence.',
                    },
                  ].map((v, i) => (
                    <motion.div
                      key={i}
                      className="ab-doc-value-row"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                    >
                      <div className="ab-val-icon">{v.icon}</div>
                      <div>
                        <div className="ab-val-title">{v.title}</div>
                        <div className="ab-val-desc">{v.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Specialties strip */}
          <FadeIn delay={0.1}>
            <motion.div
              className="ab-spec-strip"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {specialties.map((s, i) => (
                <Link key={i} href={s.href} className="ab-spec-item">
                  <div className="ab-spec-icon">{s.icon}</div>
                  <span className="ab-spec-name">{s.name}</span>
                </Link>
              ))}
            </motion.div>
          </FadeIn>
        </div>
      </section>

      {/* Certified Training & Accreditation Gallery */}
      <CertifiedGallery />

      {/* Dr. Shimia */}
      <section className="ab-section ab-section-mid">
        <div className="container">
          <div className="ab-doc-grid-alt">
            {/* Content left */}
            <FadeIn>
              <div className="ab-doc-content">
                <span className="ab-label ab-shimia-label">
                  <BadgeCheck size={14} /> Senior Doctor &amp; Team Lead
                </span>
                <h2 className="ab-section-title-dark">
                  Dr. Shimia{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg,#9333ea,#818cf8)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Binte Taher
                  </span>
                </h2>
                <p className="ab-body-dark">
                  A highly accomplished dental professional who combines clinical excellence with
                  compassionate, patient-centred care. She completed her{' '}
                  <strong style={{ color: '#c084fc' }}>BDS from Pioneer Dental College</strong> —
                  one of the most prestigious dental institutions in Bangladesh — and furthered her
                  expertise through{' '}
                  <strong style={{ color: '#c084fc' }}>
                    Postgraduate Training in Oral &amp; Maxillofacial Surgery at Dhaka Medical
                    College
                  </strong>
                  .
                </p>
                <p className="ab-body-dark">
                  At RH Dental Care, Dr. Shimia plays a vital{' '}
                  <strong style={{ color: '#c084fc' }}>leadership role</strong>, guiding and
                  managing the clinical team with professionalism and vision. She is especially
                  dedicated to providing{' '}
                  <strong style={{ color: '#c084fc' }}>female-oriented dental care</strong> in a
                  safe, respectful environment.
                </p>

                <div className="ab-doc-values">
                  {[
                    {
                      icon: <Microscope size={16} />,
                      title: 'Microscopic Endodontics',
                      desc: 'Highly accurate, minimally invasive root canal treatments using advanced endo microscopes.',
                    },
                    {
                      icon: <Sparkles size={16} />,
                      title: 'Aesthetic Dentistry',
                      desc: 'Creating natural, confident, and beautiful smiles with precision composite and ceramic restorations.',
                    },
                    {
                      icon: <Stethoscope size={16} />,
                      title: 'Exodontia — Complex Extractions',
                      desc: 'Expert in routine and complex tooth extractions with maximum patient comfort, including surgical procedures.',
                    },
                    {
                      icon: <GraduationCap size={16} />,
                      title: 'Academic Contributor since 2015',
                      desc: 'Senior Lecturer at MH Samorita Medical College & Hospital — mentoring the next generation of dentists.',
                    },
                  ].map((v, i) => (
                    <motion.div
                      key={i}
                      className="ab-doc-value-row"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                    >
                      <div
                        className="ab-val-icon"
                        style={{ background: 'rgba(147,51,234,0.1)', color: '#9333ea' }}
                      >
                        {v.icon}
                      </div>
                      <div>
                        <div className="ab-val-title">{v.title}</div>
                        <div className="ab-val-desc">{v.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Photo right */}
            <FadeIn delay={0.15}>
              <div className="ab-doc-visual">
                <div className="ab-doc-ring-alt" />
                <div className="ab-doc-img-frame">
                  <Image
                    src={imgShimiaPortrait}
                    alt="Dr. Shimia Binte Taher"
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    style={{ objectFit: 'cover', objectPosition: '74% 15%' }}
                  />
                  <div className="ab-doc-img-glow" />
                  <div className="ab-doc-info-card-alt">
                    <div className="ab-doc-name">Dr. Shimia Binte Taher</div>
                    <div className="ab-doc-role" style={{ color: '#9333ea' }}>
                      BDS · Microscopic Endodontics &amp; Aesthetic Dentistry
                    </div>
                    <div className="ab-doc-creds-row">
                      <span className="ab-cred-chip-alt">BDS — Pioneer Dental College</span>
                      <span className="ab-cred-chip-alt">PGT — OMS · Dhaka Medical College</span>
                      <span
                        className="ab-verified-pill"
                        style={{
                          background: 'rgba(147,51,234,0.1)',
                          border: '1px solid rgba(147,51,234,0.2)',
                          color: '#9333ea',
                        }}
                      >
                        <CheckCircle2 size={10} /> Team Lead
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Team photo showcase */}
      <section
        className="ab-section ab-section-white"
        style={{ position: 'relative', overflow: 'hidden', paddingBottom: '7rem' }}
      >
        <div className="ab-team-bg-glow" />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <FadeIn>
            <div className="ab-team-header-premium">
              <motion.span className="ab-label ab-label-light" whileHover={{ scale: 1.05 }}>
                <Users size={14} /> Meet the Specialists
              </motion.span>
              <h2 className="ab-section-title-light">
                A Team of <span className="ab-blue-text">Specialists</span>
              </h2>
              <p className="ab-team-subtitle">
                Every clinician at RH Dental Care holds specialist qualifications and is dedicated
                to delivering outstanding, patient-centred outcomes. We bring together diverse
                expertise to provide complete dental care.
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 3, marginTop: '2.5rem' }}>
          <div className="ab-team-grid">
            {teamMembers.map((m) => (
              <Link
                key={m.name}
                href={m.href}
                className="ab-team-card-premium"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="ab-team-card-inner">
                  {m.img ? (
                    <Image
                      src={m.img}
                      alt={m.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: 'contain', objectPosition: 'center' }}
                    />
                  ) : (
                    <div className="ab-team-placeholder">RH</div>
                  )}
                  <div className="ab-team-card-overlay" />

                  {/* Badge */}
                  <div className={`ab-team-badge ${m.badge === 'Team Lead' ? 'lead' : ''}`}>
                    {m.badge === 'Team Lead' && (
                      <Sparkles size={10} style={{ marginRight: '4px' }} />
                    )}
                    {m.badge}
                  </div>

                  {/* Info Panel */}
                  <div className="ab-team-info-panel">
                    <div className="ab-team-info-bg"></div>
                    <div className="ab-team-info-content">
                      <div className="ab-team-name">{m.name}</div>
                      <div className="ab-team-role">{m.role}</div>
                      <div className="ab-team-action">
                        <span className="ab-team-action-text">View Full Profile</span>
                        <ArrowUpRight size={14} />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}

      {/* Services */}
      <section className="ab-section ab-section-light">
        <div className="container">
          <FadeIn>
            <span className="ab-label ab-label-light">
              <HeartPulse size={12} /> Our Services
            </span>
            <h2 className="ab-section-title-light">
              Comprehensive Care <span className="ab-blue-text">Under One Roof</span>
            </h2>
            <p
              style={{
                fontSize: '1rem',
                color: '#94a3b8',
                maxWidth: '560px',
                lineHeight: 1.75,
                marginBottom: 0,
              }}
            >
              A full spectrum of dental services tailored to meet every patient&apos;s needs — from
              routine prevention to complex full-mouth rehabilitation.
            </p>
          </FadeIn>

          <motion.div
            className="ab-services-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {services.map((s, i) => (
              <motion.div key={i} className="ab-service-card" variants={fadeUp}>
                <div className="ab-service-icon">{s.icon}</div>
                <div className="ab-service-title">{s.title}</div>
                <ul className="ab-service-list">
                  {s.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities */}
      <section className="ab-section ab-section-dark">
        <div className="container">
          <FadeIn>
            <span className="ab-label">
              <Building2 size={14} /> Our Facilities
            </span>
            <h2 className="ab-section-title-dark">
              5,000+ sq.ft across <span className="ab-shine-text">Two Branches</span>
            </h2>
            <p className="ab-body-dark" style={{ maxWidth: '560px' }}>
              With two state-of-the-art locations in Banani and Banasree, our clinics are
              purpose-designed for comfort, safety, and efficiency — housing everything needed for
              modern dental care.
            </p>
          </FadeIn>

          <motion.div
            className="ab-facility-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {facilities.map((f, i) => (
              <motion.div key={i} className="ab-facility-cell" variants={fadeUp}>
                <div className="ab-facility-icon">{f.icon}</div>
                <div>
                  <div className="ab-facility-title">{f.title}</div>
                  <div className="ab-facility-desc">{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why choose us */}

      {/* Reviews */}
      <Testimonials />

      {/* Process */}
      <section className="ab-section ab-section-white">
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center' }}>
              <span className="ab-label ab-label-light">
                <CalendarCheck size={12} /> How It Works
              </span>
              <h2 className="ab-section-title-light">
                Your Journey to a <span className="ab-blue-text">Perfect Smile</span>
              </h2>
              <p
                style={{
                  fontSize: '1rem',
                  color: '#94a3b8',
                  maxWidth: '500px',
                  margin: '0 auto',
                  lineHeight: 1.75,
                }}
              >
                Our streamlined 4-step process ensures clarity, comfort, and outstanding results at
                every stage.
              </p>
            </div>
          </FadeIn>
          <motion.div
            className="ab-process-row"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {process.map((s, i) => (
              <motion.div key={i} className="ab-process-step" variants={fadeUp}>
                <div className="ab-process-num">{s.n}</div>
                <div>
                  <div className="ab-process-title">{s.title}</div>
                  <p className="ab-process-desc">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Clinic video tour */}
      <motion.div
        initial="rest"
        whileHover="hover"
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '21/8',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        onClick={() => setIsVideoOpen(true)}
      >
        <motion.div
          variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <video
            src="/assets/videos/hero.mp4"
            poster="/assets/branches/banasree/reception.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            aria-label="RH Dental Care Banasree Flagship Hospital Tour Video"
          />
        </motion.div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to right, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.6) 50%, rgba(15,23,42,0.85) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 max(1.5rem, calc((100vw - 1280px)/2))',
          }}
        >
          <div
            style={{
              maxWidth: '600px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <motion.div
              variants={{
                rest: { scale: 1, boxShadow: '0 0 0 0 rgba(14,165,233,0)' },
                hover: { scale: 1.1, boxShadow: '0 0 0 14px rgba(255,255,255,0.05)' },
              }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.4)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.75rem',
                color: '#fff',
              }}
            >
              <Play size={32} fill="currentColor" style={{ marginLeft: '4px' }} />
            </motion.div>
            <div
              className="ab-label"
              style={{
                marginBottom: '1.25rem',
                background: 'rgba(255,255,255,0.1)',
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.2)',
              }}
            >
              <Building2 size={14} /> Full Clinic Virtual Tour
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem,4vw,3.2rem)',
                fontWeight: 900,
                color: '#fff',
                letterSpacing: '-0.04em',
                lineHeight: 1.1,
                marginBottom: '1.25rem',
              }}
            >
              Take a Tour of{' '}
              <span
                className="ab-blue-text"
                style={{
                  background: 'linear-gradient(90deg, #38bdf8, #818cf8)',
                  WebkitBackgroundClip: 'text',
                }}
              >
                Our Clinics
              </span>
            </h2>
            <p
              style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '0' }}
            >
              Experience our 5,000+ sq.ft of premium clinical space from the comfort of your home.
              Explore our modern OT setups across both branches, digital technology, and inviting
              reception areas.
            </p>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <section className="ab-cta">
        <div className="ab-cta-orb" />
        <div className="ab-cta-orb-2" />
        <div className="container">
          <FadeIn>
            <div className="ab-cta-inner">
              <div className="ab-cta-tag">
                <Sparkles size={12} /> Start Your Journey
              </div>
              <h2 className="ab-cta-title">
                Ready for Your <span className="ab-shine-text">Dream Smile?</span>
              </h2>
              <p className="ab-cta-sub">
                Two branches, one clinical team. Choose the one that suits how you want to be seen,
                and your request reaches that reception directly.
              </p>
              <div className="ab-cta-btns">
                <Link href="/contact" className="ab-btn-primary">
                  Request an appointment <ArrowUpRight size={18} />
                </Link>
                <BranchCTA action="call" className="ab-btn-glass">
                  <Phone size={16} /> Call us
                </BranchCTA>
              </div>
              <div className="ab-cta-trust">
                <div className="ab-cta-trust-item">
                  <CheckCircle2 size={14} color="#16a34a" /> Comfort-focused care
                </div>
                <div className="ab-cta-trust-item">
                  <Award size={14} color="#38bdf8" /> BMDC registered
                </div>
                <div className="ab-cta-trust-item">
                  <Users size={14} color="#818cf8" /> Two branches in Dhaka
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 100000,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            >
              <X size={26} strokeWidth={2.5} />
            </motion.button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{ position: 'relative', width: '100%', maxWidth: '1400px', height: '90vh' }}
              onClick={(e) => e.stopPropagation()} // Prevent click to close when clicking the image
            >
              <Image
                src={selectedImage}
                alt="Full Profile"
                fill
                style={{ objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))' }}
                quality={100}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video lightbox modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1rem, 5vw, 4rem)',
            }}
            onClick={() => setIsVideoOpen(false)}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              onClick={() => setIsVideoOpen(false)}
              style={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 100000,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            >
              <X size={26} strokeWidth={2.5} />
            </motion.button>

            {/* Video Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '1200px',
                aspectRatio: '16/9',
                background: '#000',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Banasree Flagship Hospital tour video */}
              <video
                src="/assets/videos/hero.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                aria-label="RH Dental Care Banasree Flagship Hospital Tour Video"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
