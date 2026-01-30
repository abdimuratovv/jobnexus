export enum JobType {
  FULL_TIME = "Full Time",
  PART_TIME = "Part Time",
  CONTRACT = "Contract",
  REMOTE = "Remote"
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  location: string;
  description: string;
  website: string;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string; // Denormalized for ease
  companyLogo: string;
  location: string;
  type: JobType;
  salaryRange: string;
  postedAt: string;
  description: string;
  requirements: string[];
  tags: string[];
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
  dateApplied: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'alert';
}

export type ViewState = 
  | 'HOME' 
  | 'JOBS' 
  | 'JOB_DETAIL' 
  | 'DASHBOARD_CANDIDATE' 
  | 'DASHBOARD_EMPLOYER' 
  | 'DASHBOARD_ADMIN'
  | 'HELP_CENTER';