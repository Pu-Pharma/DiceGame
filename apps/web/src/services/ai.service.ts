import { supabase } from '@/lib/supabase';

export type AIProvider = 'gemini' | 'openai' | 'claude';

export interface AIGenerationRequest {
  type: 'course_structure' | 'lesson_content' | 'quiz' | 'assignment' | 'blog' | 'video_script';
  prompt: string;
  context?: any;
}

export interface AIGenerationResponse {
  id: string;
  output: any;
  model_used: AIProvider;
  tokens_used: number;
}

class AIService {
  private async getBestModel(taskType: string): Promise<AIProvider> {
    // Fast Tasks → Gemini
    // Complex Reasoning → OpenAI
    // Long Content → Claude
    
    switch (taskType) {
      case 'quiz':
      case 'course_structure':
        return 'gemini';
      case 'assignment':
      case 'video_script':
        return 'openai';
      case 'lesson_content':
      case 'blog':
        return 'claude';
      default:
        return 'gemini';
    }
  }

  async generate(request: AIGenerationRequest): Promise<AIGenerationResponse> {
    const model = await this.getBestModel(request.type);
    
    const { data, error } = await supabase.functions.invoke('ai-generate', {
      body: {
        ...request,
        model,
      },
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async generateCourseStructure(topic: string, roadmapUrl?: string) {
    return this.generate({
      type: 'course_structure',
      prompt: `Create a comprehensive course structure for learning ${topic}. Include modules, lessons, and learning objectives.`,
      context: { roadmapUrl },
    });
  }

  async generateLessonContent(topic: string, lessonTitle: string, difficulty: string) {
    return this.generate({
      type: 'lesson_content',
      prompt: `Create detailed lesson content for "${lessonTitle}" about ${topic}. Include theory, examples, and exercises. Difficulty: ${difficulty}`,
    });
  }

  async generateQuiz(lessonTopic: string, questionCount: number = 5) {
    return this.generate({
      type: 'quiz',
      prompt: `Generate ${questionCount} quiz questions about ${lessonTopic}. Include mix of MCQ, true/false, and scenario questions.`,
    });
  }

  async generateAssignment(topic: string, difficulty: 'beginner' | 'intermediate' | 'advanced') {
    return this.generate({
      type: 'assignment',
      prompt: `Create a ${difficulty} level assignment for ${topic}. Include clear requirements and deliverables.`,
    });
  }

  async generateBlogPost(topic: string, keywords: string[]) {
    return this.generate({
      type: 'blog',
      prompt: `Write an SEO-optimized blog post about ${topic}. Target keywords: ${keywords.join(', ')}`,
    });
  }

  async generateVideoScript(lessonTitle: string, duration: 'short' | 'medium' | 'long') {
    return this.generate({
      type: 'video_script',
      prompt: `Create a video script for "${lessonTitle}". Duration: ${duration}. Include hook, explanation, example, summary, and CTA.`,
    });
  }
}

export const aiService = new AIService();
