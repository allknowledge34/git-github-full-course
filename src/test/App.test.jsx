import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';

describe('Northfield University Landing Page', () => {
  it('renders core landmarks and all major sections', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Shaping Curious Minds for a Changing World/i,
      })
    ).toBeInTheDocument();

    const sectionHeadings = [
      /A Tradition of Discovery/i,
      /Programs Designed for Depth and Impact/i,
      /An Education That Balances Rigor and Belonging/i,
      /Where Lifelong Friendships Meet Intellectual Energy/i,
      /Purpose-Built Spaces for Research and Performance/i,
      /Stories from the Northfield Community/i,
      /Begin Your Chapter at Northfield/i,
      /Connect with Our Admissions Office/i,
    ];

    for (const heading of sectionHeadings) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
    }
  });

  it('toggles mobile navigation menu aria-expanded state', () => {
    render(<App />);

    const toggleButton = screen.getByLabelText(/Open menu/i);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(toggleButton).toHaveAttribute('aria-label', 'Close menu');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('filters academic programs by category', async () => {
    const user = userEvent.setup();
    render(<App />);

    const filterGroup = screen.getByRole('group', {
      name: /Filter academic programs by level/i,
    });

    await user.click(within(filterGroup).getByRole('button', { name: 'Research' }));
    expect(
      screen.getByRole('heading', { name: /Climate Systems & Renewable Energy/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', {
        name: /Computer Science & Artificial Intelligence/i,
      })
    ).not.toBeInTheDocument();

    await user.click(within(filterGroup).getByRole('button', { name: 'All' }));
    expect(
      screen.getByRole('heading', {
        name: /Computer Science & Artificial Intelligence/i,
      })
    ).toBeInTheDocument();
  });

  it('opens and closes the program details dialog', async () => {
    const user = userEvent.setup();
    render(<App />);

    const detailButtons = screen.getAllByRole('button', {
      name: /View curriculum highlights/i,
    });
    await user.click(detailButtons[0]);

    expect(
      screen.getByRole('heading', { name: /Curriculum Highlights/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /Close program details/i })
    );
    expect(
      screen.queryByRole('heading', { name: /Curriculum Highlights/i })
    ).not.toBeInTheDocument();
  });

  it('validates and submits the admissions inquiry form', async () => {
    const user = userEvent.setup();
    render(<App />);

    const submitBtn = screen.getByRole('button', { name: /Submit Request/i });
    await user.click(submitBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(
      /Please enter your full name/i
    );

    await user.type(screen.getByLabelText(/Full Name/i), 'Samira Chen');
    await user.type(screen.getByLabelText(/Email Address/i), 'invalid-email');
    await user.click(submitBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(
      /Please enter a valid email address/i
    );

    await user.clear(screen.getByLabelText(/Email Address/i));
    await user.type(screen.getByLabelText(/Email Address/i), 'samira@example.edu');
    await user.click(submitBtn);

    expect(screen.getByRole('status')).toHaveTextContent(
      /Inquiry Received, Samira Chen/i
    );
  });

  it('renders valid alt attributes and sources on all images', () => {
    const { container } = render(<App />);
    const images = container.querySelectorAll('img');
    expect(images.length).toBeGreaterThanOrEqual(5);

    images.forEach((img) => {
      expect(img.getAttribute('src')).toBeTruthy();
      expect(img.hasAttribute('alt')).toBe(true);
    });
  });
});
