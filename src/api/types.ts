export type SalaryRange = { min: number; max: number };

/** Liste cevabındaki ilan. */
export type JobSummary = {
  id: number;
  title: string;
  company: string;
  city: string;
  workType: string;
  /** YYYY-AA-GG */
  postedAt: string;
  salaryRange: SalaryRange | null;
};

/** Detay cevabındaki ilan. */
export type JobDetail = JobSummary & {
  description: string;
  requirements: string[];
};

export type JobPage = {
  items: JobSummary[];
  page: number;
  pageSize: number;
  totalCount: number;
  hasNext: boolean;
};
