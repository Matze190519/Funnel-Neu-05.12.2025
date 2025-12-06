export interface Lead {
  name: string;
  email: string;
  phone: string;
  interest: string;
  marketingConsent: boolean;
}

export enum SubmissionStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface AuditResponse {
  score: number;
  critique: string;
  improvements: string[];
}