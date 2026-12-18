import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { renderWithApp } from '../test/render';
import { Button } from './Button';
import { Segmented } from './Segmented';
import { useToast } from './toast-context';

describe('Segmented', () => {
  function ViewAs() {
    const [value, setValue] = useState<'recruiter' | 'engineer' | 'client'>('recruiter');
    return (
      <Segmented
        label="View as"
        options={[
          { value: 'recruiter', label: 'Recruiter' },
          { value: 'engineer', label: 'Engineer' },
          { value: 'client', label: 'Client' },
        ]}
        value={value}
        onChange={setValue}
      />
    );
  }

  it('exposes a labelled group with aria-pressed on exactly one option', async () => {
    const user = userEvent.setup();
    render(<ViewAs />);
    expect(screen.getByRole('group', { name: 'View as' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Recruiter' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'Engineer' }));
    expect(screen.getByRole('button', { name: 'Engineer' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Recruiter' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});

describe('Toast', () => {
  function CopyButton() {
    const toast = useToast();
    return (
      <button
        onClick={() => {
          toast.show('Copied');
        }}
      >
        Copy
      </button>
    );
  }

  it('announces the message in a polite live region', async () => {
    const user = userEvent.setup();
    renderWithApp(<CopyButton />);
    const region = screen.getByRole('status');
    expect(region).toHaveAttribute('aria-live', 'polite');

    await user.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await screen.findByText('Copied')).toBeInTheDocument();
    expect(region).toHaveTextContent('Copied');
  });
});

describe('Button', () => {
  it('renders a button by default, an <a> with href, a router link with to', () => {
    renderWithApp(
      <>
        <Button>Send</Button>
        <Button href="/cv.pdf">Download CV</Button>
        <Button to="/">Back to home</Button>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('href', '/cv.pdf');
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });
});
