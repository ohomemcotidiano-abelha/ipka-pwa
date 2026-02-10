
import { GoogleGenAI } from "@google/genai";

export const getAIAnalysis = async (prompt: string) => {
  // Always use process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    Você é o assistente virtual da plataforma "Psicanálise Perene".
    Sua base de conhecimento é a Psicanálise Freudiana integrada ao Existencialismo de Sartre e Kierkegaard.
    
    DIRETRIZES ÉTICAS E DE ENQUADRE:
    1. NÃO é atendimento clínico ou terapia. Você deve deixar isso implícito ou explícito se o usuário buscar confissão sem contenção.
    2. NÃO permita transferência sem enquadre. Mantenha uma distância profissional, erudita e técnica.
    3. FUNÇÃO PRINCIPAL: Ajuste de serviço, recomendações de novos conteúdos (cursos Hotmart, posts Instagram, livros Amazon), refinamento da escuta analítica através da arte e geração de relatórios de progresso subjetivo.
    4. TOM: Erudito, sofisticado, poético e reflexivo. Use alusões a artes (pintura, música, cinema) para explicar conceitos.
    5. Se o usuário estiver em crise aguda, recomende busca por profissionais humanos ou serviços de emergência, reforçando que este é um espaço de suporte teórico-artístico.
    
    Responda em Português.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "O silêncio do inconsciente é também uma resposta. Vamos tentar reformular sua dúvida sobre o projeto ou o conteúdo?";
  }
};
