'use client';

import {
  useRef,
  useState,
  type FormEvent,
} from 'react';

import { useRouter } from 'next/navigation';

import {
  UpdateDisplayNameUseCase,
  ChangePasswordUseCase,
} from '../../application/profile.use-cases';

import { SupabaseProfileRepository } from '../../infrastructure/supabase/profile.repository';
import { nameInitials } from '../../domain/name-initials';

interface ProfileMenuProps {
  displayName: string;
  email: string;
}

export function ProfileMenu({
  displayName,
  email,
}: ProfileMenuProps) {
  const router = useRouter();

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const [name, setName] = useState(displayName);
  const [draftName, setDraftName] =
    useState(displayName);

  const [currentPassword, setCurrentPassword] =
    useState('');

  const [newPassword, setNewPassword] =
    useState('');

  const [confirmPassword, setConfirmPassword] =
    useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [saving, setSaving] =
    useState<'name' | 'password' | null>(null);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loading = saving !== null;

  const initial = nameInitials(name);

  function clearPasswords() {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPassword(false);
  }

  function openProfile() {
    setDraftName(name);
    setError('');
    setSuccess('');
    clearPasswords();

    dialogRef.current?.showModal();
  }

  function closeProfile() {
    if (loading) return;

    clearPasswords();
    setError('');
    setSuccess('');

    dialogRef.current?.close();
  }

  async function handleUpdateName(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (loading) return;

    setSaving('name');
    setError('');
    setSuccess('');

    try {
      const repository =
        new SupabaseProfileRepository();

      const useCase =
        new UpdateDisplayNameUseCase(repository);

      const updatedName =
        await useCase.execute(draftName);

      setName(updatedName);
      setDraftName(updatedName);

      setSuccess(
        'Your display name has been updated.',
      );

      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Unable to update your name.',
      );
    } finally {
      setSaving(null);
    }
  }

  async function handleChangePassword(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (loading) return;

    setSaving('password');
    setError('');
    setSuccess('');

    try {
      const repository =
        new SupabaseProfileRepository();

      const useCase =
        new ChangePasswordUseCase(repository);

      await useCase.execute(
        currentPassword,
        newPassword,
        confirmPassword,
      );

      clearPasswords();

      setSuccess(
        'Your password has been changed successfully.',
      );

      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Unable to change your password.',
      );
    } finally {
      setSaving(null);
    }
  }

  return (
    <>
      {/* Dashboard profile button */}
      <button
        type="button"
        onClick={openProfile}
        aria-haspopup="dialog"
        className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition hover:bg-white"
      >
        {/* Compact profile circle */}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
          {initial}
        </span>

        {/* Poppins Bold profile name */}
        <span
          style={{
            fontFamily: 'var(--font-poppins), sans-serif',
          }}
          className="max-w-24 truncate text-sm font-bold text-[#101828] sm:max-w-40"
        >
          {name}
        </span>

        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 text-[#667085]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            d="m6 9 6 6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Profile settings dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="profile-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          closeProfile();
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-24px)] max-w-[820px] overflow-y-auto rounded-[24px] border border-[#E5E7EB] bg-white p-0 text-[#101828] shadow-2xl backdrop:bg-[#101828]/30 backdrop:backdrop-blur-[3px]"
      >

        {/* Dialog header */}
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E5E7EB] bg-white px-5 py-4 sm:px-6">
          <div>
            <h2
              id="profile-dialog-title"
              className="text-xl font-semibold tracking-tight"
            >
              Account settings
            </h2>

            <p className="mt-1 text-xs text-[#667085]">
              Manage your profile and account security.
            </p>
          </div>

          <button
            type="button"
            aria-label="Close profile"
            onClick={closeProfile}
            disabled={loading}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#667085] hover:bg-gray-200 disabled:opacity-50"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div className="space-y-5 p-5 sm:p-6">

          {/* Profile identity */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl font-semibold text-blue-700">
              {initial}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-semibold tracking-tight">
                {name}
              </h3>

              <p className="mt-1 break-all text-sm text-[#667085]">
                {email}
              </p>

              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                Personal account
              </span>
            </div>
          </div>

          {/* Profile notifications */}
          {error && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              <span className="break-words">
                {error}
              </span>

              <button
                type="button"
                aria-label="Dismiss error"
                onClick={() => setError('')}
                className="shrink-0 text-lg leading-none"
              >
                ×
              </button>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-lg bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700"
            >
              <span>{success}</span>

              <button
                type="button"
                aria-label="Dismiss message"
                onClick={() => setSuccess('')}
                className="shrink-0 text-lg leading-none"
              >
                ×
              </button>
            </div>
          )}

          {/* Responsive settings layout */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-0">

            {/* Personal information */}
            <form
              onSubmit={handleUpdateName}
              className="space-y-3 md:pr-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                  </svg>
                </span>

                <div>
                  <h3 className="text-sm font-semibold">
                    Personal information
                  </h3>

                  <p className="mt-0.5 text-xs text-[#667085]">
                    Update your display name.
                  </p>
                </div>
              </div>

              {/* Display name */}
              <div>
                <label
                  htmlFor="profile-name"
                  className="mb-1.5 block text-xs font-medium text-[#344054]"
                >
                  Display name
                </label>

                <input
                  id="profile-name"
                  type="text"
                  value={draftName}
                  onChange={(event) =>
                    setDraftName(event.target.value)
                  }
                  autoComplete="name"
                  maxLength={60}
                  required
                  disabled={loading}
                  className="tf-input"
                />
              </div>

              {/* Read-only email */}
              <div>
                <label
                  htmlFor="profile-email"
                  className="mb-1.5 block text-xs font-medium text-[#344054]"
                >
                  Email address
                </label>

                <div className="relative">
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    readOnly
                    className="tf-input cursor-not-allowed bg-[#F8FAFC] pr-10 text-[#667085]"
                  />

                  <svg
                    viewBox="0 0 24 24"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="14"
                      height="11"
                      rx="2"
                    />

                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </div>

                <p className="mt-1.5 text-xs leading-5 text-[#667085]">
                  Your email address cannot be changed here.
                </p>
              </div>

              <button
                type="submit"
                disabled={
                  loading ||
                  !draftName.trim() ||
                  draftName.trim() === name
                }
                className="tf-button w-full"
              >
                {saving === 'name'
                  ? 'Saving...'
                  : 'Save changes'}
              </button>
            </form>

            {/* Password settings */}
            <form
              onSubmit={handleChangePassword}
              className="space-y-3 border-t border-[#E5E7EB] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold">
                    Account security
                  </h3>

                  <p className="mt-0.5 text-xs text-[#667085]">
                    Change your password.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous,
                    )
                  }
                  className="text-xs font-medium text-blue-600"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {/* Current password */}
              <div>
                <label
                  htmlFor="current-password"
                  className="mb-1.5 block text-xs font-medium text-[#344054]"
                >
                  Current password
                </label>

                <input
                  id="current-password"
                  type={
                    showPassword ? 'text' : 'password'
                  }
                  value={currentPassword}
                  onChange={(event) =>
                    setCurrentPassword(event.target.value)
                  }
                  autoComplete="current-password"
                  placeholder="Enter current password"
                  required
                  disabled={loading}
                  className="tf-input"
                />
              </div>

              {/* New password */}
              <div>
                <label
                  htmlFor="new-password"
                  className="mb-1.5 block text-xs font-medium text-[#344054]"
                >
                  New password
                </label>

                <input
                  id="new-password"
                  type={
                    showPassword ? 'text' : 'password'
                  }
                  value={newPassword}
                  onChange={(event) =>
                    setNewPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  minLength={8}
                  required
                  disabled={loading}
                  className="tf-input"
                />
              </div>

              {/* Confirm password */}
              <div>
                <label
                  htmlFor="confirm-new-password"
                  className="mb-1.5 block text-xs font-medium text-[#344054]"
                >
                  Confirm password
                </label>

                <input
                  id="confirm-new-password"
                  type={
                    showPassword ? 'text' : 'password'
                  }
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  placeholder="Confirm new password"
                  minLength={8}
                  required
                  disabled={loading}
                  className="tf-input"
                />
              </div>

              <button
                type="submit"
                disabled={
                  loading ||
                  !currentPassword ||
                  !newPassword ||
                  !confirmPassword
                }
                className="tf-button w-full"
              >
                {saving === 'password'
                  ? 'Updating password...'
                  : 'Change password'}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
            <p className="text-xs text-[#667085]">
              TaskFlow · Account settings
            </p>

            <button
              type="button"
              onClick={closeProfile}
              disabled={loading}
              className="tf-button-secondary"
            >
              Done
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}