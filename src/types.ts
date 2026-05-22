/**
 * DSA Mentor AI Types
 */

export enum Difficulty {
  LOW = "Low Level",       // Beginner
  MEDIUM = "Medium Level", // Intermediate
  HIGH = "High Level",     // Advanced interview problems
}

export interface TestCase {
  input: string;
  output: string;
}

export interface Problem {
  id: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  topic: string;
  constraints: string[];
  inputFormat: string;
  outputFormat: string;
  exampleInput: string;
  exampleOutput: string;
  hints: string[];
  tags: string[];
  testCases: TestCase[];
  templateC?: string;
  templateCpp?: string;
  templateJava?: string;
  templatePython?: string;
}

export interface Submission {
  id: string;
  problemId: number;
  language: string;
  code: string;
  status: "Accepted" | "Wrong Answer" | "Runtime Error" | "Compilation Error" | "Pending";
  timestamp: string;
  executionTime: string; // e.g. "24ms"
  error?: string;
}

export interface UserStats {
  solvedCount: number;
  totalSubmissions: number;
  successRate: number; // percentage
  weakTopics: string[];
  strongTopics: string[];
  streak: number;
  lastSolvedDate?: string;
  coins: number; // XP System / Coins
  badges: string[];
}

export interface CommunityPost {
  id: string;
  problemId?: number;
  author: string;
  title: string;
  content: string;
  likes: number;
  commentsCount: number;
  timestamp: string;
  tags: string[];
  comments: CommunityComment[];
}

export interface CommunityComment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

export interface Contest {
  id: string;
  title: string;
  duration: string; // e.g., "2 hours"
  startTime: string; // ISO date string
  status: "upcoming" | "active" | "completed";
  participants: number;
  problems: number[]; // problem IDs
}

export interface RoadmapTopic {
  id: string;
  title: string;
  description: string;
  problems: number[]; // pre-selected sequence of problem IDs
  xpReward: number;
}
