import { render, screen } from '@testing-library/react';

import Home from './page';

describe('Home', () => {
  it('renders the starter heading and useful commands', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /start from a clean, production-ready next\.js baseline\./i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /useful commands/i
      })
    ).toBeInTheDocument();

    expect(screen.getByText('npm run check')).toBeInTheDocument();
  });
});
