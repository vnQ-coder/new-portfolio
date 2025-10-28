"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
});

export async function submitContact(data: {
  name: string;
  email: string;
  message: string;
}) {
  try {
    // Validate input
    const validatedData = contactSchema.parse(data);

    // Save to database
    const contact = await prisma.contact.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
      },
    });

    console.log("Contact form submission saved:", contact.id);

    return {
      success: true,
      message: "Message received successfully!",
    };
  } catch (error) {
    console.error("Error processing contact form:", error);
    
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: error.issues[0]?.message || "Validation error",
      };
    }

    return {
      success: false,
      message: "Failed to process request",
    };
  }
}

