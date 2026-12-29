import { render, screen } from '@testing-library/react';
import App from '../App.jsx';

describe('App scaffold', () => {
  it('renders the university heading', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Northfield University/i })
    ).toBeInTheDocument();
  });
});
