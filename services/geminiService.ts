
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeHtmlCode = async (code: string): Promise<GeminiAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `다음 HTML 코드를 분석해서 선생님들이 이해하기 쉬운 요약(한 문장)과 관련 키워드(태그) 3개, 그리고 가장 적절한 교과목 명칭을 추출해줘:\n\n${code.substring(0, 2000)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: 'A one-sentence summary of what the HTML does.',
            },
            suggestedTags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Three relevant educational or technical tags.',
            },
            suggestedSubject: {
              type: Type.STRING,
              description: 'The most relevant school subject (e.g., 수학, 과학, 정보).',
            }
          },
          required: ["summary", "suggestedTags", "suggestedSubject"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return {
      summary: result.summary || '설명이 생성되지 않았습니다.',
      suggestedTags: result.suggestedTags || [],
      suggestedSubject: result.suggestedSubject || '기타'
    };
  } catch (error) {
    console.error('Error analyzing code:', error);
    return {
      summary: '코드 분석 중 오류가 발생했습니다.',
      suggestedTags: [],
      suggestedSubject: '기타'
    };
  }
};
