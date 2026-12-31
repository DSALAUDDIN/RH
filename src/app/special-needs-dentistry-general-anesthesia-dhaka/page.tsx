'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Heart,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import '../implants/implants.css';
import BranchCTA from '@/components/branch/BranchCTA';
import { BRANCHES } from '@/lib/branches';

export default function SpecialSmilesGAPage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="imp-hero"
        style={{
          background: 'linear-gradient(135deg, #04132b 0%, #0a2540 55%, #062f3f 100%)',
          minHeight: '72vh',
        }}
      >
        <div className="imp-hero-content">
          <Link
            href="/special-child"
            style={{
              color: 'rgba(255,255,255,0.65)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '1rem',
            }}
          >
            Special Child Program <ChevronRight size={12} />{' '}
            <span style={{ color: '#fff' }}>Special Smiles · GA Care (Ages 7+)</span>
          </Link>

          <div className="imp-badge" style={{ background: 'rgba(16,185,129,0.16)', color: '#6ee7b7' }}>
            <Heart size={14} /> RH Special Smiles · Dhaka · Ages 7+
          </div>

          <h1 className="imp-hero-title">
            Dental Care for Children With <span>Special Needs in Dhaka</span>
          </h1>

          <p className="imp-hero-subtitle">
            If your child needs dental treatment but finds the dental chair overwhelming, we can
            help. Start with a consultation in Banani or Banasree to explore gentle chairside care
            and hospital treatment under general anesthesia (GA).
          </p>

          <div className="imp-hero-cta-row">
            <BranchCTA
              action="book"
              service="Special Smiles Consultation"
              className="imp-btn-primary"
            >
              Book a Consultation <ArrowUpRight size={18} />
            </BranchCTA>
            <a href="#ga-safety" className="imp-btn-glass">
              How We Manage GA Safety
            </a>
          </div>
        </div>
      </section>

      {/* Why RH & Ages 7+ */}
      <section className="imp-section imp-section-white">
        <div className="container">
          <div className="imp-section-header">
            <span className="imp-label">
              <Heart size={14} /> Compassionate Planning
            </span>
            <h2 className="imp-title">
              “My child couldn’t finish the last visit.{' '}
              <span className="imp-accent">What can we do now?”</span>
            </h2>
            <p className="imp-subtitle">
              You can start by telling us what happened. Maybe the sound of the suction was too
              much, or your child could only sit still for a few minutes. Knowing that helps us
              plan a visit your child can manage.
            </p>
          </div>

          <div className="imp-types-grid">
            <div className="imp-type-card">
              <div className="imp-type-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                <Building2 size={22} />
              </div>
              <div className="imp-type-title">Why Choose RH Dental Care?</div>
              <p className="imp-type-desc">
                Our team has already treated several children with special healthcare needs under
                GA. We coordinate the dental plan with our two affiliated hospitals:{' '}
                <strong>Bangladesh Multicare Hospital</strong> (West Rampura) and{' '}
                <strong>York Hospital Ltd.</strong> (Banani).
              </p>
            </div>

            <div className="imp-type-card">
              <div className="imp-type-icon" style={{ background: '#d1fae5', color: '#059669' }}>
                <CheckCircle2 size={22} />
              </div>
              <div className="imp-type-title">Focus on Children Aged 7+</div>
              <p className="imp-type-desc">
                By age seven, many children have their first permanent molars alongside baby teeth.
                We look for the source of discomfort, assess which teeth we can save, and help
                protect the new permanent teeth. Age alone does not determine whether GA is
                appropriate.
              </p>
            </div>

            <div className="imp-type-card">
              <div className="imp-type-icon" style={{ background: '#ede9fe', color: '#6366f1' }}>
                <Stethoscope size={22} />
              </div>
              <div className="imp-type-title">Your Dental Team</div>
              <p className="imp-type-desc">
                Led by{' '}
                <Link href="/dr-hasan" style={{ color: '#0284c7', fontWeight: 700 }}>
                  Dr. B. M. Rafiqul Hasan (Mehedi)
                </Link>{' '}
                (Chief Consultant, BMDC 5169) together with our multidisciplinary dental and
                hospital anesthesia teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* First Visit */}
      <section className="imp-section imp-section-alt">
        <div className="container">
          <div className="imp-section-header">
            <span className="imp-label">
              <CheckCircle2 size={14} /> Your First Visit
            </span>
            <h2 className="imp-title">
              Tell Us What Helps Your Child <span className="imp-accent">Feel at Ease</span>
            </h2>
            <p className="imp-subtitle">
              We welcome children with autism, Down syndrome, cerebral palsy, ADHD and other
              developmental, sensory, communication or physical needs. A first visit can begin with
              a conversation, even if your child isn’t ready to open their mouth.
            </p>
          </div>

          <div className="imp-types-grid">
            {[
              {
                title: 'What You’ve Noticed at Home',
                desc: 'Has your child started chewing on one side, waking at night or turning down favorite foods? Tell us when these changes started.',
              },
              {
                title: 'How Your Child Communicates',
                desc: 'Does your child point, use pictures or make a particular sound to ask for a break? A familiar comfort item is always welcome.',
              },
              {
                title: 'Could We Try a Shorter Visit First?',
                desc: 'Seeing instruments beforehand, taking breaks, or splitting treatment into shorter visits makes chairside care possible for many children.',
              },
              {
                title: 'When Is Hospital Care Worth Considering?',
                desc: 'If pain or infection needs prompt attention, several teeth need care, or unexpected movement could cause injury, we may discuss GA along with alternatives.',
              },
            ].map((item, i) => (
              <div key={i} className="imp-type-card">
                <div className="imp-type-title">{item.title}</div>
                <p className="imp-type-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GA Safety */}
      <section id="ga-safety" className="imp-section imp-section-white">
        <div className="container">
          <div className="imp-section-header">
            <span className="imp-label">
              <ShieldCheck size={14} /> General Anesthesia · Hospital Care
            </span>
            <h2 className="imp-title">
              How We Manage <span className="imp-accent">GA Safety</span>
            </h2>
            <p className="imp-subtitle">
              While our dentists treat your child’s teeth, a hospital anesthesiologist manages the
              anesthesia, airway, breathing, oxygen levels, heart rhythm and supervised recovery.
            </p>
          </div>

          <div className="imp-types-grid">
            {[
              {
                title: 'Our Hospital Partners in Dhaka',
                desc: 'Bangladesh Multicare Hospital (West Rampura) and York Hospital Ltd. (Banani) provide the hospital facilities, equipment and anesthesia support.',
              },
              {
                title: 'Before the Procedure',
                desc: 'The anesthesiologist reviews medicines, allergies, breathing or sleep concerns, previous anesthesia and medical conditions. Follow fasting instructions carefully.',
              },
              {
                title: 'One Planned Session',
                desc: 'Often several teeth can be treated in a single planned hospital session — fillings, pediatric crowns, pulpotomy/pulpectomy, extractions or fluoride protection.',
              },
              {
                title: 'Risks & Recovery',
                desc: 'Temporary nausea, sleepiness or a sore throat can occur; serious complications are uncommon but possible. The anesthesiologist reviews individual risks before consent.',
              },
            ].map((item, i) => (
              <div key={i} className="imp-type-card">
                <div className="imp-type-title">{item.title}</div>
                <p className="imp-type-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="imp-cta">
        <div className="container">
          <div className="imp-cta-inner">
            <h2 className="imp-cta-title">Book a Consultation in Banani or Banasree</h2>
            <p className="imp-cta-sub">
              The first visit is a dental consultation. If GA is appropriate, we arrange a separate
              hospital appointment and discuss expected costs before you decide.
            </p>
            <div className="imp-cta-btns">
              <BranchCTA
                action="book"
                service="Special Smiles Consultation"
                className="imp-btn-primary"
              >
                Request Appointment <ArrowUpRight size={18} />
              </BranchCTA>
              <a
                href={`https://wa.me/${BRANCHES.banani.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="imp-btn-glass"
                style={{ color: '#25D366' }}
              >
                <MessageCircle size={16} /> WhatsApp Banani ({BRANCHES.banani.phoneDisplay})
              </a>
              <a
                href={`https://wa.me/${BRANCHES.banasree.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="imp-btn-glass"
                style={{ color: '#25D366' }}
              >
                <Phone size={16} /> Banasree ({BRANCHES.banasree.phoneDisplay})
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
