import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders a single h1', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('links the English CV under the configured base path', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'href',
      `${import.meta.env.BASE_URL}cv/Lucas_Casarim_CV_EN.pdf`,
    );
  });
});
