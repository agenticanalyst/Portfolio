import fs from "node:fs";
import path from "node:path";
import { profileData } from "@/content/profile";

export interface ResumeStatus {
  available: boolean;
  path: string;
  sizeLabel: string | null;
  lastUpdated: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function getResumeStatus(): ResumeStatus {
  const filePath = path.join(
    process.cwd(),
    "public",
    "resume",
    "Saurabh_Sen_Resume.pdf"
  );

  try {
    if (!fs.existsSync(filePath)) {
      return {
        available: false,
        path: profileData.resume.path,
        sizeLabel: null,
        lastUpdated: profileData.resume.lastUpdated,
      };
    }

    const stats = fs.statSync(filePath);
    if (!stats.isFile() || stats.size === 0) {
      return {
        available: false,
        path: profileData.resume.path,
        sizeLabel: null,
        lastUpdated: profileData.resume.lastUpdated,
      };
    }

    return {
      available: true,
      path: profileData.resume.path,
      sizeLabel: formatBytes(stats.size),
      lastUpdated: profileData.resume.lastUpdated,
    };
  } catch {
    return {
      available: false,
      path: profileData.resume.path,
      sizeLabel: null,
      lastUpdated: profileData.resume.lastUpdated,
    };
  }
}

export function hasProfilePhoto(): boolean {
  const imgPath = path.join(process.cwd(), "public", "images", "profile.jpg");
  try {
    return fs.existsSync(imgPath) && fs.statSync(imgPath).size > 0;
  } catch {
    return false;
  }
}
