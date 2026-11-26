import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Hero from './Hero';

describe('Hero', () => {
  it('shows NVIDIA Inception program membership with an official program link', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'NVIDIA Inception program member' })).toHaveAttribute(
      'href',
      'https://www.nvidia.com/en-us/startups/',
    );
    expect(screen.getByRole('img', { name: 'NVIDIA Inception program member' })).toHaveAttribute(
      'src',
      '/brand/nvidia-inception-program-badge.svg',
    );
  });

  it('leads with metacognitive AI and broadens the company offering', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1, name: /think beyond the prompt/i })).toBeVisible();
    expect(screen.getByText(/custom runtimes, applications, Linux systems, and hardware/i)).toBeVisible();
    expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '#project-inquiry');
    expect(screen.getByRole('link', { name: 'See Omega 3.0 proof' })).toHaveAttribute('href', '/omega-3/');
  });
});
