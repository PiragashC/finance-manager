import * as z from 'zod';

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense'], { message: 'Type is required' }),
  title: z.string().min(1, 'Title is required'),
  amount: z.coerce.number({ message: 'Amount is required' }).min(0.01, 'Amount must be at least 0.01'),
  categoryId: z.string().min(1, 'Category is required'),
  date: z.string().min(1, 'Date is required'),
  note: z.string().optional(),
});
