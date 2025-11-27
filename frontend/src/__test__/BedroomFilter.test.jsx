import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BedroomFilter from '../components/search-filters/BedroomFilter';

describe('BedroomFilter Component', () => {
  it('should render label "Number of Bedrooms"', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    expect(screen.getByText('Number of Bedrooms')).toBeInTheDocument();
  });

  it('should render Min and Max TextFields', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    expect(screen.getByLabelText('Min')).toBeInTheDocument();
    expect(screen.getByLabelText('Max')).toBeInTheDocument();
  });

  it('should display initial Min value', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');
    expect(minInput).toHaveValue(2);
  });

  it('should display initial Max value', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const maxInput = screen.getByLabelText('Max');
    expect(maxInput).toHaveValue(5);
  });

  it('should call onChange when Min value changes', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '3' } });
    expect(mockOnChange).toHaveBeenCalledWith([3, 5]);
  });

  it('should call onChange when Max value changes', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const maxInput = screen.getByLabelText('Max');

    fireEvent.change(maxInput, { target: { value: '7' } });
    expect(mockOnChange).toHaveBeenCalledWith([2, 7]);
  });

  it('should accept 0 as minimum value for Min field', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '0' } });
    expect(mockOnChange).toHaveBeenCalledWith([0, '']);
  });

  it('should accept 0 as minimum value for Max field', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const maxInput = screen.getByLabelText('Max');

    fireEvent.change(maxInput, { target: { value: '0' } });
    expect(mockOnChange).toHaveBeenCalledWith(['', 0]);
  });

  it('should convert empty string to empty string for Min field', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '' } });
    expect(mockOnChange).toHaveBeenCalledWith(['', 5]);
  });

  it('should convert empty string to empty string for Max field', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const maxInput = screen.getByLabelText('Max');

    fireEvent.change(maxInput, { target: { value: '' } });
    expect(mockOnChange).toHaveBeenCalledWith([2, '']);
  });

  it('should preserve Max value when Min changes', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[1, 10]} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '5' } });
    expect(mockOnChange).toHaveBeenCalledWith([5, 10]);
  });

  it('should preserve Min value when Max changes', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={[2, 8]} onChange={mockOnChange} />);
    const maxInput = screen.getByLabelText('Max');

    fireEvent.change(maxInput, { target: { value: '6' } });
    expect(mockOnChange).toHaveBeenCalledWith([2, 6]);
  });

  it('should handle large number inputs', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '100' } });
    expect(mockOnChange).toHaveBeenCalledWith([100, '']);
  });

  it('should display empty string values', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');
    const maxInput = screen.getByLabelText('Max');

    expect(minInput).toHaveValue(null);
    expect(maxInput).toHaveValue(null);
  });

  it('should render number type TextFields', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');
    const maxInput = screen.getByLabelText('Max');

    expect(minInput).toHaveAttribute('type', 'number');
    expect(maxInput).toHaveAttribute('type', 'number');
  });

  it('should update Min value when value prop changes', () => {
    const mockOnChange = vi.fn();
    const { rerender } = render(<BedroomFilter value={[2, 5]} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');
    expect(minInput).toHaveValue(2);

    rerender(<BedroomFilter value={[4, 5]} onChange={mockOnChange} />);
    expect(minInput).toHaveValue(4);
  });

  it('should handle multiple consecutive Min changes', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '1' } });
    fireEvent.change(minInput, { target: { value: '2' } });
    fireEvent.change(minInput, { target: { value: '3' } });

    expect(mockOnChange).toHaveBeenCalledTimes(3);
    expect(mockOnChange).toHaveBeenLastCalledWith([3, '']);
  });

  it('should convert string input to number for Min field', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const minInput = screen.getByLabelText('Min');

    fireEvent.change(minInput, { target: { value: '5' } });
    const callArgs = mockOnChange.mock.calls[0][0];
    expect(typeof callArgs[0]).toBe('number');
  });

  it('should convert string input to number for Max field', () => {
    const mockOnChange = vi.fn();
    render(<BedroomFilter value={['', '']} onChange={mockOnChange} />);
    const maxInput = screen.getByLabelText('Max');

    fireEvent.change(maxInput, { target: { value: '10' } });
    const callArgs = mockOnChange.mock.calls[0][0];
    expect(typeof callArgs[1]).toBe('number');
  });
});