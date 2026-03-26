import { render, screen } from '@testing-library/react';

import ErrorPage from './page';

describe('ErrorPage', () => {
  it('renders an accessible recovery link', () => {
    render(<ErrorPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /something went wrong\./i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /back to the starter/i
      })
    ).toHaveAttribute('href', '/');
  });
});
