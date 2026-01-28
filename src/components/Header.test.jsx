import { render, screen } from '@testing-library/react';
import Header from './Header';
import { expect, test } from 'vitest';

test('renders navigation links and CTA', () => {
  render(<Header />);
  expect(screen.getByText(/Home/i)).toBeDefined();
  expect(screen.getByText(/Projects/i)).toBeDefined();
  expect(screen.getByText(/Request a quote/i)).toBeDefined();
});
