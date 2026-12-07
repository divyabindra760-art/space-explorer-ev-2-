import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MissionLog } from '../MissionLog';
import { renderWithProviders } from '../../test-utils/renderWithProviders';

describe('MissionLog Page (CRUD Operations)', () => {
  test('renders initial logs and filters by category', async () => {
    const user = userEvent.setup();
    renderWithProviders(<MissionLog />);

    expect(screen.getByText('Jupiter & Galilean Moons Alignment')).toBeInTheDocument();
    expect(screen.getByText('Great Orion Nebula Star Nursery (M42)')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Nebula' }));
    expect(screen.getByText('Great Orion Nebula Star Nursery (M42)')).toBeInTheDocument();
    expect(screen.queryByText('Jupiter & Galilean Moons Alignment')).not.toBeInTheDocument();
  });

  test('creates, edits, and deletes an observation entry', async () => {
    const user = userEvent.setup({ delay: null });
    renderWithProviders(<MissionLog />);

    // Create new observation
    await user.click(screen.getByRole('button', { name: /record new observation/i }));
    const dialog = screen.getByRole('dialog');

    await user.type(within(dialog).getByLabelText(/observation title/i), 'Andromeda Core Sighting');
    await user.type(within(dialog).getByLabelText(/celestial object/i), 'M31 Andromeda');
    await user.type(
      within(dialog).getByLabelText(/scientific notes/i),
      'Bright galactic core observed clearly through wide-field eyepiece.'
    );
    await user.click(within(dialog).getByRole('button', { name: /record observation/i }));

    expect(screen.getByText('Andromeda Core Sighting')).toBeInTheDocument();

    // Edit the newly created observation
    await user.click(screen.getByRole('button', { name: 'Edit observation Andromeda Core Sighting' }));
    const editDialog = screen.getByRole('dialog');
    const titleInput = within(editDialog).getByLabelText(/observation title/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Andromeda Galaxy Deep View');
    await user.click(within(editDialog).getByRole('button', { name: /update observation/i }));

    expect(screen.getByText('Andromeda Galaxy Deep View')).toBeInTheDocument();

    // Delete the edited observation
    await user.click(screen.getByRole('button', { name: 'Delete observation Andromeda Galaxy Deep View' }));
    const deleteDialog = screen.getByRole('dialog');
    await user.click(within(deleteDialog).getByRole('button', { name: /delete observation/i }));

    expect(screen.queryByText('Andromeda Galaxy Deep View')).not.toBeInTheDocument();
  }, 15000);
});
