import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Navigation from '../components/Navigation';
import { AuthContext } from '../context/AuthContext';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../utils', () => ({
  apiCallPost: vi.fn().mockResolvedValue({}),
}));
