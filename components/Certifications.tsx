import { certificationsData } from "@/content/certifications";
import { CertificationCard } from "./CertificationCard";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  const verifiedCerts = certificationsData.filter(
    (item) =>
      item.verified &&
      !item.title.toUpperCase().includes("TODO") &&
      !item.issuer.toUpperCase().includes("TODO")
  );
  if (verifiedCerts.length === 0) return null;

  return (
    <Section id="certifications" className="bg-surface">
      <SectionHeading
        eyebrow="06 / Certifications"
        title="Certifications and Job Simulations"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {verifiedCerts.map((cert) => (
          <CertificationCard key={cert.id} certification={cert} />
        ))}
      </div>
    </Section>
  );
}
