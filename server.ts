import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Gemini AI Configuration ---
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // --- Multer Configuration for Image Uploads ---
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
  });

  const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
      if (file.mimetype.startsWith("image/")) {
        cb(null, true);
      } else {
        cb(new Error("Only images are allowed"));
      }
    },
  });

  // --- API Endpoints ---

  // 1. Fix Image Upload Failure
  app.post("/api/upload-image", upload.single("image"), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, error: "No image file provided" });
      }
      res.json({
        success: true,
        message: "Image uploaded successfully",
        file: {
          name: req.file.filename,
          size: req.file.size,
          path: `/uploads/${req.file.filename}`,
        },
      });
    } catch (error) {
      res.status(500).json({ success: false, error: (error as Error).message });
    }
  });

  // Serve uploaded files
  app.use("/uploads", express.static(uploadDir));

  // 2. AI Chatbot Endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;
    
    try {
      const systemPrompt = `You are the PediaBreath Assistant. Your tone is empathetic and expert. You must assist users based on the 12 screening questions and 8 emergency protocols provided in the dashboard. If a user mentions 'Blue lips' or 'Cannot talk', immediately tell them to use the 4x4x4 inhaler rule and call 108. Focus on providing advice based on the provided Asthma Info: Asthma is a chronic respiratory condition that affects the airways of the lungs and makes breathing difficult. In people with asthma, the airways become inflamed, swollen, and narrow, which restricts the normal flow of air in and out of the lungs. This inflammation can also cause the airways to produce excess mucus, further blocking airflow. As a result, individuals with asthma may experience symptoms such as coughing, wheezing, shortness of breath, chest tightness, and difficulty in breathing, especially during physical activity or at night. Although asthma cannot be completely cured, it can be controlled with proper medication, lifestyle changes, and by avoiding known triggers.`;

      const chat = model.startChat({
        history: history || [],
        generationConfig: {
          maxOutputTokens: 500,
        },
      });

      const result = await chat.sendMessage([systemPrompt, message]);
      const response = await result.response;
      res.json({ text: response.text() });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to communicate with PediaBreath AI" });
    }
  });

  // 3. Screening Engine logic
  app.post("/api/screening", (req, res) => {
    const { responses } = req.body; 
    
    let score = 0;
    responses.forEach((val: boolean) => { if (val) score++; });

    const highIntensityIndices = [6, 9]; // Night Awakening, Inhaler Efficacy
    let highIntensityCount = 0;
    highIntensityIndices.forEach(idx => {
      if (responses[idx]) highIntensityCount++;
    });

    let zone = "Green Zone";
    let status = "Stable";

    if (responses[3]) { // Chest Tightness is severe
      zone = "Red Zone";
      status = "Emergency: Seek medical attention immediately.";
    } else if (highIntensityCount > 0 || score > 4) {
      zone = "Yellow Zone";
      status = "Caution: Schedule a specialist appointment.";
    }

    res.json({
      score,
      zone,
      status,
      recommendation: zone === "Red Zone" 
        ? "Follow the 8-step protocol and call Dr. Mahesh Parulekar."
        : zone === "Yellow Zone"
        ? "Monitor symptoms daily and avoid environmental triggers."
        : "Maintain daily prevention routines."
    });
  });

  // 3. Specialist Directory (Kolhapur Focus)
  const doctors = [
    { id: 1, name: "Dr. Mahesh Parulekar", qualification: "MD Pediatrics, DCH", education: "GS Med Mumbai", clinic: "Shishu Hospital", address: "Tarabai Park, Kolhapur", contact: "+91 98220 12345", time: "10 AM - 2 PM" },
    { id: 2, name: "Dr. Sainath Powar", qualification: "MD Pediatrics", education: "KEM Mumbai", clinic: "Powar Children's Clinic", address: "Rajarampuri, Kolhapur", contact: "+91 98220 23456", time: "11 AM - 5 PM" },
    { id: 3, name: "Dr. Sanjeev Kaddu", qualification: "MBBS, MD", education: "BJMC Pune", clinic: "Kaddu Pediatrics", address: "Shahupuri, Kolhapur", contact: "+91 98220 34567", time: "9 AM - 1 PM" },
    { id: 4, name: "Dr. Akash Patil", qualification: "DCH, MD", education: "GMC Kolhapur", clinic: "Patil Child Care", address: "Laxmipuri, Kolhapur", contact: "+91 98220 45678", time: "12 PM - 6 PM" },
    { id: 5, name: "Dr. Aniket Kumbhojkar", qualification: "MD Pediatrics", education: "Sion Hospital", clinic: "Kumbhojkar Clinic", address: "Nagala Park, Kolhapur", contact: "+91 98220 56789", time: "10 AM - 4 PM" },
    { id: 6, name: "Dr. Maheshwari Jadhav", qualification: "MBBS, DNB", education: "NBE New Delhi", clinic: "Jadhav Mother & Child", address: "Rankala Road, Kolhapur", contact: "+91 98220 67890", time: "11 AM - 3 PM" },
    { id: 7, name: "Dr. Manisha Patil", qualification: "MD Pediatrics", education: "GMC Miraj", clinic: "Aastha Clinic", address: "Kasba Bawada, Kolhapur", contact: "+91 98220 78901", time: "9 AM - 12 PM" },
    { id: 8, name: "Dr. Uday Patil", qualification: "MBBS, DCH", education: "CPS Mumbai", clinic: "Patil Pediatric Center", address: "Ichalkaranji road, Kolhapur", contact: "+91 98220 89012", time: "4 PM - 8 PM" },
    { id: 9, name: "Dr. Kiran Gune", qualification: "MD, DCH", education: "GMC Nagpur", clinic: "Gune Clinic", address: "Chandgad, Kolhapur", contact: "+91 98220 90123", time: "10 AM - 2 PM" },
    { id: 10, name: "Dr. Sudhir Devdhar", qualification: "MD Pediatrics", education: "GMC Mumbai", clinic: "Devdhar Hospital", address: "Station Road, Kolhapur", contact: "+91 98220 01234", time: "11 AM - 7 PM" },
  ];

  app.get("/api/doctors", (req, res) => {
    res.json(doctors);
  });

  // 4. Mock Appointment Booking
  app.post("/api/schedule", (req, res) => {
    const { doctorId, userName, timestamp } = req.body;
    res.json({
      success: true,
      message: `Appointment requested for ${userName} with Dr. ${doctors.find(d => d.id === doctorId)?.name}.`,
      refNo: "PB-" + Math.floor(100000 + Math.random() * 900000)
    });
  });

  // 5. Feedback Storage
  app.post("/api/feedback", (req, res) => {
    const { rating, comment } = req.body;
    console.log("New Feedback Received:", { rating, comment, date: new Date() });
    res.json({ success: true, message: "Thank you for your feedback!" });
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PediaBreath Backend running at http://localhost:${PORT}`);
  });
}

startServer();
