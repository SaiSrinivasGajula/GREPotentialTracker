import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { leadFormSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";
import { emailService } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Submit GRE assessment lead
  app.post("/api/leads", async (req: Request, res: Response) => {
    try {
      const validatedData = leadFormSchema.parse(req.body);
      
      // Format data for storage
      const leadData = {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        education: validatedData.education || "",
        targetCountries: validatedData.targetCountries || [],
        answers: validatedData.answers || {},
        quantScore: validatedData.quantScore || 0,
        verbalScore: validatedData.verbalScore || 0,
        totalScore: validatedData.totalScore || 0,
        createdAt: new Date().toISOString(),
      };

      // Check if lead with this email already exists
      const existingLead = await storage.getLeadByEmail(leadData.email);
      if (existingLead) {
        return res.status(409).json({ 
          message: "A lead with this email already exists" 
        });
      }

      // Create new lead
      const newLead = await storage.createLead(leadData);
      
      // Send score email
      const emailSent = await emailService.sendScoreEmail(newLead);
      
      return res.status(201).json({
        message: "Lead successfully created",
        lead: newLead,
        emailSent: emailSent
      });
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ 
          message: "Validation error", 
          errors: validationError.details 
        });
      }
      return res.status(500).json({ 
        message: "An error occurred while creating the lead" 
      });
    }
  });

  // Get all leads - typically would be protected by authentication
  app.get("/api/leads", async (_req: Request, res: Response) => {
    try {
      const allLeads = await storage.getAllLeads();
      return res.status(200).json(allLeads);
    } catch (error) {
      return res.status(500).json({ 
        message: "An error occurred while fetching leads" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
