import { z } from 'zod';
export const bookingSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(5).max(40),
  service: z.string().min(3).max(100),
  preferred_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferred_time: z.string().min(3).max(40),
  location: z.string().trim().min(2).max(200),
  project_description: z.string().trim().min(10).max(5000),
});
