import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Loader } from '../Loader';
import { ErrorMessage } from '../ErrorMessage';
import { EmptyState } from '../EmptyState';
import { StatCard } from '../StatCard';
import { ErrorBoundary } from '../ErrorBoundary';
import { Globe } from 'lucide-react';

function BrokenComponent({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error('Telemetry sensor failure');
  }
  return <div>Recovered Telemetry View</div>;
}

describe('Status & Feedback UI Components', () => {
  test('Loader renders accessible status message', () => {
    render(<Loader message="Loading star charts..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading star charts...');
  });

  test('ErrorMessage renders message and triggers retry callback', async () => {
    const user = userEvent.setup();
    const onRetry = jest.fn();
    render(<ErrorMessage message="API timeout" onRetry={onRetry} />);

    expect(screen.getByText('API timeout')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /retry connection/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test('EmptyState renders custom actionText and triggers onAction', async () => {
    const user = userEvent.setup();
    const onAction = jest.fn();
    render(
      <EmptyState
        title="Nothing found"
        description="Try another filter."
        actionText="Clear Filters"
        onAction={onAction}
      />
    );

    expect(screen.getByText('Nothing found')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear Filters' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  test('StatCard renders label, value, subtext, and LIVE badge', () => {
    render(<StatCard label="ISS Altitude" value="418 km" subtext="Orbiting Earth" icon={Globe} isLive />);
    expect(screen.getByText('ISS Altitude')).toBeInTheDocument();
    expect(screen.getByText('418 km')).toBeInTheDocument();
    expect(screen.getByText('LIVE')).toBeInTheDocument();
  });

  test('ErrorBoundary catches child rendering error and recovers on reset', async () => {
    const user = userEvent.setup();
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const { rerender } = render(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Telemetry sensor failure');

    rerender(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    await user.click(screen.getByRole('button', { name: /reload module/i }));
    expect(screen.getByText('Recovered Telemetry View')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
