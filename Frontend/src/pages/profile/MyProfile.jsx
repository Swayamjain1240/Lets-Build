import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

import ProfileIdentityCard from "../../components/profile/ProfileIdentityCard.jsx";
import ProfileDetailSkeleton from "../../components/profile/ProfileDetailSkeleton.jsx";

import { getMyProfile } from "../../services/userServices.js";

import { gsap, useGSAP } from "../../lib/gsap.js";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const profileRef = useRef(null);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getMyProfile();

      setProfile(response?.data || null);
    } catch (err) {
      console.error("Failed to load profile:", err);

      setError(err.response?.data?.message || "Unable to load your profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useGSAP(
    () => {
      if (!profileRef.current) return;

      gsap.fromTo(
        profileRef.current,
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        },
      );
    },
    {
      dependencies: [profile],
    },
  );

  if (loading) {
    return <ProfileDetailSkeleton />;
  }

  if (error || !profile) {
    return (
      <div className="workspace-state-panel mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10">
          <RefreshCw size={24} className="text-brand-400" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-heading">
          Unable to load your profile
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          {error || "Your profile could not be found."}
        </p>

        <button
          type="button"
          onClick={fetchProfile}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div
      ref={profileRef}
      className="workspace-my-profile-page mx-auto max-w-5xl space-y-6"
    >
      <header className="workspace-page-heading">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-400">
            Your identity
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Your developer identity in one place. Keep your skills, experience,
            education and professional links up to date.
          </p>
        </div>
      </header>

      <ProfileIdentityCard profile={profile} />
    </div>
  );
}
