export type TransactionType = 'ingreso' | 'gasto';

export interface Transaction {
  id: string;
  created_at: string;
  amount: number;
  description: string;
  category: string;
  type: TransactionType;
  user_id: string;
  currency_rate_usd?: number;
}

export interface Distribution {
  id: string;
  created_at: string;
  total_amount: number;
  couple_percentage: number;
  person_x_percentage: number;
  person_y_percentage: number;
  couple_amount: number;
  person_x_amount: number;
  person_y_amount: number;
}

export interface Category {
  id: string;
  name: string;
}
