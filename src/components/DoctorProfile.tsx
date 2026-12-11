import Image from 'next/image';
import Link from 'next/link';
import { BRANCHES } from '@/lib/branches';
import type { Clinician } from '@/lib/doctors';
import BranchCTA from '@/components/branch/BranchCTA';
import CertifiedGallery from '@/components/CertifiedGallery';
import './DoctorProfile.css';

function getProcedureHref(proc: string): string | null {
  const lower = proc.toLowerCase();
  if (lower.includes('implant')) return '/implants';
  if (lower.includes('root canal') || lower.includes('endodontic')) return '/root-canal';
  if (lower.includes('orthodontic') || lower.includes('aligner') || lower.includes('brace'))
    return '/orthodontics';
  if (lower.includes('crown') || lower.includes('zirconia')) return '/zirconia-crown';
  if (lower.includes('veneer') || lower.includes('aesthetic') || lower.includes('smile design'))
    return '/zirconia-veneers';
  if (lower.includes('child') || lower.includes('paediatric') || lower.includes('pediatric'))
    return '/kids-care';
  if (lower.includes('surgery') || lower.includes('extraction') || lower.includes('exodontia'))
    return '/dental-surgery';
  if (lower.includes('imaging') || lower.includes('cbct') || lower.includes('3d'))
    return '/digital-dentistry';
  return null;
}

/**
 * Shared clinician profile. Renders only sections that have real content — an
 * empty memberships array produces no "Memberships" heading, rather than a
 * heading over filler.
 */
export default function DoctorProfile({ doctor: d }: { doctor: Clinician }) {
  return (
    <article className="dp rh-scope">
      <header className="dp-hero">
        <div className="dp-hero-text">
          <p className="dp-kicker">Specialist Dental Surgeon in Dhaka · RH Dental Care</p>
          <h1 className="dp-name">
            {d.name} <span className="dp-sub-title">· Specialist in Dhaka</span>
          </h1>
          {d.role && <p className="dp-role">{d.role}</p>}

          {d.bmdc && <p className="dp-bmdc">BMDC registration {d.bmdc}</p>}

          {d.qualifications.length > 0 && (
            <ul className="dp-quals">
              {d.qualifications.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          )}

          <div className="dp-actions">
            <BranchCTA action="book" variant="primary" className="rh-btn rh-btn-primary">
              Request an appointment
            </BranchCTA>
          </div>
        </div>

        <div className="dp-portrait">
          <Image
            src={d.image ?? '/rhlogo.jpeg'}
            alt={d.imageAlt ?? d.name}
            width={720}
            height={900}
            priority
            sizes="(max-width: 900px) 60vw, 34vw"
          />
        </div>
      </header>

      {d.bio.length > 0 && (
        <section className="dp-section rh-section" aria-labelledby="dp-about">
          <div className="rh-container">
            <h2 id="dp-about" className="dp-h2">
              About
            </h2>
            {d.bio.map((p, i) => (
              <p key={i} className="dp-body">
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      {d.procedures.length > 0 && (
        <section className="dp-section rh-section" aria-labelledby="dp-proc">
          <div className="rh-container">
            <h2 id="dp-proc" className="dp-h2">
              Procedures
            </h2>
            <ul className="dp-list">
              {d.procedures.map((p) => {
                const href = getProcedureHref(p);
                return (
                  <li key={p}>
                    {href ? (
                      <Link
                        href={href}
                        style={{
                          color: 'inherit',
                          textDecoration: 'underline',
                          textUnderlineOffset: '3px',
                        }}
                      >
                        {p} →
                      </Link>
                    ) : (
                      p
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {(d.training.length > 0 || d.appointments.length > 0) && (
        <section className="dp-section rh-section" aria-labelledby="dp-train">
          <div className="rh-container dp-cols">
            {d.training.length > 0 && (
              <div>
                <h2 id="dp-train" className="dp-h2">
                  Training
                </h2>
                <ul className="dp-list">
                  {d.training.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
            {d.appointments.length > 0 && (
              <div>
                <h2 className="dp-h2">Academic appointments</h2>
                <ul className="dp-list">
                  {d.appointments.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="dp-section rh-section" aria-labelledby="dp-where">
        <div className="rh-container">
          <h2 id="dp-where" className="dp-h2">
            Where {d.name.split(' ').slice(0, 2).join(' ')} sees patients
          </h2>
          <div className="dp-branches">
            {d.postings.map(({ branch: id }) => {
              const b = BRANCHES[id];
              return (
                <div key={id} className="rh-panel dp-branch" data-branch={id}>
                  <h3>{b.shortName}</h3>
                  <p className="dp-branch-tag">{b.tagline}</p>
                  <p className="dp-branch-addr">{b.address}</p>
                  <div className="dp-branch-actions">
                    <BranchCTA action="call" branch={id} className="rh-btn rh-btn-ghost">
                      Call {b.phoneDisplay}
                    </BranchCTA>
                    <Link href={b.href} className="rh-btn rh-btn-ghost">
                      About this branch
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {d.slug === 'dr-hasan' && <CertifiedGallery />}
    </article>
  );
}
