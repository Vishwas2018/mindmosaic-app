import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App.jsx';
import { AuthProvider } from '../hooks/authContext.jsx';

function renderWithRouter(initialEntries = ['/'], auth = { initialUser: null, initialIsLoggedIn: false }) {
  return render(
    <AuthProvider {...auth}>
      <MemoryRouter initialEntries={initialEntries}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe('Router smoke tests', () => {
  it('landing page renders with primary CTA', () => {
    renderWithRouter(['/']);
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
  });

  it('landing CTA navigates to protected flow and redirects to auth when logged out', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/']);

    await user.click(screen.getByRole('button', { name: /start free sample/i }));

    expect(await screen.findByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  });

  it('protected exam route renders exam when authenticated (direct navigation)', async () => {
    renderWithRouter(['/exam/r1'], {
      initialUser: { email: 'test@example.com', name: 'test', grade: 5 },
      initialIsLoggedIn: true,
    });

    expect(await screen.findByText(/question 1 of/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /review & submit/i })).toBeInTheDocument();
  });

  it('My Results route shows attempts and navigates to result details', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/my-results'], {
      initialUser: { email: 'test@example.com', name: 'test', grade: 5 },
      initialIsLoggedIn: true,
    });

    expect(await screen.findByRole('heading', { name: /my results/i })).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: /view/i })[0]);
    expect(await screen.findByText(/back to hub/i)).toBeInTheDocument();
  });
});

