import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AmenitiesField from '../components/create-listing/AmenitiesField';

describe('AmenitiesField Component', () => {
  it('should render label with text "Amenities"', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    expect(screen.getByText('Amenities')).toBeInTheDocument();
  });

  it('should display initial amenities value from form prop', () => {
    const mockOnChange = vi.fn();
    const amenitiesValue = 'Wi-Fi, Pool, Parking';
    render(<AmenitiesField form={{ amenities: amenitiesValue }} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue(amenitiesValue)).toBeInTheDocument();
  });

  it('should render empty TextField when amenities prop is empty', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    const textarea = screen.getByPlaceholderText('List amenities separated by commas or line breaks');
    expect(textarea).toHaveValue('');
  });

  it('should display placeholder text for amenities input', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    expect(screen.getByPlaceholderText('List amenities separated by commas or line breaks')).toBeInTheDocument();
  });

  it('should call onChange handler when textarea value changes', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    const textarea = screen.getByPlaceholderText('List amenities separated by commas or line breaks');

    fireEvent.change(textarea, { target: { value: 'Wi-Fi, Pool' } });
    expect(mockOnChange).toHaveBeenCalledWith('amenities', 'Wi-Fi, Pool');
  });

  it('should call onChange with "amenities" as the first argument', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    const textarea = screen.getByPlaceholderText('List amenities separated by commas or line breaks');

    fireEvent.change(textarea, { target: { value: 'Gym' } });
    expect(mockOnChange).toHaveBeenCalledWith('amenities', expect.any(String));
  });

  it('should render multiline TextField with 3 rows', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    const textarea = screen.getByPlaceholderText('List amenities separated by commas or line breaks');
    expect(textarea).toHaveAttribute('rows', '3');
  });

  it('should render caption with example amenities', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    expect(screen.getByText('Example: Wi-Fi, Air Conditioning, Pool, Free Parking')).toBeInTheDocument();
  });

  it('should accept amenities separated by commas', () => {
    const mockOnChange = vi.fn();
    const commaSeparatedAmenities = 'Wi-Fi, Air Conditioning, Pool, Free Parking, Gym, 24/7 Security';
    render(<AmenitiesField form={{ amenities: commaSeparatedAmenities }} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue(commaSeparatedAmenities)).toBeInTheDocument();
  });

  it('should render TextField with fullWidth', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    const textarea = screen.getByPlaceholderText('List amenities separated by commas or line breaks');
    expect(textarea).toHaveStyle({ width: '100%' });
  });

  it('should update displayed value when form prop changes', () => {
    const mockOnChange = vi.fn();
    const { rerender } = render(<AmenitiesField form={{ amenities: 'Old Amenities' }} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue('Old Amenities')).toBeInTheDocument();

    rerender(<AmenitiesField form={{ amenities: 'New Amenities' }} onChange={mockOnChange} />);
    expect(screen.queryByDisplayValue('Old Amenities')).not.toBeInTheDocument();
    expect(screen.getByDisplayValue('New Amenities')).toBeInTheDocument();
  });

  it('should handle multiple consecutive changes', () => {
    const mockOnChange = vi.fn();
    render(<AmenitiesField form={{ amenities: '' }} onChange={mockOnChange} />);
    const textarea = screen.getByPlaceholderText('List amenities separated by commas or line breaks');

    fireEvent.change(textarea, { target: { value: 'Wi-Fi' } });
    fireEvent.change(textarea, { target: { value: 'Wi-Fi, Pool' } });
    fireEvent.change(textarea, { target: { value: 'Wi-Fi, Pool, Parking' } });

    expect(mockOnChange).toHaveBeenCalledTimes(3);
    expect(mockOnChange).toHaveBeenLastCalledWith('amenities', 'Wi-Fi, Pool, Parking');
  });

  it('should handle long amenities input', () => {
    const mockOnChange = vi.fn();
    const longAmenities = 'Wi-Fi, Air Conditioning, Pool, Free Parking, Gym, 24/7 Security, Hot Tub, Game Room, Library, Rooftop Garden, Concierge Service';
    render(<AmenitiesField form={{ amenities: longAmenities }} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue(longAmenities)).toBeInTheDocument();
  });

});