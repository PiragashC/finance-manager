import { format, parseISO } from 'date-fns';

export const formatDate = (dateString: string | Date, formatStr: string = 'MMM dd, yyyy'): string => {
  if (!dateString) return '';
  const dateObj = typeof dateString === 'string' ? parseISO(dateString) : dateString;
  return format(dateObj, formatStr);
};
