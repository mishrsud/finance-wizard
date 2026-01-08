# Loan Repayment Calculator - Detailed Implementation Plan

## 1. Overview
A comprehensive loan amortization calculator that allows users to model different repayment scenarios, including balloon payments and additional repayments, with visual representation of the loan lifecycle.

## 2. Core Requirements Analysis

### 2.1 Input Parameters
- **Loan Amount**: Principal amount to be borrowed
- **Interest Rate**: Annual percentage rate (APR)
- **Loan Term**: Duration in years/months
- **Upfront Payment/Deposit**: Initial down payment
- **Balloon Payment**: Lump sum payment at the end
- **Repayment Frequency**: Weekly (52 payments/year), Fortnightly (26 payments/year), Monthly (12 payments/year)
- **Additional Payment**: Optional extra amount per repayment

### 2.2 Output Requirements
- Repayment amount for each frequency
- Complete amortization schedule showing:
  - Payment number
  - Payment date
  - Payment amount
  - Principal component
  - Interest component
  - Remaining balance
- Total interest paid
- Total amount paid
- Impact analysis when additional payments are added
- Visual graph of balance over time

## 3. Technical Architecture

### 3.1 Technology Stack Recommendation
**Frontend (Single Page Application)**
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Charting**: Recharts for visualization
- **State Management**: React hooks (useState, useEffect)
- **Math Calculations**: JavaScript Math object

### 3.2 Application Structure
```
/loan-calculator
  /components
    - LoanInputForm.tsx
    - RepaymentSchedule.tsx
    - AmortizationGraph.tsx
    - ComparisonSummary.tsx
    - FrequencySelector.tsx
  /utils
    - loanCalculations.ts
    - formatters.ts
  /types
    - loan.types.ts
  App.tsx
```

## 4. Mathematical Foundation

### 4.1 Core Formulas

**Adjusted Principal**
```
Adjusted Principal = Loan Amount - Upfront Payment
```

**Periodic Interest Rate**
```
r = Annual Rate / Repayment Frequency per Year
```

**Number of Payments** (excluding balloon)
```
n = Term (years) × Frequency per Year
```

**Regular Payment Calculation** (with balloon payment)
```
PMT = [P × r × (1 + r)^n - B × r] / [(1 + r)^n - 1]

Where:
- P = Adjusted Principal
- r = Periodic interest rate
- n = Number of payments
- B = Balloon payment amount
```

**For each payment in schedule:**
```
Interest Payment = Remaining Balance × Periodic Rate
Principal Payment = Total Payment - Interest Payment
New Balance = Remaining Balance - Principal Payment
```

### 4.2 Additional Payment Impact
When additional payments are included:
- Recalculate after each payment with the extra principal reduction
- Track the number of payments saved
- Calculate total interest saved
- Determine new payoff date

## 5. Feature Specifications

### 5.1 Input Form
**Fields:**
- Loan Amount (currency input, validation: > 0)
- Annual Interest Rate (percentage, validation: 0-100)
- Loan Term (years and/or months dropdowns)
- Upfront Payment (currency, default: 0, validation: < loan amount)
- Balloon Payment (currency, default: 0)
- Repayment Frequency (radio buttons: Weekly/Fortnightly/Monthly)
- Additional Payment per Period (currency, default: 0)

**Validation:**
- All required fields must be filled
- Numerical inputs only
- Logical constraints (e.g., deposit < loan amount)
- Real-time validation feedback

### 5.2 Results Display

**Summary Cards:**
1. **Regular Payment Amount** per selected frequency
2. **Total Interest** (with and without additional payments)
3. **Total Amount Paid** 
4. **Payoff Date**
5. **Savings from Additional Payments** (if applicable)
   - Interest saved
   - Time saved
   - Total savings

**Comparison View** (when additional payments enabled):
- Side-by-side comparison table
- Before and after metrics
- Highlighted savings

### 5.3 Amortization Schedule Table

**Columns:**
- Payment # (1, 2, 3, ...)
- Payment Date (calculated based on frequency)
- Payment Amount
- Principal Paid
- Interest Paid
- Additional Payment (if applicable)
- Remaining Balance

**Features:**
- Sortable columns
- Searchable/filterable
- Pagination (e.g., show 12 rows at a time)
- Export to CSV option
- Collapsible years view for monthly payments
- Highlight final balloon payment row

### 5.4 Visualization Graph

**Primary Graph: Balance Over Time**
- X-axis: Time (payment number or date)
- Y-axis: Loan balance
- Two lines if additional payments are used:
  - Standard repayment (one color)
  - With additional payments (different color)
- Shaded area showing interest vs principal

**Secondary Graph Options:**
- Principal vs Interest per payment (stacked bar chart)
- Cumulative interest paid over time
- Payment breakdown pie chart (total principal, total interest, balloon)

**Interactive Features:**
- Hover tooltips showing exact values
- Zoom capability for long-term loans
- Legend toggle to show/hide series
- Responsive design for mobile

## 6. Data Models

### 6.1 TypeScript Interfaces

```typescript
interface LoanParameters {
  loanAmount: number;
  annualRate: number;
  termYears: number;
  upfrontPayment: number;
  balloonPayment: number;
  frequency: 'weekly' | 'fortnightly' | 'monthly';
  additionalPayment: number;
}

interface PaymentScheduleItem {
  paymentNumber: number;
  paymentDate: Date;
  paymentAmount: number;
  principalPaid: number;
  interestPaid: number;
  additionalPayment: number;
  remainingBalance: number;
}

interface LoanSummary {
  regularPayment: number;
  totalInterest: number;
  totalPaid: number;
  numberOfPayments: number;
  payoffDate: Date;
  effectiveRate: number;
}

interface ComparisonResults {
  standard: LoanSummary;
  withAdditional: LoanSummary;
  interestSaved: number;
  timeSaved: number; // in months
  totalSavings: number;
}
```

## 7. Implementation Phases

### Phase 1: Core Calculator (Week 1)
1. Set up project structure with React using vite + TypeScript
2. Implement loan calculation algorithms
3. Create input form with validation
4. Calculate and display basic payment amount
5. Unit tests using vite for calculation functions

### Phase 2: Amortization Schedule (Week 2)
1. Generate complete payment schedule
2. Build schedule table component with pagination
3. Implement date calculations for each payment
4. Add balloon payment handling
5. Handle edge cases (early payoff, final payment adjustment)
6. Build schedule table component with pagination
7. Implement date calculations for each payment
8. Add balloon payment handling
9. Handle edge cases (early payoff, final payment adjustment)

### Phase 3: Visualization (Week 3)
1. Integrate Recharts library
2. Create balance-over-time line graph
3. Add interactive features (tooltips, zoom)
4. Make graphs responsive
5. Add principal vs interest visualization
  
### Phase 4: Additional Payments Feature (Week 4)
- Implement recalculation logic for additional payments
- Build comparison view
- Create savings summary cards
- Show dual-line graphs for comparison
- Calculate and display time/money saved

### Phase 5: Polish & Enhancement (Week 5)
- Refine UI/UX design
- Add export functionality (PDF, CSV)
- Implement responsive design for mobile
- Add input presets/templates
- Performance optimization
- Cross-browser testing
- Accessibility improvements (ARIA labels, keyboard navigation)

### Phase 6: Advanced Features (Optional)
- Save/load scenarios
- Print-friendly view
- Multiple loan comparison
- Tax deduction calculator (for investment properties)
- Offset account modeling
- Variable interest rate scenarios
- Extra one-time payment modeling

## 8. Key Algorithms

### 8.1 Standard Amortization
```javascript
function calculateAmortization(params) {
  const principal = params.loanAmount - params.upfrontPayment;
  const periodsPerYear = getPeriodsPerYear(params.frequency);
  const periodicRate = params.annualRate / 100 / periodsPerYear;
  const numPayments = params.termYears * periodsPerYear;
  
  // Calculate regular payment (considering balloon)
  const payment = calculatePaymentWithBalloon(
    principal, 
    periodicRate, 
    numPayments, 
    params.balloonPayment
  );
  
  const schedule = [];
  let balance = principal;
  
  for (let i = 1; i <= numPayments; i++) {
    const interest = balance * periodicRate;
    const principalPaid = payment - interest;
    balance -= principalPaid;
    
    schedule.push({
      paymentNumber: i,
      payment,
      interest,
      principalPaid,
      balance: Math.max(0, balance)
    });
  }
  
  // Add balloon payment
  if (params.balloonPayment > 0) {
    schedule.push({
      paymentNumber: numPayments + 1,
      payment: params.balloonPayment + schedule[numPayments - 1].balance,
      interest: 0,
      principalPaid: params.balloonPayment,
      balance: 0
    });
  }
  
  return schedule;
}
```

### 8.2 With Additional Payments
```javascript
function calculateWithAdditionalPayments(params) {
  // Similar setup...
  const totalPayment = payment + params.additionalPayment;
  
  let paymentCount = 0;
  while (balance > 0 && paymentCount < numPayments * 2) {
    const interest = balance * periodicRate;
    let principalPaid = totalPayment - interest;
    
    // Handle final payment
    if (principalPaid > balance) {
      principalPaid = balance;
    }
    
    balance -= principalPaid;
    paymentCount++;
    
    // Add to schedule...
  }
  
  return schedule;
}
```

## 9. UX Considerations

### 9.1 User Flow
1. User lands on calculator page
2. Fills in loan parameters (with helpful hints/tooltips)
3. Sees instant calculation of payment amounts
4. Views summary cards with key metrics
5. Explores detailed amortization schedule
6. Analyzes visual graphs
7. (Optional) Adds additional payment amount
8. Compares scenarios and sees savings
9. Exports/prints results

### 9.2 Design Principles
- **Progressive disclosure**: Show basic info first, details on demand
- **Real-time feedback**: Update calculations as user types
- **Clear hierarchy**: Most important info (payment amount) prominently displayed
- **Mobile-first**: Ensure usability on all devices
- **Accessibility**: WCAG 2.1 AA compliance
- **Error prevention**: Inline validation and helpful error messages

## 10. Testing Strategy

### 10.1 Unit Tests
- Calculation accuracy (compare with known loan values)
- Edge cases (zero interest, very high rates, very short/long terms)
- Balloon payment scenarios
- Additional payment impact
- Date calculations

### 10.2 Integration Tests
- Form submission and validation
- Graph rendering with different data sets
- Schedule table pagination
- Frequency switching

### 10.3 Test Cases
- Standard 30-year mortgage
- Short-term personal loan
- Loan with 20% deposit
- Loan with balloon payment
- Loan with weekly extra payments
- Zero interest loan
- Very high interest rate scenario

## 11. Performance Considerations

- **Memoization**: Cache calculation results for same inputs
- **Debouncing**: Delay recalculation while user is typing
- **Virtual scrolling**: For very large amortization schedules
- **Lazy loading**: Load graphs only when visible
- **Web Workers**: For complex calculations (if needed)

## 12. Future Enhancements

- Integration with real bank rates API
- Loan comparison tool (compare multiple lenders)
- Amortization with variable rates
- Refinancing calculator
- Extra payment scheduler (irregular additional payments)
- Loan affordability calculator
- Save calculations to user account
- Share calculation via URL
- Mobile app version

---
