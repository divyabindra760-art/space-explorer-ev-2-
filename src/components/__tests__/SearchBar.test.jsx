import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from '../SearchBar';

function ControlledSearchWrapper({ initial = '' }) {
  const [value, setValue] = useState(initial);
  return <SearchBar value={value} onChange={setValue} placeholder="Search planets..." />;
}

describe('SearchBar', () => {
  test('calls onChange when user types and clears input with clear button', async () => {
    const user = userEvent.setup();
    render(<ControlledSearchWrapper />);

    const input = screen.getByPlaceholderText('Search planets...');
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();

    await user.type(input, 'Saturn');
    expect(input).toHaveValue('Saturn');

    const clearButton = screen.getByRole('button', { name: 'Clear search' });
    await user.click(clearButton);

    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
  });
});
