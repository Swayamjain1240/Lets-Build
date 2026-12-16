import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  LoaderCircle,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import AuthLayout from "../../layouts/AuthLayout.jsx";
import Input from "../../components/common/Input.jsx";
import { gsap, useGSAP } from "../../lib/gsap.js";
import useAuth from "../../hooks/useAuth.js";

const Login = () => {
  const formRef = useRef(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from(".auth-field", {
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: 0.07,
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

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    const normalizedEmail = formData.email.trim().toLowerCase();

    try {
      const user = await login({
        email: normalizedEmail,
        password: formData.password,
      });

      navigate(user.isOnboarded ? "/home" : "/onboarding", { replace: true });
    } catch (err) {
      const errorCode = err.response?.data?.code;

      if (errorCode === "EMAIL_NOT_VERIFIED") {
        navigate("/verify-email", {
          replace: true,
          state: {
            email: normalizedEmail,
            notice:
              "Your email address has not been verified yet. Verify your email to access your account, or request another verification link below.",
          },
        });

        return;
      }

      setError(
        err.response?.data?.message || "Unable to login. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      description="Pick up where you left off. Sign in to continue building with your team."
      showThemeToggle={false}
    >
      <div className="rounded-2xl border border-border-soft bg-surface/60 p-5 shadow-xl shadow-black/[0.02] sm:p-7">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/15 bg-brand-500/10 text-brand-400">
            <LockKeyhole size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-heading">
              Sign in to Let's Build
            </p>

            <p className="mt-1 text-xs text-muted">
              Enter your account credentials below.
            </p>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5"
          aria-busy={loading}
        >
          <div className="auth-field">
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
              className="h-12 rounded-xl px-4 pr-11"
            />
          </div>

          <div className="auth-field">
            <div className="relative">
              <Input
                id="password"
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="h-12 rounded-xl px-4 pr-12"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute bottom-1 right-2 flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-hover hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger"
            >
              <AlertCircle size={17} className="mt-0.5 shrink-0" />

              <p className="leading-6">{error}</p>
            </div>
          )}

          <div className="auth-field pt-1">
            <button
              type="submit"
              disabled={loading}
              className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl hover:shadow-blue-700/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  Login to your account
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </div>

          <div className="auth-field border-t border-border-soft pt-5">
            <p className="text-center text-sm text-muted">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-brand-400 transition-colors hover:text-brand-500 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                Create one
              </Link>
            </p>
          </div>
        </form>
      </div>

      <div className="mt-6 flex items-start justify-center gap-2 px-2 text-center">
        <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-500" />

        <p className="text-xs leading-5 text-muted">
          Sign in securely using your existing Let's Build account.
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
