// Government accounts are not self-service. Only emails listed in
// GOVERNMENT_EMAILS (comma separated) may take the government role. The email
// is OTP-verified at login, so the allowlist is the verification step.
// An empty or missing list means nobody can become a government user.
const allowlist = (): Set<string> =>
    new Set(
        (process.env.GOVERNMENT_EMAILS || "")
            .split(",")
            .map((email) => email.trim().toLowerCase())
            .filter(Boolean)
    );

export const isAuthorisedGovernmentEmail = (email: unknown): boolean =>
    typeof email === "string" && allowlist().has(email.trim().toLowerCase());
