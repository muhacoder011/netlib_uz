import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Initialize Gemini
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.post("/api/ai/analyze-results", async (req, res) => {
    try {
      const { results, userName, subject } = req.body;

      const universityData = `
🇺🇸 AQSh Universitetlari (Ivy League & Top Tech)
1. Harvard University: IELTS 7.5+, SAT 1500–1580, GPA 4.0, Qabul: 3.4%. Yo'nalishlar: Iqtisodiyot, CS, Siyosatshunoslik, Biologiya.
2. Stanford University: IELTS 7.5+, SAT 1500–1570, GPA 3.95+, Qabul: 3.9%. Yo'nalishlar: CS, Muhandislik, Startap, Data Science.
3. MIT: IELTS 7.5+, SAT 1520–1580 (Matematika 800), GPA 4.0, Qabul: 4%. Yo'nalishlar: Sun'iy intellekt, Aerospace, Fizika, Matematika.
4. Caltech: IELTS 7.5+, SAT Test-Blind, GPA 4.0, Qabul: 4%. Yo'nalishlar: Fizika, Kimyo muhandisligi, CS.
5. Yale University: IELTS 7.5+, SAT 1480–1560, GPA 3.95+, Qabul: 4.5%. Yo'nalishlar: Tarix, Siyosat, Iqtisodiyot, San'at.
6. Columbia University: IELTS 7.5+, SAT 1490–1560, GPA 3.9+, Qabul: 4%. Yo'nalishlar: Moliya, Biznes, Neyrobiologiya, CS.
7. Princeton University: IELTS 7.5+, SAT 1500–1560, GPA 3.95+, Qabul: 4.4%. Yo'nalishlar: Matematika, Jamoat siyosati, Comp Eng.

🇬🇧 Buyuk Britaniya
8. University of Oxford: IELTS 7.5 (har biri 7.0+), SAT 1500+, GPA a'lo, Qabul: 14%. Yo'nalishlar: PPE, Tarix, Huquq, Computing.
9. University of Cambridge: IELTS 7.5 (har biri 7.0+), SAT 1500+, GPA a'lo, Qabul: 18%. Yo'nalishlar: Matematika, Tabiiy fanlar, Muhandislik, CS.

🇪🇺 Yevropa
10. Sapienza University (Italiya): IELTS 6.0/6.5, SAT 1200–1300+, GPA 3.0+, Qabul: 40-50%. Yo'nalishlar: Arxeologiya, AI, Robototexnika, Biznes.
11. University of Mannheim (Germaniya): IELTS 6.0-6.5, SAT tavsiya, Qabul: 20-30%. Yo'nalishlar: Biznes, Iqtisodiyot, Data Science.
12. TUM (Germaniya): IELTS 6.5, GPA 3.5+, Qabul: 35%. Yo'nalishlar: Informatika, Avtomobilsozlik, Menejment.
13. ETH Zurich: IELTS 7.0, GPA a'lo, Qabul: 27%. Yo'nalishlar: CS, Kimyo, Qurilish.

🌏 Osiyo va Kanada
14. National University of Singapore (NUS): IELTS 6.5 (Writing 6.5+), SAT 1500+, GPA 3.9+, Qabul: 15%. Yo'nalishlar: Muhandislik, Biznes, CS.
15. University of Toronto (Kanada): IELTS 6.5 (har biri 6.0+), SAT 1350+, GPA 3.7+, Qabul: 43%. Yo'nalishlar: Texnology, Data Science, Tibbiyot, Psixologiya.
`;
      
      const prompt = `Foydalanuvchi ${userName} uchun universitet tahlili.
O'quvchining natijalari: ${JSON.stringify(results)}
Qiziqqan yo'nalishi: ${subject || 'Aniqlanmagan'}

Quyidagi universitetlar ma'lumotlariga asoslanib eng moslarini tavsiya qiling:
${universityData}

Tahlilni o'zbek tilida, professional va rag'batlantiruvchi tarzda tayyorlang.
Fokus:
1. Studentning hozirgi ballari bilan qaysi Top universitetlarga kirish imkoni bor?
2. Tanlagan yo'nalishi (${subject}) bo'yicha eng yaxshi variantlar.
3. Ballarni yaxshilash uchun aniq maslahatlar.`;

      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
      });

      res.json({ analysis: response.text });
    } catch (error: any) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ error: "Analysis failed" });
    }
  });

  app.post("/api/ai/generate-roadmap", async (req, res) => {
    try {
      const { goal, studentName } = req.body;

      const prompt = `Student ${studentName} has the following goal: "${goal}".
Generate a detailed learning roadmap for this student in Uzbek language.
The roadmap should be broken down into:
- 1 Year plan
- 6 Months plan
- 3 Months plan
- 1 Month plan

Format the response clearly using Markdown.`;

      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
      });

      res.json({ roadmap: response.text });
    } catch (error: any) {
      console.error("AI Roadmap Error:", error);
      res.status(500).json({ error: "Roadmap generation failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
