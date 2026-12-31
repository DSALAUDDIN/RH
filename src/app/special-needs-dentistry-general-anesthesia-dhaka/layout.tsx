import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { pageMeta } from '@/lib/seo/metadata';
import {
  breadcrumbs,
  ID,
  medicalProcedureSchema,
  medicalWebPageSchema,
} from '@/lib/seo/schema';

const PATH = '/special-needs-dentistry-general-anesthesia-dhaka';

export const metadata: Metadata = pageMeta({
  title: 'Dental Care Under GA for Children With Special Needs | Dhaka',
  description:
    'RH Dental Care in Dhaka helps families plan dental treatment for children with special needs aged 7+. Book a consultation in Banani or Banasree.',
  path: PATH,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        nodes={[
          medicalProcedureSchema({
            name: 'Dental Care Under General Anesthesia for Children With Special Needs',
            kind: 'TherapeuticProcedure',
            description:
              'Individualized dental care for children aged 7+ with autism, Down syndrome, cerebral palsy, ADHD or sensory needs, with hospital treatment under general anesthesia (GA) coordinated at Bangladesh Multicare Hospital and York Hospital Ltd. when clinically indicated.',
            path: PATH,
            bodyLocation: 'Teeth and oral cavity',
          }),
          medicalWebPageSchema({
            path: PATH,
            name: metadata.title as string,
            description: metadata.description as string,
            about: ID.procedure(PATH),
          }),
          breadcrumbs({
            name: 'Special Smiles (GA Care)',
            path: PATH,
          }),
        ]}
      />
      {children}
    </>
  );
}
