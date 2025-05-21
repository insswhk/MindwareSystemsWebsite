import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes prefix with /api
  
  // Contact form submission endpoint
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      // Validate the request body
      const validatedData = contactFormSchema.parse(req.body);
      
      // Store the contact submission
      const contact = await storage.createContactSubmission(validatedData);
      
      // In a real implementation, we might send an email here
      // For now, just return success
      return res.status(201).json({
        message: "Contact form submitted successfully",
        id: contact.id
      });
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({
          message: "Validation error",
          errors: validationError.message
        });
      }
      
      console.error("Error submitting contact form:", error);
      return res.status(500).json({
        message: "Failed to submit contact form. Please try again later."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
