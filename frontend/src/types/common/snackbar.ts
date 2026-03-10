export type Severity = 'success' | 'info' | 'warning' | 'error';

export interface SnackbarContextType {
  showSnackbar: (message: string, severity?: Severity) => void;
}
