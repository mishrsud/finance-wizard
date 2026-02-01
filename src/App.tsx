import { useMemo, useState } from 'react';
import type { LoanParameters, PaymentScheduleItem } from './types/loan.types';
import LoanInputForm from './components/LoanInputForm';
import { calculateAmortization } from './utils/loanCalculations';
import { useAuth } from './auth';
import Header from './components/Header';

function App() {
  const [schedule, setSchedule] = useState<PaymentScheduleItem[]>([]);
  const [payment, setPayment] = useState(0);
  const signedOutMessage = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('signed_out') === '1';
  }, []);
  const [showLogoutMessage, setShowLogoutMessage] = useState(signedOutMessage);
  const { isAuthenticated, isLoading, login, logout, user } = useAuth();

  const handleCalculate = (params: LoanParameters) => {
    const { schedule, payment } = calculateAmortization(params);
    setSchedule(schedule);
    setPayment(payment);
  };

  if (isLoading) {
    return (
      <div className="bg-slate-100 min-h-screen flex items-center justify-center">
        <div className="text-slate-700 text-lg">Loading authentication...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (showLogoutMessage) {
      return (
        <div className="bg-slate-100 min-h-screen flex items-center justify-center px-6">
          <div className="bg-white rounded-2xl shadow-xl p-10 max-w-xl text-center">
            <div className="text-3xl font-semibold text-slate-800 mb-3">Signed out</div>
            <p className="text-slate-600 text-lg">
              Thanks for using the Finance Wizard! May the force be with you!
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => login({ screenHint: 'login' })}
                className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Sign In Again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-slate-100 min-h-screen">
        <div className="max-w-3xl mx-auto p-8">
          <div className="bg-white p-10 rounded-lg shadow-md text-center">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Finance Wizard</h1>
            <p className="text-slate-600 mb-8">
              Sign in to access your private finance workspace, or create an
              account to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() => login({ screenHint: 'login' })}
                className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => login({ screenHint: 'signup' })}
                className="inline-flex justify-center py-2 px-6 border border-indigo-600 shadow-sm text-sm font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen">
      <Header
        user={user}
        onSignOut={() => {
          setShowLogoutMessage(true);
          logout(`${window.location.origin}/?signed_out=1`);
        }}
      />
      <div className="max-w-4xl mx-auto p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Loan Repayment Calculator</h2>
          <p className="text-slate-600">
            Calculate your loan repayments and see the impact of additional
            payments
          </p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Loan Details</h2>
          <LoanInputForm onCalculate={handleCalculate} />
        </div>
        {payment > 0 && (
          <div className="bg-white p-8 rounded-lg shadow-md mt-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Results</h2>
            <h3 className="text-lg">
              Monthly Payment:{' '}
              <span className="font-bold text-indigo-600">${payment.toFixed(2)}</span>
            </h3>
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
