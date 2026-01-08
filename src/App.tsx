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
    <div>
      <h1>Loan Repayment Calculator</h1>
      <LoanInputForm onCalculate={handleCalculate} />
      {payment > 0 && <h2>Monthly Payment: ${payment.toFixed(2)}</h2>}
      {schedule.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Payment #</th>
              <th>Payment Amount</th>
              <th>Interest Paid</th>
              <th>Principal Paid</th>
              <th>Remaining Balance</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item) => (
              <tr key={item.paymentNumber}>
                <td>{item.paymentNumber}</td>
                <td>{item.paymentAmount.toFixed(2)}</td>
                <td>{item.interestPaid.toFixed(2)}</td>
                <td>{item.principalPaid.toFixed(2)}</td>
                <td>{item.remainingBalance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;


