import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Header from './Header';
import type { AuthUser } from '../auth';

const user: AuthUser = {
  id: 'user-1',
  name: 'Dana Scully',
  email: 'dana@example.com',
};

describe('Header', () => {
  it('renders navigation and user info', () => {
    render(<Header user={user} onSignOut={vi.fn()} />);

    expect(screen.getByText('Finance Wizard')).toBeInTheDocument();
    expect(screen.getByText('Loan Calculator')).toBeInTheDocument();
    expect(screen.getByText('Budgets')).toBeInTheDocument();
    expect(screen.getByText('Investments')).toBeInTheDocument();
    expect(screen.getByText('Dana Scully')).toBeInTheDocument();
    expect(screen.getByText('dana@example.com')).toBeInTheDocument();
  });
});
