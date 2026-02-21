import type { ApplicantFinancialData, ScoredApplicant } from "./schemas";

type ApplicantRecord = ApplicantFinancialData & {
  id: string;
  createdAt: Date;
};

type ScoredRecord = ScoredApplicant & {
  applicantId: string;
};

const applicants = new Map<string, ApplicantRecord>();
const scoredApplicants = new Map<string, ScoredRecord>();

export const database = {
  applicants: {
    create: (data: ApplicantFinancialData): ApplicantRecord => {
      const id = crypto.randomUUID();
      const record: ApplicantRecord = {
        ...data,
        id,
        createdAt: new Date(),
      };
      applicants.set(id, record);
      return record;
    },

    findById: (id: string): ApplicantRecord | undefined => {
      return applicants.get(id);
    },

    findByEmail: (email: string): ApplicantRecord | undefined => {
      return Array.from(applicants.values()).find(
        (a) => a.email.toLowerCase() === email.toLowerCase()
      );
    },

    list: (): ApplicantRecord[] => {
      return Array.from(applicants.values()).sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
      );
    },

    delete: (id: string): boolean => {
      return applicants.delete(id);
    },
  },

  scoredApplicants: {
    create: (applicantId: string, scored: ScoredApplicant): ScoredRecord => {
      const record: ScoredRecord = {
        ...scored,
        applicantId,
      };
      scoredApplicants.set(applicantId, record);
      return record;
    },

    findByApplicantId: (applicantId: string): ScoredRecord | undefined => {
      return scoredApplicants.get(applicantId);
    },

    list: (): ScoredRecord[] => {
      return Array.from(scoredApplicants.values()).sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
      );
    },
  },
};
