# Copilot Instructions for the Loan Repayment Calculator

This document provides guidance for AI coding agents to effectively contribute to this project, which is based on the detailed `project.plan.md`.

## 1. Project Overview & Architecture

This project is a loan amortization calculator built as a Single Page Application using **React with TypeScript**. The goal is to allow users to model various loan repayment scenarios.

- **Frontend Framework**: React with TypeScript
- **Styling**: Tailwind CSS for responsive design.
- **Charting/Visualization**: Recharts library.
- **State Management**: Standard React Hooks (`useState`, `useEffect`).

### Key Directories and Files (to be created):

- `src/components/`: Contains all React components. Each component should be self-contained and focus on a specific piece of UI (e.g., `LoanInputForm.tsx`, `RepaymentSchedule.tsx`).
- `src/utils/loanCalculations.ts`: This is the most critical file for the core business logic. All mathematical formulas for amortization, balloon payments, and additional repayments will be implemented here. Before modifying any calculation, refer to the formulas in `project.plan.md`.
- `src/utils/formatters.ts`: Utility functions for formatting currency, dates, and numbers for display.
- `src/types/loan.types.ts`: Contains all TypeScript interfaces for data models. Key interfaces include `LoanParameters`, `PaymentScheduleItem`, and `LoanSummary`.
- `src/App.tsx`: The main application component that orchestrates the different UI components.

## 2. Core Logic & Data Models

The heart of the application will be in `src/utils/loanCalculations.ts`. It will implement the amortization formulas as specified in the project plan.

### Key TypeScript Interfaces (`src/types/loan.types.ts`):

When working with loan data, use the following interfaces:

```typescript
interface LoanParameters {
  loanAmount: number;
  annualRate: number;
  termYears: number;
  upfrontPayment: number;
  balloonPayment: number;
  frequency: "weekly" | "fortnightly" | "monthly";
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
```

## 3. Development Workflow

This project will use standard Node.js/React workflows.

- **Installation**: `npm install`
- **Development**: `npm run start`
- **Testing**: `npm test`

When implementing features, follow the phases outlined in `project.plan.md`. Start with the core calculator logic before building the UI components.

Unit tests are crucial for the calculation functions in `src/utils/loanCalculations.ts`. Ensure all mathematical logic is covered by tests.

## 4. Iterative Implementation

This project will be built iteratively, following the phases in `project.plan.md`. Do not attempt to implement the entire application at once. You will be prompted with specific instructions for each step.

- **Focus on the current task**: Only implement the feature or component requested in the prompt.
- **Do not anticipate future steps**: Avoid adding functionality that has not been explicitly requested, even if it is mentioned in the project plan.
