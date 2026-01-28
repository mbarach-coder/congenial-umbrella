import { render, screen } from '@testing-library/react';
import Home from './Home';
import { expect, test } from 'vitest';

test('renders hero with CTA and services', () => {
  render(<Home />);
  expect(screen.getByText(/Expert Accident Repair/i)).toBeDefined();
  expect(screen.getByText(/Request a free estimate/i)).toBeDefined();
  expect(screen.getByText(/Our Services/i)).toBeDefined();
});
