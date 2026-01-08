import { describe, it, expect } from 'vitest';
import { calculateAmortization, calculatePaymentWithBalloon } from './loanCalculations';

describe('loanCalculations', () => {
  describe('calculatePaymentWithBalloon', () => {
    it('should calculate the correct payment for a loan with a balloon payment', () => {
      const principal = 200000;
      const periodicRate = 0.05 / 12;
      const numPayments = 30 * 12;
      const balloonPayment = 50000;
      const payment = calculatePaymentWithBalloon(principal, periodicRate, numPayments, balloonPayment);
      expect(payment).toBeCloseTo(1013.57, 2);
    });

    it('should calculate the correct payment for a zero-interest loan', () => {
        const principal = 100000;
        const periodicRate = 0;
        const numPayments = 60;
        const balloonPayment = 20000;
        const payment = calculatePaymentWithBalloon(principal, periodicRate, numPayments, balloonPayment);
        expect(payment).toBeCloseTo((100000-20000)/60, 2);
      });
  });

  describe('calculateAmortization', () => {
    it('should generate an amortization schedule', () => {
      const params = {
        loanAmount: 100000,
        annualRate: 5,
        termYears: 1,
        upfrontPayment: 0,
        balloonPayment: 0,
        frequency: 'monthly' as 'monthly',
        additionalPayment: 0,
      };
      const { schedule } = calculateAmortization(params);
      expect(schedule.length).toBe(12);
      expect(schedule[11].remainingBalance).toBeCloseTo(0);
    });

    it('should handle a balloon payment correctly', () => {
        const params = {
          loanAmount: 100000,
          annualRate: 5,
          termYears: 1,
          upfrontPayment: 0,
          balloonPayment: 10000,
          frequency: 'monthly' as 'monthly',
          additionalPayment: 0,
        };
        const { schedule } = calculateAmortization(params);
        expect(schedule.length).toBe(13);
        expect(schedule[12].paymentAmount).toBe(10000);
        expect(schedule[12].remainingBalance).toBeCloseTo(0);
      });
  });
});
