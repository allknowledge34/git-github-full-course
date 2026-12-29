import { render, screen } from '@testing-library/react';
import App from '../App.jsx';

describe('Core layout', () => {
  it('renders skip link, hero heading, navigation, and footer', () => {
    render(<App />);
    expect(screen.getByText(/Skip to main content/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Shaping Curious Minds for a Changing World/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Primary/i })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
