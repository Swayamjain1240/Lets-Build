
import validator from "validator";

const createValidationError = (message, code) => {
  const error = new Error(message);
  error.statusCode = 400;
  error.code = code;
  return error;
};

export const validateSignupInput = ({
  name,
  email,
  password,
} = {}) => {
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    throw createValidationError(
      "Please provide valid name, email and password values.",
      "INVALID_INPUT"
    );
  }

  const normalizedName = name
    .normalize("NFC")
    .trim()
    .replace(/\s+/gu, " ");

  const normalizedEmail = email.trim().toLowerCase();

  const namePattern =
    /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;

  const nameLength = Array.from(normalizedName).length;

  if (nameLength < 2 || nameLength > 80) {
    throw createValidationError(
      "Full name must contain between 2 and 80 characters.",
      "INVALID_NAME"
    );
  }

  if (!namePattern.test(normalizedName)) {
    throw createValidationError(
      "Full name can contain only letters, spaces, hyphens, apostrophes and periods.",
      "INVALID_NAME"
    );
  }

  if (
    !validator.isEmail(normalizedEmail, {
      allow_display_name: false,
      allow_utf8_local_part: true,
      require_tld: true,
      allow_ip_domain: false,
      allow_underscores: false,
    })
  ) {
    throw createValidationError(
      "Please enter a valid email address.",
      "INVALID_EMAIL"
    );
  }

  if (password.length < 6) {
    throw createValidationError(
      "Password must contain at least 6 characters.",
      "INVALID_PASSWORD"
    );
  }

  return {
    name: normalizedName,
    email: normalizedEmail,
    password,
  };
};
