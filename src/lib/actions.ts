'use server';

import {
  generateHeadlineAndSubheadline,
  type GenerateHeadlineAndSubheadlineOutput,
} from '@/ai/flows/generate-headline-and-subheadline';
import { z } from 'zod';

// AI Headline Generation Action
const generateSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters.'),
  keywords: z.string().min(3, 'Keywords must be at least 3 characters.'),
});

type GenerateState = {
  message?: string;
  data?: GenerateHeadlineAndSubheadlineOutput;
  errors?: {
    topic?: string[];
    keywords?: string[];
  };
};

export async function generateHeadlinesAction(prevState: GenerateState, formData: FormData): Promise<GenerateState> {
  const validatedFields = generateSchema.safeParse({
    topic: formData.get('topic'),
    keywords: formData.get('keywords'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid input.',
    };
  }

  try {
    const result = await generateHeadlineAndSubheadline({
      topic: validatedFields.data.topic,
      keywords: validatedFields.data.keywords,
      numResults: 3,
    });
    return { message: 'Success', data: result };
  } catch (e) {
    console.error(e);
    return { message: 'Failed to generate headlines.' };
  }
}

// Contact Form Submission Action
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  company: z.string().min(2, 'Company name must be at least 2 characters.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactForm(formData: z.infer<typeof contactSchema>) {
  const validatedFields = contactSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors and try again.',
    };
  }

  // In a real app, you'd send this data to your backend, email service, or CRM.
  console.log('New contact form submission:', validatedFields.data);

  return {
    message: "Thank you for your message! We'll be in touch soon.",
    data: validatedFields.data,
  };
}
