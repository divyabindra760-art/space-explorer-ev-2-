import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LogForm } from '../forms/LogForm';

describe('LogForm', () => {
  test('displays validation errors when submitted empty', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<LogForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /record observation/i }));

    expect(screen.getByText(/title must be at least 3 characters long/i)).toBeInTheDocument();
    expect(screen.getByText(/please specify the celestial target/i)).toBeInTheDocument();
    expect(screen.getByText(/observation notes must be at least 10 characters long/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('validates against future observation dates', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<LogForm onSubmit={onSubmit} />);

    const dateInput = screen.getByLabelText(/observation date/i);
    await user.clear(dateInput);
    await user.type(dateInput, '2099-12-31');
    await user.click(screen.getByRole('button', { name: /record observation/i }));

    expect(screen.getByText(/observation date cannot be in the future/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('submits valid form data and resets inputs in create mode', async () => {
    const user = userEvent.setup({ delay: null });
    const onSubmit = jest.fn();
    render(<LogForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/observation title/i), 'Saturn Rings Clear View');
    await user.type(screen.getByLabelText(/celestial object/i), 'Saturn');
    await user.type(
      screen.getByLabelText(/scientific notes/i),
      'Cassini division clearly visible under steady atmospheric seeing.'
    );

    await user.click(screen.getByRole('button', { name: /record observation/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      title: 'Saturn Rings Clear View',
      celestialObject: 'Saturn',
      category: 'Planet',
    });
    expect(screen.getByLabelText(/observation title/i)).toHaveValue('');
  }, 15000);

  test('pre-populates fields in edit mode', () => {
    const initialData = {
      id: 'obs-1',
      title: 'Lunar Crater Survey',
      celestialObject: 'Moon',
      date: '2026-05-01',
      category: 'Moon',
      equipment: 'Naked Eye',
      location: 'Terrace',
      notes: 'Observed Tycho crater rays near the terminator line.',
    };

    render(<LogForm initialData={initialData} isEditing={true} onSubmit={jest.fn()} onCancel={jest.fn()} />);

    expect(screen.getByLabelText(/observation title/i)).toHaveValue('Lunar Crater Survey');
    expect(screen.getByRole('button', { name: /update observation/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });
});
