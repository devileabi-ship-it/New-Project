export type UserRole = 'candidate' | 'hr' | 'admin';

export interface UserProfile {
  uid: string;
  email: string | null;
  name: string | null;
  photoURL?: string | null;
  role: UserRole;
  isDisabled: boolean;
}

export type ApplicationStatus = 'pending' | 'reviewed' | 'approved' | 'rejected';

export interface Application {
    id: string;
    candidateId: string;
    candidateName: string;
    jobId: string;
    jobTitle: string;
    company: string;
    status: ApplicationStatus;
    resumeLink?: string;
    appliedAt: string; // ISO date string
}

export interface Job {
    id: string;
    title: string;
    company: string;
    description: string;
    skills: string; // Changed from string[]
    location: string;
    isDisabledFriendly: boolean;
    postedBy?: string; // HR user ID
}


export interface ResumeData {
    personal: {
      name: string;
      title: string;
      email: string;
      phone: string;
      location: string;
      linkedin?: string;
    };
    summary: string;
    experience: {
      title: string;
      company: string;
      location: string;
      dates: string;
      description: string;
    }[];
    education: {
      degree: string;
      school: string;
      dates: string;
    }[];
    skills: string[];
}

export interface ResumeTemplate {
    id: string;
    name: string;
    thumbnailId: string;
    data: ResumeData;
}

export interface MockTestQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}
