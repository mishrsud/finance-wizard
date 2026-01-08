import type { LoanParameters } from '../types/loan.types';

const getPeriodsPerYear = (frequency: 'weekly' | 'fortnightly' | 'monthly'): number => {
  switch (frequency) {
    case 'weekly':
      return 52;
    case 'fortnightly':
      return 26;
    case 'monthly':
      return 12;
  }
};

export const calculatePaymentWithBalloon = (
  principal: number,
  periodicRate: number,
  numPayments: number,
  balloonPayment: number
): number => {
  if (periodicRate === 0) {
    return (principal - balloonPayment) / numPayments;
  }
  const numerator = principal * periodicRate * Math.pow(1 + periodicRate, numPayments) - balloonPayment * periodicRate;
  const denominator = Math.pow(1 + periodicRate, numPayments) - 1;
  return numerator / denominator;
};

export function calculateAmortization(params: LoanParameters) {
  const principal = params.loanAmount - params.upfrontPayment;
  const periodsPerYear = getPeriodsPerYear(params.frequency);
  const periodicRate = params.annualRate / 100 / periodsPerYear;
  const numPayments = params.termYears * periodsPerYear;

  const payment = calculatePaymentWithBalloon(
    principal,
    periodicRate,
    numPayments,
    params.balloonPayment
  );

  const schedule = [];
  let balance = principal;
  const startDate = new Date();

  for (let i = 1; i <= numPayments; i++) {
    const interestPaid = balance * periodicRate;
    const principalPaid = payment - interestPaid;
    balance -= principalPaid;

    const paymentDate = new Date(startDate);
    if (params.frequency === 'monthly') {
      paymentDate.setMonth(startDate.getMonth() + i);
    } else if (params.frequency === 'fortnightly') {
      paymentDate.setDate(startDate.getDate() + i * 14);
    } else {
      paymentDate.setDate(startDate.getDate() + i * 7);
    }

    schedule.push({
      paymentNumber: i,
      paymentDate,
      paymentAmount: payment,
      principalPaid,
      interestPaid,
      additionalPayment: 0, // Will be handled in Phase 4
      remainingBalance: Math.max(0, balance)
    });
  }

  if (params.balloonPayment > 0 && balance > 0) {
     schedule.push({
      paymentNumber: numPayments + 1,
      paymentDate: schedule[schedule.length-1].paymentDate,
      paymentAmount: params.balloonPayment,
      interestPaid: 0,
      principalPaid: params.balloonPayment,
      additionalPayment: 0,
      remainingBalance: balance - params.balloonPayment
    });
  }

  return {schedule, payment};
}

