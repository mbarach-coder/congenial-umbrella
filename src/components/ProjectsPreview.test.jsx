import { render, screen } from '@testing-library/react';
import ProjectsPreview from './ProjectsPreview';
import { expect, test } from 'vitest';

test('renders featured projects section', () => {
  render(<ProjectsPreview />);
  expect(screen.getByText(/Featured Projects/i)).toBeDefined();
  expect(screen.getAllByRole('article').length).toBeGreaterThan(0);
});
