export interface HeaderProps {
  drawerWidth?: number;
  title?: string;
  showBackButton?: boolean;
  onBackClick?: () => void;
  actions?: React.ReactNode;
}

export interface CategoryModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  category?: any;
}

export interface BudgetModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  budget?: any;
  categories?: any[];
}

export interface TransactionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  transaction?: any;
  categories: any[];
}
