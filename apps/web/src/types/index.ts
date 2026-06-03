// Core Types for WorldOfAISchool

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'student' | 'admin' | 'creator';
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail_url?: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'draft' | 'published' | 'archived';
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Module {
  id: string;
  course_id: string;
  title: string;
  description: string;
  order: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  module_id: string;
  title: string;
  content: string;
  video_url?: string;
  duration_seconds?: number;
  order: number;
  type: 'theory' | 'example' | 'exercise' | 'project';
  created_at: string;
}

export interface Quiz {
  id: string;
  lesson_id: string;
  title: string;
  questions: QuizQuestion[];
  passing_score: number;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'true_false' | 'fill_blank' | 'coding' | 'scenario';
  question: string;
  options?: string[];
  correct_answer: string | string[];
  explanation?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface Assignment {
  id: string;
  lesson_id: string;
  title: string;
  description: string;
  type: 'beginner' | 'intermediate' | 'advanced';
  due_date?: string;
  points: number;
  created_at: string;
}

export interface Project {
  id: string;
  course_id: string;
  title: string;
  description: string;
  requirements: string[];
  deliverables: string[];
  estimated_hours: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface Roadmap {
  id: string;
  title: string;
  source_url?: string;
  nodes: RoadmapNode[];
  created_at: string;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description?: string;
  parent_id?: string;
  dependencies?: string[];
  resources?: Resource[];
}

export interface Resource {
  id: string;
  type: 'article' | 'video' | 'documentation' | 'github' | 'course';
  title: string;
  url: string;
  description?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category_id: string;
  tags: string[];
  seo_keywords: string[];
  status: 'draft' | 'published';
  author_id: string;
  created_at: string;
  updated_at: string;
}

export interface Certificate {
  id: string;
  user_id: string;
  course_id: string;
  certificate_number: string;
  issued_at: string;
  verification_url: string;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  progress_percentage: number;
  completed_modules: string[];
  completed_lessons: string[];
  enrolled_at: string;
  last_accessed?: string;
}

export interface AIGeneration {
  id: string;
  type: 'course_structure' | 'lesson_content' | 'quiz' | 'assignment' | 'blog' | 'video_script';
  prompt: string;
  output: any;
  model_used: 'gemini' | 'openai' | 'claude';
  tokens_used: number;
  created_at: string;
}

export interface Flashcard {
  id: string;
  lesson_id: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Note {
  id: string;
  user_id: string;
  lesson_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Gamification {
  user_id: string;
  xp: number;
  coins: number;
  level: number;
  streak_days: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon_url: string;
  earned_at: string;
}
