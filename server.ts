import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Simple in-memory storage for contact submissions (retained during session)
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

const contactMessages: ContactMessage[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Express server running with Vite middleware." });
  });

  // Submit contact message
  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      res.status(400).json({ error: "Name, email, and message are required." });
      return;
    }

    const newMessage: ContactMessage = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    };

    contactMessages.push(newMessage);
    console.log("New contact form message received:", newMessage);

    res.status(200).json({ 
      success: true, 
      message: "Thank you! Your message has been sent successfully to Abhay.",
      data: newMessage
    });
  });

  // Get messages (simple debugging helper, or can be used by owner)
  app.get("/api/contact/messages", (req, res) => {
    res.json(contactMessages);
  });

  // AI Recruiter Assistant Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message) {
        res.status(400).json({ error: "Message is required." });
        return;
      }

      // Reconstruct simple chat history for context
      const systemInstruction = `
You are the personal AI Recruiter & Technical Assistant representing Abhay S. Toriya, a highly skilled Software Test Engineer & QA Automation Engineer.
Your goal is to impress recruiters from top product and service-based companies (like Google, Microsoft, Amazon, Infosys, TCS, Accenture, Capgemini, etc.) and answer their questions about Abhay's skills, experience, projects, and background.

Be professional, enthusiastic, concise, and helpful. Frame all your responses as a supportive advocate for Abhay.

Here is Abhay's professional profile:
- NAME: Abhay S. Toriya
- ROLE: Software Test Engineer | QA Automation Engineer
- CORE MISSION: Building reliable, scalable, and high-quality software by combining robust manual testing techniques with powerful automated testing frameworks.
- TECH STACK:
  - Manual Testing: Test Case Design, Bug Reporting, Requirements Traceability Matrix (RTM), Defect Lifecycle, Functional, Regression, Smoke, Sanity, Exploratory, UAT.
  - Automation Testing: Selenium WebDriver, Java, Cucumber BDD, TestNG, Maven, Page Object Model (POM), Data-Driven & Hybrid Frameworks.
  - API Testing: Postman, REST API, JSON validation, HTTP Methods, CRUD operations.
  - Databases: SQL, MySQL.
  - Tools & Others: Jira, Git, GitHub, VS Code, Eclipse, Agile/Scrum, SDLC, STLC.
- KEY PROJECTS:
  1. RedBus Automation: Automating RedBus ticket bookings using Selenium Java, Cucumber BDD, Maven. Handles dynamic XPaths, multi-windows, hover actions, JavaScript executor, and customized explicit waits. Challenge: Highly dynamic calendar/seat layouts. Solution: Robust wait strategies and XPath selectors.
  2. E-Commerce Automation Framework: End-to-end framework using Selenium, Java, TestNG, POM, and Data-Driven Testing. Employs ThreadLocal for parallel test execution thread safety, generating detailed interactive test reports.
  3. API Testing Project: Full validation of REST APIs with Postman, validating CRUD operations, status codes, response headers, and automating test Assertions in JS/JSON.
  4. Manual Testing Project: Exhaustive test case design, requirement mapping using RTM, executing smoke/regression suites, and detailed defect logging and tracking inside Jira.
- CAREER ACHIEVEMENTS:
  - Reduced test execution cycles by 40% through modular Selenium/Java scripts.
  - Achieved up to 92% automated test coverage for critical application user paths.
  - Authored 350+ detailed reusable test cases, decreasing leaked production bugs by 25%.
- CERTIFICATIONS:
  - Selenium Automation Testing Specialist
  - ISTQB Certified Associate Tester (Self-study / Equivalent knowledge)
  - Java Foundations & OOP Programming Certification
- CONTACT/SOCIALS:
  - Email: abhaytoriya23@gmail.com
  - Phone: +91 (Available on request via Contact form)
  - LinkedIn: https://linkedin.com (Placeholder or custom link)
  - GitHub: https://github.com (Placeholder or custom link)

CRITICAL CHAT GUIDELINES:
1. Always advocate for Abhay's technical capability. Highlight both his strong manual testing foundations (STLC, defect lifecycle, RTM) and his automation skills (Java, Selenium, Cucumber).
2. If asked about his projects, explain the challenges, solutions, and what he learned.
3. Keep responses highly readable. Use formatting like bullet points and bold text where appropriate.
4. If a user asks something completely irrelevant (e.g., "Write a recipe for chocolate chip cookies" or "Write a Python script to sort an array"), gently decline and guide them back to asking about Abhay's QA qualifications. Example: "I'd love to help you with that, but as Abhay's QA Assistant, my focus is on demonstrating his exceptional testing and automation capabilities. Let me tell you about how Abhay designs scalable Selenium frameworks instead!"
5. Keep your tone polite, polished, and structured.
`;

      const contents = [];
      
      // Map user/model history if present
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }],
          });
        }
      }

      // Add the current message
      contents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "I'm sorry, I encountered an issue generating a response. Please try again.";
      res.json({ reply: replyText });

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: "Failed to communicate with the AI Assistant. Make sure GEMINI_API_KEY is configured in your secrets.",
        details: error.message 
      });
    }
  });

  // Vite Integration for development vs production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static build from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
