
import { createHash, randomBytes } from "node:crypto";

const TOKEN_BYTES = 32;
const DEFAULT_EXPIRY_MINUTES = 30;

export const hashEmailVerificationToken = (token) => {
  if (
    typeof token !== "string" ||
    !/^[a-f0-9]{64}$/i.test(token)
  ) {
    return null;
  }

  return createHash("sha256")
    .update(token, "utf8")
    .digest("hex");
};

export const generateEmailVerificationToken = () => {
  const token = randomBytes(TOKEN_BYTES).toString("hex");

  const tokenHash = hashEmailVerificationToken(token);

  const configuredExpiry = Number(
    process.env.EMAIL_VERIFICATION_TTL_MINUTES
  );

  const expiryMinutes =
    Number.isInteger(configuredExpiry) &&
    configuredExpiry > 0 &&
    configuredExpiry <= 1440
      ? configuredExpiry
      : DEFAULT_EXPIRY_MINUTES;

  const expiresAt = new Date(
    Date.now() + expiryMinutes * 60 * 1000
  );

  return {
    token,
    tokenHash,
    expiresAt,
  };
};
