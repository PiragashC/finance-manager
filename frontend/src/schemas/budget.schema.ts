import * as z from 'zod';

export const budgetSchema = z.object({
  categoryId: z.string().min(1, 'Category is required'),
  amount: z.coerce.number({ message: 'Amount is required' }).min(0.01, 'Amount must be at least 0.01'),
  month: z.coerce.number().min(1, 'Month is required').max(12),
  year: z.coerce.number().min(2000, 'Year must be valid'),
});
