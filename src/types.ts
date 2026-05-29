/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum InstitutionType {
  FEDERAL = "Pública - Federal",
  ESTADUAL = "Pública - Estadual",
  PARTICULAR = "Privada - Comunitária",
}

export interface UniversityCourse {
  id: string;
  name: string;
  university: string;
  universityFullName: string;
  type: InstitutionType;
  city: string;
  state: string;
  cutoffScore: number;
  durationSemesters: number;
  totalSpots: number;
  ranking: string;
  campusName: string;
  description: string;
  isAiFeatured?: boolean;
  aiSuggestion?: string;
  isBookmarked?: boolean;
  // Details fields
  requirements: string[];
  enrollmentFee: string;
  feeExemptionDetails: string;
  dates: {
    inscriptionsStart: string;
    inscriptionsEnd: string;
    firstPhaseDate: string;
    firstPhaseDateIso?: string; // Format: YYYY-MM-DD
    secondPhaseDate: string;
    finalResultDate: string;
  };
  jobSalary: string;
  jobEmployability: string;
  jobResearch: string;
}

export interface SearchFilters {
  searchTerm: string;
  state: string;
  city: string;
  types: InstitutionType[];
  courses: string[];
}

export interface UserSession {
  email: string | null;
  isLoggedIn: boolean;
}

export interface UserAccount {
  name: string;
  email: string;
  password?: string;
  photo: string | null;
  supabaseUid?: string;
}

export interface AIStudyPlan {
  id: string;
  universityId: string;
  universityName: string;
  courseName: string;
  createdAt: string;
  schedule: {
    week: string;
    focus: string;
    topics: string[];
  }[];
  enemTips: string[];
  essayTips: string[];
  generalAdvice: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}
