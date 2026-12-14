export interface ProfileRepository {
  updateDisplayName(name: string): Promise<string>;

  changePassword(
    currentPassword: string,
    newPassword: string,
  ): Promise<void>;
}