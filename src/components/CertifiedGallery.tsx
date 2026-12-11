'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image, { StaticImageData } from 'next/image';
import { Award, ShieldCheck, ZoomIn, X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import './CertifiedGallery.css';

import certOsstemOic from '@/assets/certificates/cert-osstem-oic.jpg';
import certDentscapeEndo from '@/assets/certificates/cert-dentscape-rotary-endo.jpg';
import certOsstemMeeting from '@/assets/certificates/cert-osstem-certificate.jpg';
import certOsstemSeminar from '@/assets/certificates/cert-osstem-seminar.jpg';
import certNobelAttendance from '@/assets/certificates/cert-attendance.jpg';
import certIadertResearch from '@/assets/certificates/cert-intl-research-training.jpg';
import certBadiMicd from '@/assets/certificates/cert-badi.jpg';
import certBsmmuProstho from '@/assets/certificates/cert-bsmmu-working.jpg';
import certBsmmuOms from '@/assets/certificates/cert-oral-maxillofacial.jpg';
import certBadiCongress from '@/assets/certificates/cert-3rd-national-seminar.jpg';
import certSapporoBds from '@/assets/certificates/cert-sapporo-2007.jpg';

export type CertCategory =
  | 'all'
  | 'implantology'
  | 'residency'
  | 'cosmetic-endo'
  | 'academic-research';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertCategory, 'all'>;
  categoryLabel: string;
  image: StaticImageData;
  alt: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'osstem-oic-2024',
    title: 'Digital Implantology Workflow: Single Tooth to Full Arch Rehabilitation',
    issuer: 'OSSTEM Implant Training Center (OIC)',
    date: 'July 11, 2024',
    category: 'implantology',
    categoryLabel: 'Implantology',
    image: certOsstemOic,
    alt: 'Certificate of Completion in Digital Implantology Workflow from OSSTEM OIC awarded to Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'dentscape-endo-2024',
    title: 'Rotary Endodontics Simplified — Hands-On & Instrumentation',
    issuer: 'DentScape Academia for Dental Education & Research',
    date: 'June 7, 2024',
    category: 'cosmetic-endo',
    categoryLabel: 'Endodontics',
    image: certDentscapeEndo,
    alt: 'DentScape Certificate of Completion in Rotary Endodontics Simplified for Dr. B.M. Rafiqul Hasan Mehedi',
  },
  {
    id: 'osstem-meeting-2023',
    title: 'OSSTEM Meeting Bangladesh — Clinical Implant Symposium',
    issuer: 'OSSTEM Bangladesh Ltd. · Radisson Blu Dhaka',
    date: 'October 6, 2023',
    category: 'implantology',
    categoryLabel: 'Implantology',
    image: certOsstemMeeting,
    alt: 'OSSTEM Meeting Dhaka Certificate of Attendance awarded to Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'osstem-aic-2023',
    title: 'Sinus Bone Grafting & Dental Implantation (Hands-On Course)',
    issuer: 'OSSTEM AIC Implant Research & Education Center',
    date: 'January 23, 2023',
    category: 'implantology',
    categoryLabel: 'Implantology',
    image: certOsstemSeminar,
    alt: 'OSSTEM AIC Certificate of Completion on Sinus Bone Grafting and Implantation for Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'nobel-biocare-2016',
    title: 'International Seminar on Getting Started With Dental Implantology',
    issuer: 'Nobel Biocare & UniHealth · BSMMU Auditorium, Dhaka',
    date: 'May 26, 2016',
    category: 'implantology',
    categoryLabel: 'Implantology',
    image: certNobelAttendance,
    alt: 'Nobel Biocare Certificate of Attendance in Dental Implantology at BSMMU Dhaka',
  },
  {
    id: 'iadert-2015',
    title: 'Dental Education, Research & Clinical Training Program',
    issuer: 'IADERT · Dhaka Central International Medical College & Hospital',
    date: 'May 15, 2015',
    category: 'academic-research',
    categoryLabel: 'Research & Training',
    image: certIadertResearch,
    alt: 'IADERT Certificate of Participation awarded to Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'badi-micd-2014',
    title: 'Minimally Invasive Cosmetic Dentistry (MICD) Hands-On Course',
    issuer: 'Bangladesh Academy of Dentistry International (BADI)',
    date: 'January 10, 2014',
    category: 'cosmetic-endo',
    categoryLabel: 'Cosmetic Dentistry',
    image: certBadiMicd,
    alt: 'BADI Hands-On Course Certificate in Minimally Invasive Cosmetic Dentistry (MICD)',
  },
  {
    id: 'bsmmu-prosthodontics-2013',
    title: 'Honorary Medical Officer — Department of Prosthodontics',
    issuer: 'Bangabandhu Sheikh Mujib Medical University (BSMMU) Hospital',
    date: 'July 2013 – Dec 2013',
    category: 'residency',
    categoryLabel: 'Hospital Residency',
    image: certBsmmuProstho,
    alt: 'BSMMU Hospital Department of Prosthodontics Clinical Training Certificate for Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'bsmmu-oms-2013',
    title: 'Honorary Medical Officer — Oral & Maxillofacial Surgery',
    issuer: 'Bangabandhu Sheikh Mujib Medical University (BSMMU) Hospital',
    date: 'Jan 2013 – June 2013',
    category: 'residency',
    categoryLabel: 'Hospital Residency',
    image: certBsmmuOms,
    alt: 'BSMMU Hospital Department of Oral and Maxillofacial Surgery Certificate for Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'badi-congress-2013',
    title: '3rd National Congress & International Dental Seminar',
    issuer: 'Bangladesh Academy of Dentistry International (BADI)',
    date: 'January 25–26, 2013',
    category: 'academic-research',
    categoryLabel: 'National Congress',
    image: certBadiCongress,
    alt: '3rd National Congress International Dental Seminar Certificate awarded to Dr. B.M. Rafiqul Hasan',
  },
  {
    id: 'sapporo-bds-2011',
    title: 'Bachelor of Dental Surgery (B.D.S.) — University of Dhaka',
    issuer: 'Sapporo Dental College & Hospital, Uttara, Dhaka',
    date: 'Admitted 2007 · Passed Aug 2011',
    category: 'academic-research',
    categoryLabel: 'Academic Degree',
    image: certSapporoBds,
    alt: 'Sapporo Dental College and Hospital BDS Completion Certificate for B.M. Rafiqul Hasan',
  },
];

const CATEGORIES: { id: CertCategory; label: string }[] = [
  { id: 'all', label: `All (${CERTIFICATES.length})` },
  { id: 'implantology', label: 'Implantology (4)' },
  { id: 'residency', label: 'BSMMU Residency (2)' },
  { id: 'cosmetic-endo', label: 'Endodontics & Cosmetic (2)' },
  { id: 'academic-research', label: 'Academic & Research (3)' },
];

export default function CertifiedGallery({ id = 'certified-gallery' }: { id?: string }) {
  const [activeCategory, setActiveCategory] = useState<CertCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    activeCategory === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const nextCert = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

  const prevCert = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextCert();
      if (e.key === 'ArrowLeft') prevCert();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, closeLightbox, nextCert, prevCert]);

  return (
    <section className="cert-section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="cert-container">
        <div className="cert-header">
          <div className="cert-kicker">
            <ShieldCheck size={14} />
            <span>Verified Clinical Credentials · BMDC Reg. 5169</span>
          </div>
          <h2 id={`${id}-heading`} className="cert-title">
            Certified Training &amp;{' '}
            <span className="cert-title-accent">Clinical Accreditation Gallery</span>
          </h2>
          <p className="cert-subtitle">
            Official hospital residencies (BSMMU), international dental implantology certifications
            (OSSTEM, Nobel Biocare), rotary endodontics, and academic degrees of Chief Consultant{' '}
            <strong>Dr. B.M. Rafiqul Hasan Mehedi</strong>. Click any certificate to inspect full
            details.
          </p>

          <div className="cert-tabs" role="tablist" aria-label="Filter certificates by specialty">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`cert-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIdx(null);
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="cert-grid">
          {filtered.map((cert, idx) => (
            <div
              key={cert.id}
              className="cert-card"
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIdx(idx)}
              onKeyDown={(e) => e.key === 'Enter' && setLightboxIdx(idx)}
              aria-label={`Inspect ${cert.title}`}
            >
              <div className="cert-frame">
                <Image
                  src={cert.image}
                  alt={cert.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="cert-img"
                />
                <span className="cert-cat-badge">{cert.categoryLabel}</span>
                <span className="cert-zoom-cue">
                  <ZoomIn size={14} />
                  <span>View Certificate</span>
                </span>
              </div>

              <div className="cert-body">
                <div className="cert-meta-date">
                  <Calendar size={12} />
                  <span>{cert.date}</span>
                </div>
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-issuer">
                  <Award size={13} className="cert-issuer-icon" />
                  <span>{cert.issuer}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          className="cert-lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title}
        >
          <div className="cert-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-lb-close"
              onClick={closeLightbox}
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="cert-lb-nav prev"
              onClick={prevCert}
              aria-label="Previous certificate"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="cert-lb-image-wrap">
              <Image
                src={filtered[lightboxIdx].image}
                alt={filtered[lightboxIdx].alt}
                fill
                sizes="90vw"
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>

            <button
              type="button"
              className="cert-lb-nav next"
              onClick={nextCert}
              aria-label="Next certificate"
            >
              <ChevronRight size={22} />
            </button>

            <div className="cert-lb-caption">
              <span className="cert-lb-tag">
                {filtered[lightboxIdx].categoryLabel} · {filtered[lightboxIdx].date}
              </span>
              <h4>{filtered[lightboxIdx].title}</h4>
              <p>{filtered[lightboxIdx].issuer}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
