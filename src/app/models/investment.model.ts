export enum InvestmentType {
  STOCK = 'STOCK',
  FUND = 'FUND',
  BOND = 'BOND',
  CRYPTO = 'CRYPTO',
  OTHER = 'OTHER'
}

export interface Investment {
  id: string;
  name: string;
  type: InvestmentType;
  investedAmount: number;
  investmentDate: string;
}

export interface CreateInvestment {
  name: string;
  type: InvestmentType;
  investedAmount: number;
  investmentDate: string;
}

export interface UpdateInvestment {
  name?: string;
  type?: InvestmentType;
  investedAmount?: number;
  investmentDate?: string;
}

export interface TotalInvestedResponse {
  totalInvestedAmount: number;
}

export interface ApiError {
  error: string;
}

export const InvestmentTypeLabels: Record<InvestmentType, string> = {
  [InvestmentType.STOCK]: 'Ações',
  [InvestmentType.FUND]: 'Fundos',
  [InvestmentType.BOND]: 'Títulos',
  [InvestmentType.CRYPTO]: 'Criptomoedas',
  [InvestmentType.OTHER]: 'Outros'
};

