import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ThumbnailField from '../components/create-listing/ThumbnailField';

describe('ThumbnailField Component', () => {
  it('should render label with text "Thumbnail (Image URL or YouTube URL)"', () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: '' }} onChange={mockOnChange} />);
    expect(screen.getByText('Thumbnail (Image URL or YouTube URL)')).toBeInTheDocument();
  });

  it('should display initial thumbnail value from form prop', () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: 'https://example.com/image.jpg' }} onChange={mockOnChange} />);
    const input = screen.getByDisplayValue('https://example.com/image.jpg');
    expect(input).toBeInTheDocument();
  });

  it('should display placeholder text in input field', () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: '' }} onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText('Enter image URL or YouTube video URL');
    expect(input).toBeInTheDocument();
  });

  it('should call onChange with "thumbnail" as the first argument', async () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: '' }} onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText('Enter image URL or YouTube video URL');

    await userEvent.type(input, 'test');
    expect(mockOnChange).toHaveBeenCalledWith('thumbnail', expect.any(String));
  });

  it('should render caption with YouTube URL example', () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: '' }} onChange={mockOnChange} />);
    expect(screen.getByText(/Supports image URLs or YouTube links/)).toBeInTheDocument();
    expect(screen.getByText(/https:\/\/www\.youtube\.com\/watch\?v=/)).toBeInTheDocument();
  });

  it('should have TextField with fullWidth set', () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: '' }} onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText('Enter image URL or YouTube video URL');
    expect(input).toHaveStyle({ width: '100%' });
  });

  it('should accept and display YouTube URLs', async () => {
    const mockOnChange = vi.fn();
    const youtubeUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
    render(<ThumbnailField form={{ thumbnail: youtubeUrl }} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue(youtubeUrl)).toBeInTheDocument();
  });

  it('should accept and display image URLs', async () => {
    const mockOnChange = vi.fn();
    const imageUrl = 'https://example.com/property.jpg';
    render(<ThumbnailField form={{ thumbnail: imageUrl }} onChange={mockOnChange} />);
    expect(screen.getByDisplayValue(imageUrl)).toBeInTheDocument();
  });

  it('should handle multiple consecutive changes', async () => {
    const mockOnChange = vi.fn();
    render(<ThumbnailField form={{ thumbnail: '' }} onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText('Enter image URL or YouTube video URL');

    fireEvent.change(input, { target: { value: 'https://example.com/1.jpg' } });
    fireEvent.change(input, { target: { value: 'https://example.com/2.jpg' } });
    fireEvent.change(input, { target: { value: 'https://example.com/3.jpg' } });

    expect(mockOnChange).toHaveBeenCalledTimes(3);
  });
});