import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErrorBanner } from '../components/common/ErrorBanner';

describe('ErrorBanner Component', () => {
  it('should not render when message prop is not provided', () => {
    const { container } = render(<ErrorBanner />);
    expect(container.firstChild).toBeNull();
  });

  it('should not render when message is an empty string', () => {
    const { container } = render(<ErrorBanner message="" />);
    expect(container.firstChild).toBeNull();
  });

  it('should render error message when message prop is provided', () => {
    const errorMsg = 'Something went wrong';
    render(<ErrorBanner message={errorMsg} />);
    expect(screen.getByText(errorMsg)).toBeInTheDocument();
  });

  it('should handle long error messages', () => {
    const longError = 'This is a very long error message that contains multiple lines and special characters: !@#$%';
    render(<ErrorBanner message={longError} />);
    expect(screen.getByText(longError)).toBeInTheDocument();
  });

  it('should update when message prop changes', () => {
    const { rerender } = render(<ErrorBanner message="First error" />);
    expect(screen.getByText('First error')).toBeInTheDocument();

    rerender(<ErrorBanner message="Second error" />);
    expect(screen.queryByText('First error')).not.toBeInTheDocument();
    expect(screen.getByText('Second error')).toBeInTheDocument();
  });

  it('should hide when message changes from filled to empty', () => {
    const { rerender, container } = render(<ErrorBanner message="Error message" />);
    expect(screen.getByText('Error message')).toBeInTheDocument();

    rerender(<ErrorBanner message="" />);
    expect(container.firstChild).toBeNull();
  });

  it('should not render when message is null', () => {
    const { container } = render(<ErrorBanner message={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('should not render when message is undefined', () => {
    const { container } = render(<ErrorBanner message={undefined} />);
    expect(container.firstChild).toBeNull();
  });
});