import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '../Pagination';

describe('Pagination', () => {
  test('renders nothing when totalItems is 0', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} totalItems={0} itemsPerPage={4} onPageChange={jest.fn()} />
    );
    expect(container.firstChild).toBeNull();
  });

  test('navigates between pages and disables boundary buttons', async () => {
    const user = userEvent.setup();
    const onPageChange = jest.fn();
    const onItemsPerPageChange = jest.fn();

    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        totalItems={10}
        itemsPerPage={4}
        onPageChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
      />
    );

    expect(screen.getByRole('button', { name: 'Previous Page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Go to page 1' })).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByRole('button', { name: 'Next Page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);

    await user.click(screen.getByRole('button', { name: 'Go to page 3' }));
    expect(onPageChange).toHaveBeenCalledWith(3);

    await user.selectOptions(screen.getByLabelText('Items per page'), '8');
    expect(onItemsPerPageChange).toHaveBeenCalledWith(8);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});
