export class SessionExpiredError extends Error {
  constructor() {
    super(
      'Your session is invalid or expired. Please sign in again.',
    );

    this.name = 'SessionExpiredError';
  }
}