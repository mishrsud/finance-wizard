# finance-wizard 🧙‍♂️💰

A personal finance tracking application built to master modern web development practices and AI-assisted coding workflows.

## About

finance-wizard is a personal project with three core objectives:

1. **Upskill on AI-assisted and agentic coding workflows** - Leverage modern AI tools to accelerate development and explore new patterns in AI-enhanced software engineering
2. **Refresh modern React knowledge** - Get hands-on with the latest React ecosystem, hooks, state management, and best practices
3. **Build a practical personal finance tool** - Create a functional application to track and manage personal finances effectively

## Features

<coming soon>

## Tech Stack

- **Frontend**: React
- **Styling**: [TBD - Tailwind CSS / styled-components / CSS Modules]
- **State Management**: [TBD - Context API / Redux / Zustand]
- **Data Persistence**: [TBD - Local Storage / IndexedDB / Backend API]
- **Build Tool**: [TBD - Vite / Create React App]

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Environment Variables

Create a local `.env` file (not committed) based on `.env.example`:

- `VITE_AUTH0_DOMAIN`
- `VITE_AUTH0_CLIENT_ID`
- Optional: `VITE_AUTH0_AUDIENCE`
- Optional: `VITE_AUTH0_REDIRECT_URI`

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/finance-wizard.git

# Navigate to project directory
cd finance-wizard

# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
finance-wizard/
├── src/
│   ├── components/     # React components (LoanInputForm, RepaymentSchedule, etc.)
│   ├── utils/          # Utility functions
│   │   ├── loanCalculations.ts  # Core amortization logic
│   │   └── formatters.ts        # Currency, date, number formatting
│   ├── types/          # TypeScript type definitions
│   │   └── loan.types.ts        # LoanParameters, PaymentScheduleItem interfaces
│   └── App.tsx         # Main application component
├── public/             # Static assets
└── README.md
```

## Development Roadmap

- [ ] Set up project structure and tooling
- [ ] Implement basic transaction tracking
- [ ] Add data visualization
- [ ] Add loan repayment calculator
- [ ] Add monthly budget planner
- [ ] Mobile responsive design
- [ ] Testing suite

## AI-Assisted Development Notes

This project serves as an exploration of AI-assisted development workflows. Key areas of focus include:

- Using AI for code generation and refactoring
- Leveraging AI for debugging and optimization
- Exploring agentic patterns in development
- Documenting learnings and best practices

## Learning Goals

- Master React hooks (useState, useEffect, useContext, custom hooks)
- Understand modern state management patterns
- Practice component composition and reusability
- Implement responsive design patterns
- Write clean, maintainable code
- Explore AI-enhanced development workflows

## Contributing

This is a personal learning project, but feedback and suggestions are welcome! Feel free to open an issue or submit a pull request.

## License

MIT License - feel free to use this project as inspiration for your own learning journey.

## Acknowledgments

Built with the assistance of AI coding tools as part of a personal upskilling initiative.

---

**Status**: 🚧 In Development

Last Updated: February 2026
