import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { leadFormSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";
import { emailService } from "./email";
import { getGoogleSheetsService } from "./googleSheets";
import { log } from "./vite";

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
        testType: validatedData.testType || "GRE",
        createdAt: new Date().toISOString(),
      };

      // Check if lead with this email already exists
      const existingLead = await storage.getLeadByEmail(leadData.email);
      let leadToEmail = null;
      
      if (existingLead) {
        // Update existing lead with new test data if it's a different test type
        if (existingLead.testType !== leadData.testType) {
          // For now, just resend the email with the existing lead data but new test type
          leadToEmail = { ...existingLead, testType: leadData.testType, quantScore: leadData.quantScore, verbalScore: leadData.verbalScore, totalScore: leadData.totalScore };
        } else {
          // Same test type, just resend the existing email
          leadToEmail = existingLead;
        }
      } else {
        // Create new lead
        leadToEmail = await storage.createLead(leadData);
      }

      // Send score email
      const emailSent = await emailService.sendScoreEmail(leadToEmail);
      
      // Export to Google Sheets asynchronously (non-blocking)
      if (!existingLead) {
        // Don't wait for sheets export - do it in background
        const sheetsService = getGoogleSheetsService();
        sheetsService.appendLeadToSheet(leadToEmail)
          .then(result => {
            log(`Lead ${leadToEmail.id} exported to Google Sheets: ${result}`, "routes");
          })
          .catch(error => {
            log(`Failed to export lead ${leadToEmail.id} to Google Sheets: ${error.message}`, "routes");
          });
      }
      
      return res.status(201).json({
        message: existingLead ? "Email resent successfully" : "Lead successfully created",
        lead: leadToEmail,
        emailSent: emailSent,
        exportedToSheets: !existingLead // Return true for new leads, false for existing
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
  
  // Export all leads to Google Sheets
  app.post("/api/leads/export", async (_req: Request, res: Response) => {
    try {
      const allLeads = await storage.getAllLeads();
      const sheetsService = getGoogleSheetsService();
      
      // Attempt to export leads to Google Sheets
      const success = await sheetsService.exportAllLeadsToSheet(allLeads);
      
      if (success) {
        log("Successfully exported leads to Google Sheets", "routes");
        return res.status(200).json({ 
          message: "Leads successfully exported to Google Sheets",
          count: allLeads.length
        });
      } else {
        log("Failed to export leads to Google Sheets", "routes");
        return res.status(500).json({ 
          message: "Failed to export leads to Google Sheets" 
        });
      }
    } catch (error) {
      log(`Error exporting leads to Google Sheets: ${error}`, "routes");
      return res.status(500).json({ 
        message: "An error occurred while exporting leads to Google Sheets" 
      });
    }
  });
  
  // Add a lead to Google Sheets when it's created
  app.post("/api/leads/:id/export", async (req: Request, res: Response) => {
    try {
      const leadId = parseInt(req.params.id);
      if (isNaN(leadId)) {
        return res.status(400).json({ message: "Invalid lead ID" });
      }
      
      // Get all leads (we'll find the one we want)
      const allLeads = await storage.getAllLeads();
      const lead = allLeads.find(l => l.id === leadId);
      
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      
      const sheetsService = getGoogleSheetsService();
      const success = await sheetsService.appendLeadToSheet(lead);
      
      if (success) {
        return res.status(200).json({ 
          message: "Lead successfully exported to Google Sheets" 
        });
      } else {
        return res.status(500).json({ 
          message: "Failed to export lead to Google Sheets" 
        });
      }
    } catch (error) {
      return res.status(500).json({ 
        message: "An error occurred while exporting lead to Google Sheets" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
