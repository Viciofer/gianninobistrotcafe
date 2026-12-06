export function validateNewPassword(pwd: string, confirm: string): string | null {
  if (pwd.length < 10) return "La password deve avere almeno 10 caratteri.";
  if (pwd !== confirm) return "Le due password non coincidono.";
  return null;
}
