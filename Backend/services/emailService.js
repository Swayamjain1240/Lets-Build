import nodemailer from "nodemailer";

let transporter;

const escapeHtml = (value = "") => {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
};

const getEmailConfiguration = () => {
  const host = process.env.SMTP_HOST;
  const from = process.env.SMTP_FROM;

  const port = Number(process.env.SMTP_PORT || 587);

  const frontendUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL;

  const username = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;

  if (!host || !from || !frontendUrl) {
    const error = new Error("Email service configuration is incomplete.");

    error.statusCode = 503;
    error.code = "EMAIL_SERVICE_NOT_CONFIGURED";

    throw error;
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    const error = new Error("Invalid SMTP port configuration.");

    error.statusCode = 503;
    error.code = "INVALID_SMTP_CONFIGURATION";

    throw error;
  }

  if (Boolean(username) !== Boolean(password)) {
    const error = new Error(
      "SMTP username and password must both be configured.",
    );

    error.statusCode = 503;
    error.code = "INVALID_SMTP_CONFIGURATION";

    throw error;
  }

  const secureSetting = process.env.SMTP_SECURE;

  const secure =
    secureSetting === undefined
      ? port === 465
      : secureSetting.toLowerCase() === "true";

  let normalizedFrontendUrl;

  try {
    normalizedFrontendUrl = new URL(frontendUrl).origin;
  } catch {
    const error = new Error("Invalid frontend URL configuration.");

    error.statusCode = 503;
    error.code = "INVALID_EMAIL_CONFIGURATION";

    throw error;
  }

  return {
    host,
    port,
    secure,
    from,
    username,
    password,
    frontendUrl: normalizedFrontendUrl,
  };
};

const getTransporter = () => {
  if (transporter) {
    return transporter;
  }

  const config = getEmailConfiguration();
  const configuredExpiry = Number(process.env.EMAIL_VERIFICATION_TTL_MINUTES);

  const expiryMinutes =
    Number.isInteger(configuredExpiry) &&
    configuredExpiry > 0 &&
    configuredExpiry <= 1440
      ? configuredExpiry
      : 30;

  transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,

    auth: config.username
      ? {
          user: config.username,
          pass: config.password,
        }
      : undefined,

    tls: {
      minVersion: "TLSv1.2",
    },

    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });

  return transporter;
};

export const verifySmtpConnection = async () => {
  const mailer = getTransporter();

  return await mailer.verify();
};

export const sendVerificationEmail = async ({ to, name, token }) => {
  if (typeof to !== "string" || !to.trim()) {
    throw new Error("A recipient email address is required.");
  }

  if (typeof token !== "string" || !/^[a-f0-9]{64}$/i.test(token)) {
    throw new Error("A valid verification token is required.");
  }

  const config = getEmailConfiguration();

  const verificationUrl = new URL("/verify-email", config.frontendUrl);

  verificationUrl.searchParams.set("token", token);

  const safeName = escapeHtml(name || "there");

  const mailer = getTransporter();

  await mailer.sendMail({
    from: config.from,
    to: to.trim(),

    subject: "Verify your Let's Build email address",

    text: [
      `Hello ${name || "there"},`,
      "",
      "Thank you for joining Let's Build.",
      "",
      "Please verify your email address by opening this link:",
      verificationUrl.toString(),
      "",
      "This link expires in 30 minutes.",
      "",
      "If you did not request this account, you can ignore this email.",
      "",
      "Let's Build",
    ].join("\n"),

    html: `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Verify your email</title>
        </head>

        <body style="margin:0;padding:32px 16px;background-color:#f6fafd;font-family:Arial,Helvetica,sans-serif;color:#10233a;">
          <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #dce6ef;border-radius:20px;overflow:hidden;">

            <div style="padding:32px 28px;text-align:center;background:linear-gradient(120deg,#073b8d,#087ef5,#00afaf);">
              <h1 style="margin:0;color:#ffffff;font-size:26px;">
                Let's Build
              </h1>

              <p style="margin:10px 0 0;color:#e0f7ff;font-size:14px;">
                Discover. Connect. Build together.
              </p>
            </div>

            <div style="padding:32px 28px;">
              <h2 style="margin:0 0 16px;font-size:23px;color:#10233a;">
                Verify your email address
              </h2>

              <p style="font-size:15px;line-height:1.7;color:#52667d;">
                Hello ${safeName},
              </p>

              <p style="font-size:15px;line-height:1.7;color:#52667d;">
                Thank you for creating your Let's Build account.
                Please confirm that you own this email address to continue.
              </p>

              <div style="margin:30px 0;text-align:center;">
                <a
                  href="${verificationUrl.toString()}"
                  style="display:inline-block;padding:14px 26px;border-radius:12px;background-color:#1748da;color:#ffffff;text-decoration:none;font-size:15px;font-weight:bold;"
                >
                  Verify email address
                </a>
              </div>

              <p style="font-size:13px;line-height:1.7;color:#64788c;">
                This verification link expires in 30 minutes and can only be used once.
              </p>

              <p style="font-size:13px;line-height:1.7;color:#64788c;">
                If the button does not work, copy and paste this link into your browser:
              </p>

              <p style="font-size:12px;line-height:1.7;word-break:break-all;color:#087ef5;">
                ${verificationUrl.toString()}
              </p>

              <p style="margin-top:28px;font-size:13px;line-height:1.7;color:#64788c;">
                If you did not request this account, you can safely ignore this email.
              </p>
            </div>

            <div style="padding:20px 28px;background-color:#f6fafd;border-top:1px solid #dce6ef;text-align:center;">
              <p style="margin:0;font-size:12px;color:#64788c;">
                Let's Build · Developer collaboration platform
              </p>
            </div>

          </div>
        </body>
      </html>
    `,
  });

  return true;
};
