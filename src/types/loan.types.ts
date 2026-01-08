export interface LoanParameters {
  loanAmount: number;
  annualRate: number;
  termYears: number;
  upfrontPayment: number;
  balloonPayment: number;
  frequency: 'weekly' | 'fortnightly' | 'monthly';
  additionalPayment: number;
}

export interface PaymentScheduleItem {
  paymentNumber: number;
  paymentDate: Date;
  paymentAmount: number;
  principalPaid: number;
  interestPaid: number;
  additionalPayment: number;
  remainingBalance: number;
}

export interface LoanSummary {
  regularPayment: number;
  totalInterest: number;
  totalPaid: number;
  numberOfPayments: number;
  payoffDate: Date;
  effectiveRate: number;
}

export interface ComparisonResults {
  standard: LoanSummary;
  withAdditional: LoanSummary;
  interestSaved: number;
  timeSaved: number; // in months
  totalSavings: number;
}
