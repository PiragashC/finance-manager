import * as z from 'zod';

export const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  type: z.enum(['income', 'expense'], { message: 'Type is required' }),
});
