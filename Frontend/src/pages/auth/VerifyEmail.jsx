import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  MailCheck,
  Mail,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  ArrowRight,
  RefreshCw,
  Clock3,
} from "lucide-react";

import AuthLayout from "../../layouts/AuthLayout.jsx";
import useAuth from "../../hooks/useAuth.js";

const feedbackStyles = {
  info: {
    container: "border-brand-400/20 bg-brand-400/5 text-muted",
    icon: "text-brand-400",
  },
  success: {
    container: "border-emerald-500/20 bg-emerald-500/5 text-emerald-500",
    icon: "text-emerald-500",
  },
  error: {
    container: "border-danger/20 bg-danger/5 text-danger",
    icon: "text-danger",
  },
};

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const { verifyEmail, resendVerification } = useAuth();

  const token = searchParams.get("token")?.trim() || "";

  const initialEmail =
    typeof location.state?.email === "string" ? location.state.email : "";

  const initialNotice =
    typeof location.state?.notice === "string" ? location.state.notice : "";

  const [email, setEmail] = useState(initialEmail);

  const [feedback, setFeedback] = useState(
    initialNotice
      ? {
          type: "info",
          message: initialNotice,
        }
      : null,
  );

  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async () => {
    if (!token || verifying) {
      return;
    }

    setFeedback(null);
    setVerifying(true);

    try {
      const verifiedUser = await verifyEmail(token);

      navigate(verifiedUser.isOnboarded ? "/home" : "/onboarding", {
        replace: true,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          "We couldn't verify this link. It may have expired or already been used. You can request a new verification link below.",
      });
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async (event) => {
    event.preventDefault();

    if (resending) {
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter your email address.",
      });

      return;
    }

    setFeedback(null);
    setResending(true);

    try {
      await resendVerification(normalizedEmail);

      setFeedback({
        type: "success",
        message:
          "If an unverified registration exists for this email address, a verification link will be sent. Please check your inbox and spam folder.",
      });
    } catch (error) {
      const status = error.response?.status;

      setFeedback({
        type: "error",
        message:
          status === 429
            ? "Too many requests. Please wait a little before requesting another verification link."
            : "We couldn't process your request right now. Please try again later.",
      });
    } finally {
      setResending(false);
    }
  };

  const clearFeedback = () => {
    if (feedback) {
      setFeedback(null);
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      description="Confirm your email address to activate your developer account."
      showThemeToggle={false}
      compact
    >
      <div className="rounded-2xl border border-border-soft bg-surface/60 p-4 shadow-xl shadow-black/[0.02] sm:p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-500/15 bg-brand-500/10 text-brand-400">
            <MailCheck size={21} />
          </div>

          <div>
            <p className="text-sm font-semibold text-heading">
              Email confirmation
            </p>

            <p className="mt-0.5 text-xs text-muted">
              One final step before you get started.
            </p>
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-4 flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs leading-5 ${feedbackStyles[feedback.type].container}`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2
                size={16}
                className={`mt-0.5 shrink-0 ${feedbackStyles[feedback.type].icon}`}
              />
            ) : (
              <AlertCircle
                size={16}
                className={`mt-0.5 shrink-0 ${feedbackStyles[feedback.type].icon}`}
              />
            )}

            <p>{feedback.message}</p>
          </div>
        )}

        {token ? (
          <div className="rounded-xl border border-border-soft bg-surface p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                <ShieldCheck size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-heading">
                  Your verification link is ready
                </p>

                <p className="mt-1 text-xs leading-5 text-muted">
                  Confirm your email address to activate your account and
                  continue to Lets-Build.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleVerify}
              disabled={verifying}
              aria-busy={verifying}
              className="group mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl hover:shadow-blue-700/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {verifying ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Verifying email...
                </>
              ) : (
                <>
                  Verify email address
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
              <ShieldCheck size={12} />
              Secure, one-time verification
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-border-soft bg-surface p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                <Mail size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-heading">
                  Need a verification link?
                </p>

                <p className="mt-1 text-xs leading-5 text-muted">
                  Enter the email address used during registration. We can send
                  another verification link if an unverified registration
                  exists.
                </p>
              </div>
            </div>
          </div>
        )}

        <form
          onSubmit={handleResend}
          className="mt-5 space-y-3"
          aria-busy={resending}
        >
          <div>
            <label
              htmlFor="verification-email"
              className="mb-1.5 block text-xs font-medium text-heading"
            >
              Email address
            </label>

            <input
              id="verification-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearFeedback();
              }}
              placeholder="you@example.com"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              className="h-10 w-full rounded-xl border border-border-soft bg-surface px-3 text-sm text-heading outline-none transition-colors placeholder:text-muted focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20"
            />
          </div>

          <button
            type="submit"
            disabled={resending}
            className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-border-soft bg-surface px-4 py-2 text-sm font-semibold text-heading transition-all duration-200 hover:border-brand-400/40 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 disabled:pointer-events-none disabled:opacity-60"
          >
            {resending ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Sending request...
              </>
            ) : (
              <>
                <RefreshCw size={15} />
                Resend verification email
              </>
            )}
          </button>
        </form>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-surface p-3">
          <Clock3 size={15} className="mt-0.5 shrink-0 text-muted" />

          <p className="text-[11px] leading-5 text-muted">
            Verification links are time-limited and can only be used once. Check
            your spam folder if the email does not appear in your inbox.
          </p>
        </div>

        <div className="mt-4 border-t border-border-soft pt-3">
          <p className="text-center text-xs text-muted">
            Already verified your email?{" "}
            <Link
              to="/login"
              className="font-semibold text-brand-400 transition-colors hover:text-brand-500 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmail;
