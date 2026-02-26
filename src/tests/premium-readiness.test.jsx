import { Suspense, lazy } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../hooks/authContext.jsx';
import { AppRoutes } from '../App.jsx';

function renderApp(initialEntries = ['/'], auth = { initialUser: null, initialIsLoggedIn: false }) {
  return render(
    <AuthProvider {...auth}>
      <MemoryRouter initialEntries={initialEntries}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe('Premium readiness routes and a11y', () => {
  it('renders suspense fallback and then resolves lazy content', async () => {
    const Lazy = lazy(() =>
      new Promise((resolve) => setTimeout(() => resolve({ default: () => <div>Lazy Ready</div> }), 10)),
    );
    render(
      <Suspense fallback={<div>Loading route...</div>}>
        <Lazy />
      </Suspense>,
    );
    expect(screen.getByText(/loading route/i)).toBeInTheDocument();
    expect(await screen.findByText(/lazy ready/i)).toBeInTheDocument();
  });

  it('renders NotFound page for unknown route', async () => {
    renderApp(['/totally-missing']);
    expect(await screen.findByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });

  it('shows friendly state for missing results deep link', async () => {
    renderApp(['/results/missing-attempt'], {
      initialUser: { email: 'x@example.com', name: 'x', grade: 5 },
      initialIsLoggedIn: true,
    });
    expect(await screen.findByText(/result not found/i)).toBeInTheDocument();
  });

  it('exam review modal has accessible dialog semantics and focusable actions', async () => {
    const user = userEvent.setup();
    renderApp(['/exam/r1'], {
      initialUser: { email: 'a@example.com', name: 'a', grade: 5 },
      initialIsLoggedIn: true,
    });

    await screen.findByText(/question 1 of/i);
    await user.click(screen.getByRole('button', { name: /review & submit/i }));

    const dialog = await screen.findByRole('dialog', { name: /review submission/i });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /go back/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit exam/i })).toBeInTheDocument();
  });
});
