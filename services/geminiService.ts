
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedContent, QuestionType, MethodologyExample, QuizQuestion, Article, BeginnerTrainingData } from '../types';
// Fix: Import MOCK_METHODOLOGY_EXAMPLES to resolve reference error.
import { QUESTION_TYPES_ORDER, MOCK_METHODOLOGY_EXAMPLES } from '../constants';

// IMPORTANT: This service is designed to work with a live Gemini API key.
// For the purpose of this generated app, it is mocked in App.tsx.
// To use the live service, provide an API key in your environment variables (`process.env.API_KEY`)
// and switch the implementation in App.tsx.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Helper function to create a structured JSON generation prompt
const createJsonPrompt = <T,>(context: string, instructions: string, schema: any): string => {
  return `
    Contexto: ${context}

    Instruções: ${instructions}

    Responda estritamente no formato JSON a seguir. Não inclua nenhum texto explicativo ou formatação de markdown.

    Esquema JSON:
    ${JSON.stringify(schema, null, 2)}
  `;
};


export const generateEducationalContent = async (base64Image: string): Promise<GeneratedContent> => {
  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image,
      },
    };
    const textPart = {
        text: `
        请对这张图片进行OCR识别。图片包含一篇完整的中文阅读理解文章。
        请遵循以下规则：
        1.  完整提取文章的标题和所有段落。
        2.  保持原文的段落结构。
        3.  以JSON格式返回，包含一个 'title' 字段和一个 'paragraphs' 字段（字符串数组）。
        例如: { "title": "文章标题", "paragraphs": ["段落一的内容。", "段落二的内容。"] }
        `,
    };
    
    // Step 1: OCR to extract article text
    const ocrResponse = await ai.models.generateContent({
        model: 'gemini-1.5-flash-latest',
        contents: [{ parts: [imagePart, textPart] }],
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    paragraphs: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                    }
                }
            }
        }
    });

    const articleText = ocrResponse.text;
    const article: Article = JSON.parse(articleText);
    const fullText = `${article.title}\n\n${article.paragraphs.join('\n\n')}`;

    // Step 2: Generate all other content in a single, structured call
    const generationPrompt = `
      基于以下中文阅读文章，为学生生成一套完整的学习材料。

      文章全文:
      ---
      ${fullText}
      ---

      请严格按照以下JSON结构生成内容，不要添加任何额外的解释或markdown格式。
    `;
    
    const contentGenerationResponse = await ai.models.generateContent({
        model: 'gemini-1.5-pro-latest',
        contents: [{ parts: [{ text: generationPrompt }] }],
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    beginnerTraining: {
                        type: Type.OBJECT,
                        properties: {
                            paragraph: { type: Type.STRING, description: "从文章中选取一个最具代表性的描写性段落。" },
                            clues: { type: Type.ARRAY, items: { type: Type.STRING }, description: "从该段落中提取3-5个关键线索词或短语。" }
                        }
                    },
                    methodologyExamples: {
                        type: Type.ARRAY,
                        description: `为所有10种题型各生成一个教学案例。题型顺序必须是: ${QUESTION_TYPES_ORDER.join(', ')}`,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                type: { type: Type.STRING, enum: QUESTION_TYPES_ORDER },
                                exampleQuestion: { type: Type.STRING, description: "与文章内容紧密相关的例题。" },
                                modelAnswer: { type: Type.STRING, description: "详细的答题示范。" }
                            }
                        }
                    },
                    quizQuestions: {
                        type: Type.ARRAY,
                        description: `围绕文章设计10道测验题，严格对应10种题型，每种一道。顺序必须是: ${QUESTION_TYPES_ORDER.join(', ')}`,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                type: { type: Type.STRING, enum: QUESTION_TYPES_ORDER },
                                question: { type: Type.STRING },
                                options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "如果是选择题，提供4个选项。否则，此字段可省略。" },
                                answer: { type: Type.STRING, description: "正确答案。" },
                                analysis: { type: Type.STRING, description: "简明的解题思路分析。" }
                            }
                        }
                    }
                }
            }
        }
    });
    
    const parsedContent = JSON.parse(contentGenerationResponse.text);

    // Combine generated data with static templates
    const finalMethodologyExamples = parsedContent.methodologyExamples.map((genExample: any, index: number) => ({
      ...MOCK_METHODOLOGY_EXAMPLES[index], // Using mock for core points and templates
      ...genExample,
    }));

    return {
      article: article,
      beginnerTraining: parsedContent.beginnerTraining,
      methodologyExamples: finalMethodologyExamples,
      quizQuestions: parsedContent.quizQuestions,
    };

  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }
    // 提供更详细的错误信息
    let errorMessage = "Failed to generate educational content. ";
    if (error instanceof Error) {
      errorMessage += error.message;
    } else {
      errorMessage += "Please check the API key and try again.";
    }
    throw new Error(errorMessage);
  }
};
