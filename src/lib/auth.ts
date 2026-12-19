export type UserRole = "learner" | "coach";

export function verifyPin(pin: string): UserRole | null {
  const clean = pin.trim();
  const learnerPin = (process.env.LEARNER_PIN || "2019").trim();
  const coachPin = (process.env.COACH_PIN || "2026").trim();

  if (clean === coachPin) return "coach";
  if (clean === learnerPin) return "learner";
  return null;
}
