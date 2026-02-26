export const authService = {
  signIn(payload) {
    return { ...payload, ok: true };
  },
  signUp(payload) {
    return { ...payload, ok: true };
  },
  signOut() {
    return { ok: true };
  },
};

