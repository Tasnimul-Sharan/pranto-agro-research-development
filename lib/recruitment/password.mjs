export async function changePassword(request, values) {
  const { currentPassword, newPassword, confirmPassword } = values;
  if (!currentPassword) throw new Error("Enter your current password.");
  if (typeof newPassword !== "string" || newPassword.length < 12) throw new Error("Use at least 12 characters for the new password.");
  if (newPassword !== confirmPassword) throw new Error("New passwords do not match.");
  if (newPassword === currentPassword) throw new Error("Choose a different new password.");
  await request("/api/admin/password", {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
  });
}
