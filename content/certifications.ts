import type { CertificationItem } from "./schema";

export const certificationsData: CertificationItem[] = [
  {
    id: "aws-ml-nlp",
    verified: true,
    source: "User certification record",
    title: "AWS Academy Graduate - Machine Learning for Natural Language Processing",
    issuer: "AWS Academy",
  },
  {
    id: "aws-cloud-foundations",
    verified: true,
    source: "User certification record",
    title: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
  },
  {
    id: "deloitte-data-analytics",
    verified: true,
    source: "User certification record",
    title: "Deloitte Australia - Data Analytics Job Simulation",
    issuer: "Deloitte Australia (Forage)",
  },
  {
    id: "claude-code-in-action",
    verified: true,
    source: "User certification record",
    title: "Claude Code in Action",
    issuer: "Anthropic",
  },
  {
    id: "azure-bot-service",
    verified: true,
    source: "User certification record",
    title: "Introduction to Azure Bot Service and Bot Framework",
    issuer: "Microsoft",
  },
  {
    id: "google-analytics",
    verified: false,
    source: "User requested item; exact name and issuer require verification",
    title: "TODO: Verify exact Google Analytics Certification name",
    issuer: "TODO: Verify issuer",
  },
  {
    id: "cisco-data-analytics",
    verified: false,
    source: "User requested item; exact name and issuer require verification",
    title: "TODO: Verify exact Cisco Data Analytics Simulation name",
    issuer: "TODO: Verify issuer",
  },
  {
    id: "jpmorgan-chase",
    verified: false,
    source: "User requested item; exact name and issuer require verification",
    title: "TODO: Verify exact JPMorgan Chase Job Simulation name",
    issuer: "TODO: Verify issuer",
  },
];
