import React, { useState } from 'react';
import type { LoanParameters } from '../types/loan.types';

interface LoanInputFormProps {
  onCalculate: (params: LoanParameters) => void;
}

const LoanInputForm: React.FC<LoanInputFormProps> = ({ onCalculate }) => {
  const [loanAmount, setLoanAmount] = useState(300000);
  const [annualRate, setAnnualRate] = useState(3.5);
  const [termYears, setTermYears] = useState(30);
  const [upfrontPayment, setUpfrontPayment] = useState(0);
  const [balloonPayment, setBalloonPayment] = useState(0);
  const [frequency, setFrequency] = useState<'weekly' | 'fortnightly' | 'monthly'>('monthly');
  const [additionalPayment, setAdditionalPayment] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate({
      loanAmount,
      annualRate,
      termYears,
      upfrontPayment,
      balloonPayment,
      frequency,
      additionalPayment,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Loan Amount</label>
        <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} />
      </div>
      <div>
        <label>Annual Interest Rate (%)</label>
        <input type="number" value={annualRate} onChange={(e) => setAnnualRate(Number(e.target.value))} />
      </div>
      <div>
        <label>Loan Term (years)</label>
        <input type="number" value={termYears} onChange={(e) => setTermYears(Number(e.target.value))} />
      </div>
      <div>
        <label>Upfront Payment</label>
        <input type="number" value={upfrontPayment} onChange={(e) => setUpfrontPayment(Number(e.target.value))} />
      </div>
      <div>
        <label>Balloon Payment</label>
        <input type="number" value={balloonPayment} onChange={(e) => setBalloonPayment(Number(e.target.value))} />
      </div>
      <div>
        <label>Repayment Frequency</label>
        <select value={frequency} onChange={(e) => setFrequency(e.target.value as any)}>
          <option value="weekly">Weekly</option>
          <option value="fortnightly">Fortnightly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>
      <div>
        <label>Additional Payment</label>
        <input type="number" value={additionalPayment} onChange={(e) => setAdditionalPayment(Number(e.target.value))} />
      </div>
      <button type="submit">Calculate</button>
    </form>
  );
};

export default LoanInputForm;
