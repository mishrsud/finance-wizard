import { useState } from 'react';
import type { LoanParameters, PaymentScheduleItem } from './types/loan.types';
import LoanInputForm from './components/LoanInputForm';
import { calculateAmortization } from './utils/loanCalculations';

function App() {
  const [schedule, setSchedule] = useState<PaymentScheduleItem[]>([]);
  const [payment, setPayment] = useState(0);

  const handleCalculate = (params: LoanParameters) => {
    const { schedule, payment } = calculateAmortization(params);
    setSchedule(schedule);
    setPayment(payment);
  };

  return (
    <div className="bg-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800">Loan Repayment Calculator</h1>
          <p className="text-slate-600">Calculate your loan repayments and see the impact of additional payments</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Loan Details</h2>
          <LoanInputForm onCalculate={handleCalculate} />
        </div>
        {payment > 0 && (
          <div className="bg-white p-8 rounded-lg shadow-md mt-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Results</h2>
            <h3 className="text-lg">Monthly Payment: <span className="font-bold text-indigo-600">${payment.toFixed(2)}</span></h3>
          </div>
        )}
        {schedule.length > 0 && (
          <div className="bg-white p-8 rounded-lg shadow-md mt-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Amortization Schedule</h2>
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-4">Payment #</th>
                  <th className="p-4">Payment Amount</th>
                  <th className="p-4">Interest Paid</th>
                  <th className="p-4">Principal Paid</th>
                  <th className="p-4">Remaining Balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((item) => (
                  <tr key={item.paymentNumber} className="border-b">
                    <td className="p-4">{item.paymentNumber}</td>
                    <td className="p-4">${item.paymentAmount.toFixed(2)}</td>
                    <td className="p-4">${item.interestPaid.toFixed(2)}</td>
                    <td className="p-4">${item.principalPaid.toFixed(2)}</td>
                    <td className="p-4">${item.remainingBalance.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;


