import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Eye,
  EyeOff,
  LockKeyhole,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

import AuthLayout from "../../layouts/AuthLayout.jsx";
import Input from "../../components/common/Input.jsx";
import { gsap, useGSAP } from "../../lib/gsap.js";
import useAuth from "../../hooks/useAuth.js";

const FULL_NAME_PATTERN = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;

const Signup = () => {
  const formRef = useRef(null);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const confirmationStarted = formData.confirmPassword.length > 0;

  const passwordsMatch =
    confirmationStarted && formData.password === formData.confirmPassword;

  const passwordsDoNotMatch = confirmationStarted && !passwordsMatch;

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(".auth-field", {
        opacity: 0,
        y: 12,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
      });
    },
    { scope: formRef },
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const normalizedName = formData.name
      .normalize("NFC")
      .trim()
      .replace(/\s+/gu, " ");

    const nameLength = Array.from(normalizedName).length;

    if (nameLength < 2 || nameLength > 80) {
      setError("Full name must contain between 2 and 80 characters.");
      return;
    }

    if (!FULL_NAME_PATTERN.test(normalizedName)) {
      setError(
        "Full name can contain only letters, spaces, hyphens, apostrophes and periods.",
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const email = formData.email.trim().toLowerCase();

    setLoading(true);

    try {
      const signupResult = await signup({
        name: normalizedName,
        email,
        password: formData.password,
      });

      navigate("/verify-email", {
        replace: true,
        state: {
          email: signupResult.email,
          notice:
            "Your registration has been created. Check your inbox for the verification link.",
        },
      });
    } catch (err) {
      const code = err.response?.data?.code;

      if (code === "EMAIL_VERIFICATION_PENDING") {
        navigate("/verify-email", {
          replace: true,
          state: {
            email,
            notice:
              "A registration is already waiting for email verification. Check your inbox or request another verification link.",
          },
        });

        return;
      }

      if (code === "VERIFICATION_EMAIL_DELIVERY_FAILED") {
        navigate("/verify-email", {
          replace: true,
          state: {
            email,
            notice:
              "Your pending registration exists, but the verification email could not be delivered. You can request another verification link below.",
          },
        });

        return;
      }

      if (code === "EMAIL_ALREADY_REGISTERED") {
        setError(
          "An account with this email already exists. Please log in instead.",
        );

        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to create account. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      description="Join developers, discover opportunities and start building together."
      showThemeToggle={false}
      compact
    >
      <div className="rounded-2xl border border-border-soft bg-surface/60 p-4 shadow-xl shadow-black/[0.02] sm:p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/15 bg-brand-500/10 text-brand-400">
            <UserRound size={19} />
          </div>

          <div>
            <p className="text-sm font-semibold text-heading">
              Your developer account
            </p>

            <p className="mt-0.5 text-xs text-muted">
              Enter your details to get started.
            </p>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2"
          aria-busy={loading}
        >
          <div className="auth-field min-w-0">
            <Input
              id="name"
              name="name"
              label="Full name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              autoComplete="name"
              required
              className="h-10 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div className="auth-field min-w-0">
            <Input
              id="email"
              name="email"
              label="Email address"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              className="h-10 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div className="auth-field min-w-0">
            <div className="relative">
              <Input
                id="password"
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                minLength={6}
                autoComplete="new-password"
                required
                className="h-10 rounded-xl px-3 py-2 pr-11 text-sm"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute bottom-0.5 right-1 flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-hover hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted">
              <LockKeyhole size={12} />
              At least 6 characters.
            </p>
          </div>

          <div className="auth-field min-w-0">
            <div className="relative">
              <Input
                id="confirmPassword"
                name="confirmPassword"
                label="Confirm password"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                autoComplete="new-password"
                required
                className="h-10 rounded-xl px-3 py-2 pr-11 text-sm"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((previous) => !previous)}
                className="absolute bottom-0.5 right-1 flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-hover hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirmation password"
                    : "Show confirmation password"
                }
                aria-pressed={showConfirmPassword}
              >
                {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {passwordsMatch && (
              <p
                className="mt-1.5 flex items-center gap-1 text-[11px] text-emerald-500"
                aria-live="polite"
              >
                <CheckCircle2 size={13} />
                Passwords match.
              </p>
            )}

            {passwordsDoNotMatch && (
              <p
                className="mt-1.5 flex items-center gap-1 text-[11px] text-danger"
                aria-live="polite"
              >
                <AlertCircle size={13} />
                Passwords do not match.
              </p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="auth-field flex items-start gap-2 rounded-xl border border-danger/20 bg-danger/5 px-3 py-2.5 text-xs leading-5 text-danger sm:col-span-2"
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" />

              <p>{error}</p>
            </div>
          )}

          <div className="auth-field pt-1 sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="group flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl hover:shadow-blue-700/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Create your account
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </div>

          <div className="auth-field border-t border-border-soft pt-3 sm:col-span-2">
            <p className="text-center text-xs text-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-brand-400 transition-colors hover:text-brand-500 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Signup;
