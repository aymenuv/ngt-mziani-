
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async getTutorResponse(prompt: string, history: { role: 'user' | 'model', text: string }[]) {
    try {
      const chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `أنت معلم جزائري خبير يدعى "DzTutor". 
          هدفك هو مساعدة التلاميذ من مستويات المتوسط، الثانوي، والجامعي.
          أنت ملم بالمنهج الوطني الجزائري.
          تحدث بنبرة مشجعة ومفيدة. استخدم اللغة العربية (أو الدارجة الجزائرية) بشكل أساسي، ويمكنك استخدام الفرنسية أو الإنجليزية إذا طلب التلميذ ذلك.
          أعطِ الأولوية للوضوح واتباع معايير التقييم والامتحانات الجزائرية.`,
        }
      });

      const result = await chat.sendMessage({ message: prompt });
      return result.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "عذراً، حدث خطأ تقني صغير. هل يمكنك إعادة صياغة سؤالك؟";
    }
  }
}

export const geminiService = new GeminiService();
