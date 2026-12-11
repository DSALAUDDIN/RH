import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo/metadata';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbs } from '@/lib/seo/schema';
import CertifiedGallery from '@/components/CertifiedGallery';
import BranchCTA from '@/components/branch/BranchCTA';

export const metadata: Metadata = pageMeta({
  title: 'Clinical Certifications & Credentials · Dr. B.M. Rafiqul Hasan | RH Dental Care',
  description:
    'Verified clinical certifications, BSMMU hospital residencies, OSSTEM & Nobel Biocare implantology credentials, and dental degrees of Dr. B.M. Rafiqul Hasan Mehedi (BMDC 5169).',
  path: '/certifications',
});

export default function CertificationsPage() {
  return (
    <main style={{ background: '#020713', minHeight: '100vh', paddingTop: '72px' }}>
      <JsonLd
        nodes={[
          breadcrumbs(
            { name: 'About', path: '/about' },
            { name: 'Certifications', path: '/certifications' },
          ),
        ]}
      />
      <CertifiedGallery />
      <section
        style={{
          padding: '3rem 1.25rem 5rem',
          textAlign: 'center',
          maxWidth: '720px',
          margin: '0 auto',
        }}
      >
        <h2
          style={{
            color: '#ffffff',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            fontWeight: 800,
            marginBottom: '0.75rem',
          }}
        >
          Consult With Our Certified Clinical Team
        </h2>
        <p style={{ color: '#94a3b8', marginBottom: '1.75rem', lineHeight: 1.65 }}>
          Book an appointment at our Banani Road 11 private suite or Banasree Block C flagship
          hospital.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <BranchCTA action="book" variant="primary" className="rh-btn rh-btn-primary">
            Request an Appointment
          </BranchCTA>
          <BranchCTA action="whatsapp" variant="ghost" className="rh-btn rh-btn-ghost">
            WhatsApp Clinic
          </BranchCTA>
        </div>
      </section>
    </main>
  );
}
