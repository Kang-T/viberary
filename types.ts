
export enum SchoolLevel {
  ALL = '전체 학교급',
  KINDERGARTEN = '유치원',
  ELEMENTARY = '초등학교',
  MIDDLE = '중학교',
  HIGH = '고등학교'
}

export type AppType = 'CODE' | 'URL' | 'GITHUB';

export interface HtmlSnippet {
  id: string;
  appType: AppType; // 앱 타입 (코드, URL, 깃허브)
  externalUrl?: string; // 외부 링크 (URL, GitHub)
  title: string;
  description: string; // 한 줄 설명
  prompt: string;      // 핵심 프롬프트
  code: string;        // 소스 코드
  level: SchoolLevel;
  grade: string;
  category: string;    // 과목
  aiTool: string;      // 사용한 AI 툴
  teacherName: string;
  createdAt: number;
  tags: string[];
  viewCount: number;
}

export interface GeminiAnalysis {
  summary: string;
  suggestedTags: string[];
  suggestedSubject: string;
}
