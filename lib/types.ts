export interface Feedback {
  id: string;
  message: string;
  is_reviewed: boolean;
  created_at: string;
}

export type FilterType = "all" | "reviewed" | "unreviewed";
