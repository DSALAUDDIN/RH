// Clinical team data.
//
// Two tiers:
// - Full profile (Dr. Hasan, Dr. Shimia): dedicated page, verified
//   qualifications and BMDC numbers, full Physician schema.
// - Roster entry (everyone else): name, branch and hours only. Emits a minimal
//   Physician node; no unverified titles, specialties or registration numbers.
//
// To promote a roster entry, add BMDC number, degrees, clinical focus and a
// portrait, then move it into DOCTORS.

import type { BranchId } from './branches';

/** Where and when a clinician sits. */
export interface Posting {
  branch: BranchId;
  /** e.g. '9:00 am – 2:00 pm'. Undefined when not specified. */
  hours?: string;
  /** e.g. 'Saturday, Monday, Wednesday'. Undefined when not specified. */
  days?: string;
  /** Not on a fixed rota — attends when a case needs them. */
  onCall?: boolean;
}

export interface Clinician {
  /** Present only for clinicians with their own page. */
  slug?: string;
  name: string;
  /** Name as it should appear in schema and citations. */
  fullName: string;
  postings: Posting[];
  /** null → not published. Never guessed. */
  bmdc: string | null;
  role: string | null;
  qualifications: string[];
  training: string[];
  appointments: string[];
  procedures: string[];
  bio: string[];
  image: string | null;
  imageAlt: string | null;
}

/* Full profiles */

export const DOCTORS: Record<string, Clinician> = {
  'dr-hasan': {
    slug: 'dr-hasan',
    name: 'Dr. B. M. Rafiqul Hasan (Mehedi)',
    fullName: 'Dr. B. M. Rafiqul Hasan (Mehedi)',
    postings: [{ branch: 'banani', hours: '9:00 am – 2:00 pm' }, { branch: 'banasree' }],
    bmdc: '5169',
    role: 'Founder & CEO · Chief Consultant, Oral & Dental Surgery',
    qualifications: [
      'BDS (2011) — Sapporo Dental College, University of Dhaka',
      'PGT (2013) — Oral & Maxillofacial Surgery, Bangabandhu Sheikh Mujib Medical University (BSMMU)',
      'PGT (2013) — Prosthodontics, Bangabandhu Sheikh Mujib Medical University (BSMMU)',
      'MPH (2018) — City University',
    ],
    training: [
      'Advanced implantology training in China, South Korea and India',
      'Digital implantology workflow, from single tooth to full arch — OSSTEM OIC (2024)',
      'Rotary endodontics hands-on training — DentScape Academia (2024)',
      'Sinus bone grafting and dental implantation — OSSTEM AIC (2023)',
      'International seminar on dental implantology — Nobel Biocare (2016)',
    ],
    appointments: [
      'Current Consultant, Lab Aid Dental Clinic, Gulshan Branch, Dhaka',
      'Clinical Lead for GA dental procedures at Bangladesh Multicare Hospital',
      'Academic experience, MH Samorita Medical College & Hospital (Dental Unit, 2014–2026)',
    ],
    procedures: [
      'Founder & CEO and Chief Consultant, RH Dental Care (Banani & Banasree)',
      'Dental implants & computer-guided implant surgery',
      'Full-arch rehabilitation (All-on-4 & All-on-6)',
      'Bone augmentation, PRF & sinus lift',
      'Oral & dentoalveolar surgery',
      'Digital smile design, CAD/CAM prosthodontics & zirconia crowns/veneers',
      'Dental care for children with special healthcare needs (including GA when indicated)',
    ],
    bio: [
      'Dr. B. M. Rafiqul Hasan (Mehedi) is the Founder & CEO and Chief Consultant of RH Dental Care, established in 2014 with centers in Banani and Banasree, Dhaka.',
      'Since graduating in 2011, his clinical focus has centered on dental implantology, computer-guided implant planning (using CBCT obtained through a diagnostic partner), full-mouth rehabilitation, aesthetic and restorative dentistry, and digital smile design.',
      'He currently serves as a Consultant at Lab Aid Dental Clinic (Gulshan Branch), leads dental procedures under general anaesthesia (GA) at Bangladesh Multicare Hospital when clinically indicated, and contributed over a decade to dental education at MH Samorita Medical College & Hospital (Dental Unit, 2014–2026).',
    ],
    image: '/assets/dr_hasan_flyer.jpeg',
    imageAlt:
      'Dr. B. M. Rafiqul Hasan (Mehedi), Founder & CEO and Chief Consultant at RH Dental Care, in a white clinical coat.',
  },

  'dr-shimia': {
    slug: 'dr-shimia',
    name: 'Dr. Shimia Binte Taher',
    fullName: 'Dr. Shimia Binte Taher',
    postings: [
      { branch: 'banani', hours: '4:30 pm – 10:00 pm' },
      { branch: 'banasree', onCall: true },
    ],
    bmdc: '8496',
    role: 'Senior Dental Surgeon · Clinical Team Lead (Banani)',
    qualifications: [
      'BDS — Pioneer Dental College',
      'PGT (Oral & Dental Surgery) — Dhaka Medical College',
    ],
    training: ['International Training in Endodontics — Thailand'],
    appointments: [
      'Clinical Team Lead (Banani) & Cross-Branch Clinical Management (Banani & Banasree)',
      'Teaching experience at MH Samorita Medical College & Hospital (Dental Unit, since 2015), including service as Senior Lecturer',
    ],
    procedures: [
      'Microscope-assisted root canal treatment & rotary endodontics',
      'Conservative dentistry, caries management & tooth-coloured composite fillings',
      'Professional teeth whitening & aesthetic dentistry',
      'Veneers, crowns, bridges & dentures',
      'Routine & surgical extractions and minor oral surgery',
      'Gentle dental care for anxious patients',
    ],
    bio: [
      'Dr. Shimia Binte Taher is a Senior Dental Surgeon at RH Dental Care in Dhaka and the Clinical Team Lead at its Banani branch, while also helping coordinate daily clinical operations across Banani and Banasree.',
      'She earned her BDS from Pioneer Dental College, completed postgraduate training (PGT) in Oral & Dental Surgery at Dhaka Medical College, and pursued further international training in endodontics in Thailand.',
      'Her clinical focus is microscope-assisted root canal treatment, conservative tooth-coloured restorations, and professional teeth whitening. Since 2015, her teaching experience at MH Samorita Medical College & Hospital (Dental Unit), including service as Senior Lecturer, informs how she mentors junior dentists and communicates clearly with patients.',
    ],
    image: '/assets/dr_shimia_flyer.jpeg',
    imageAlt:
      'Dr. Shimia Binte Taher, Senior Dental Surgeon at RH Dental Care, in a white clinical coat.',
  },
};

/* Roster (sourced from clinic flyers; verify BMDC numbers against the register) */

interface RosterInput {
  name: string;
  role: string;
  qualifications: string[];
  bmdc: string | null;
  speciality?: string;
  postings: Posting[];
  image?: string;
}

function rosterEntry(i: RosterInput): Clinician {
  return {
    name: i.name,
    fullName: i.name,
    postings: i.postings,
    bmdc: i.bmdc,
    role: i.role,
    qualifications: i.qualifications,
    training: [],
    appointments: [],
    procedures: i.speciality ? [i.speciality] : [],
    bio: [],
    image: i.image ?? null,
    imageAlt: i.image ? `${i.name}, ${i.role} at RH Dental Care.` : null,
  };
}

const P = '/assets/team';

/** Banasree's afternoon/evening session, as printed on the flyers. */
const BSR = (days: string, hours: string): Posting[] => [{ branch: 'banasree', days, hours }];

export const ROSTER: Clinician[] = [
  rosterEntry({
    name: 'Dr. Mahaesa Tamima',
    role: 'Senior Oral & Dental Surgeon',
    qualifications: ['BDS (DU)', 'PGT (BSMMU)', 'Endodontics (DDC)'],
    bmdc: '9632',
    postings: BSR('Saturday – Wednesday, Friday', '3:30 pm – 10:00 pm'),
    image: `${P}/Tamima.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Nishat Tamanna Alam',
    role: 'Senior Oral & Dental Surgeon',
    qualifications: ['BDS (DU)', 'PGT (DDC)'],
    bmdc: '9245',
    postings: BSR('Saturday – Wednesday', '3:30 pm – 10:00 pm'),
    image: `${P}/Tamanna.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Mansura Panna',
    role: 'Senior Oral & Dental Surgeon',
    qualifications: ['BDS (DU)', 'PGT (DMC)'],
    bmdc: '15054',
    speciality: 'Endodontics',
    postings: BSR('Friday – Tuesday', '5:00 pm – 10:00 pm'),
    image: `${P}/Panna.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Fariha Ferdous',
    role: 'Oral & Dental Surgeon',
    qualifications: ['BDS — Mymensingh Medical College, Dental Unit'],
    bmdc: '14623',
    postings: BSR('Saturday, Sunday, Monday, Wednesday, Friday', '3:30 pm – 9:00 pm'),
    image: `${P}/Fariha.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Umaya Khanam',
    role: 'Oral & Dental Surgeon',
    qualifications: ['BDS (DU)'],
    bmdc: '18104',
    postings: BSR('Saturday, Sunday, Monday, Tuesday, Friday', '4:30 pm – 10:00 pm'),
    image: `${P}/Umaya.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Afzal Chowdhury',
    role: 'Oral & Dental Surgeon',
    qualifications: ['BDS (DU)'],
    bmdc: '18107',
    postings: BSR('Saturday, Sunday, Monday, Wednesday, Friday', '4:30 pm – 10:00 pm'),
    image: `${P}/Afzal.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Nabil Rahaman',
    role: 'Consultant Orthodontist',
    qualifications: ['FCPS', 'BDS'],
    // TODO(content): BMDC number and a clean headshot for Dr. Nabil (initials
    // are rendered until then).
    bmdc: null,
    speciality: 'Orthodontics',
    postings: BSR('Saturday', '3:30 pm – 9:00 pm'),
    image: `${P}/Nabil.jpeg`,
  }),

  rosterEntry({
    name: 'Prof. Dr. Md. Shahidul Islam Shaheen',
    role: 'Clinical Advisor',
    qualifications: ['BDS', 'MS (OMS)', 'FCPS (Surgery)'],
    bmdc: '934',
    speciality: 'Oral & Maxillofacial Surgery',
    postings: [{ branch: 'banasree', onCall: true }],
    image: `${P}/shaheen.png`,
  }),

  // Name and branch only
  rosterEntry({
    name: 'Dr. Tonima',
    role: 'Dental Surgeon',
    qualifications: [],
    bmdc: null,
    postings: [{ branch: 'banasree' }],
  }),
  rosterEntry({
    name: 'Dr. Noton',
    role: 'Dental Surgeon',
    qualifications: [],
    bmdc: null,
    postings: [{ branch: 'banasree' }],
  }),

  // Both branches
  rosterEntry({
    name: 'Dr. Jeamima Tabassum Barsha',
    role: 'Oral & Dental Surgeon',
    qualifications: ['BDS (DU)'],
    bmdc: '14439',
    speciality: 'Clear aligners and orthodontics',
    postings: [
      { branch: 'banasree', days: 'Sunday, Tuesday', hours: '5:00 pm – 10:00 pm' },
      { branch: 'banani' },
    ],
    image: `${P}/Barsha.jpeg`,
  }),

  // Banani
  rosterEntry({
    name: 'Dr. Monisha Haque Hreedy',
    role: 'Oral & Dental Surgeon',
    qualifications: ['BDS (DU)'],
    bmdc: '17168',
    // TODO(content): confirm current branch (flyer says Banasree, roster says Banani).
    postings: [{ branch: 'banani' }],
    image: `${P}/Hreedy.jpeg`,
  }),
  rosterEntry({
    name: 'Dr. Mim',
    role: 'Dental Surgeon',
    qualifications: [],
    bmdc: null,
    postings: [
      { branch: 'banani', days: 'Saturday, Monday, Wednesday', hours: '9:00 am – 2:00 pm' },
    ],
  }),
  rosterEntry({
    name: 'Dr. Nusrat',
    role: 'Dental Surgeon',
    qualifications: [],
    bmdc: null,
    postings: [{ branch: 'banani', hours: '4:30 pm – 10:00 pm' }],
  }),
];

/* Open roster questions are tracked in docs/content-gaps.md. */

/** Everyone, full profiles first. */
export const TEAM: Clinician[] = [...Object.values(DOCTORS), ...ROSTER];

export const DOCTOR_LIST = Object.values(DOCTORS);

export function clinicianSlug(c: Clinician): string {
  return (
    c.slug ??
    c.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  );
}

export function clinicianPath(c: Clinician): string {
  return c.slug ? `/${c.slug}` : `/team/${clinicianSlug(c)}`;
}

export function teamAt(branch: BranchId): Clinician[] {
  return TEAM.filter((c) => c.postings.some((p) => p.branch === branch));
}

/** "9:00 am – 2:00 pm", "Sat, Mon, Wed · 9:00 am – 2:00 pm", "On call", or null. */
export function postingLabel(c: Clinician, branch: BranchId): string | null {
  const p = c.postings.find((x) => x.branch === branch);
  if (!p) return null;
  if (p.onCall) return 'On call';
  if (p.days && p.hours) return `${p.days} · ${p.hours}`;
  return p.hours ?? p.days ?? null;
}

export function initials(name: string): string {
  return name
    .replace(/^Dr\.?\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
