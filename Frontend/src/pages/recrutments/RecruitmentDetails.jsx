import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { useState } from "react";

import RecruitmentHeader from "../../components/recruitment/RecruitmentHeader.jsx";
import RecruitmentOverview from "../../components/recruitment/RecruitmentOverview.jsx";
import RecruitmentDetailSkeleton from "../../components/recruitment/RecruitmentDetailSkeleton.jsx";
import RecruitmentInterestPanel from "../../components/request/RecruitmentInterestPanel.jsx";
import JoinRequestModal from "../../components/request/JoinRequestModal.jsx";

import useRecruitmentDetails from "../../hooks/useRecruitmentDetails.js";
import useAuth from "../../hooks/useAuth.js";

import {
  deleteRecruitment,
  updateRecruitment,
} from "../../services/recruitmentService.js";

import {
  buildRecruitmentPayload,
  toRecruitmentForm,
} from "../../utils/recruitmentPayload.js";

const getId = (value) => {
  if (!value) return "";

  const actualValue = value.user || value;

  return String(actualValue?._id || actualValue?.id || actualValue || "");
};

export default function RecruitmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const { recruitment, loading, error, refresh } = useRecruitmentDetails(id);

  const [managing, setManaging] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const [showRequestModal, setShowRequestModal] = useState(false);

  const [requestSent, setRequestSent] = useState(false);

  if (loading) {
    return <RecruitmentDetailSkeleton />;
  }

  if (error || !recruitment) {
    return (
      <section className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-border bg-surface">
        <div className="flex flex-col items-center px-6 py-14 text-center sm:px-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
            <AlertCircle size={26} />
          </div>

          <p className="mt-6 text-sm font-medium text-brand-400">
            Recruitment details
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-heading">
            Opportunity unavailable
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            {error ||
              "This recruitment could not be found or is no longer available."}
          </p>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
            <Link
              to="/recruitments"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-heading transition-colors hover:bg-background"
            >
              <ArrowLeft size={16} />
              Back to recruitments
            </Link>

            <button
              type="button"
              onClick={refresh}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        </div>
      </section>
    );
  }

  const project =
    typeof recruitment.project === "object" ? recruitment.project : null;

  const isOwner = getId(project?.owner) === getId(user?._id);

  const handleToggleStatus = async () => {
    if (managing) return;

    setManaging(true);
    setActionError("");

    try {
      const formData = toRecruitmentForm(recruitment);

      const payload = buildRecruitmentPayload({
        ...formData,
        isOpen: !recruitment.isOpen,
      });

      await updateRecruitment(recruitment._id, payload);

      await refresh();
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Unable to update recruitment. Please try again.",
      );
    } finally {
      setManaging(false);
    }
  };

  const handleDelete = async () => {
    if (deleting) return;

    const confirmed = window.confirm(
      `Delete "${recruitment.title}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeleting(true);
    setActionError("");

    try {
      await deleteRecruitment(recruitment._id);

      navigate("/recruitments", {
        replace: true,
      });
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Unable to delete recruitment. Please try again.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleRequestSuccess = () => {
    setRequestSent(true);
    setShowRequestModal(false);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <RecruitmentHeader
        recruitment={recruitment}
        isOwner={isOwner}
        managing={managing}
        deleting={deleting}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />

      {actionError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3.5 text-sm text-red-400"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />

          <p className="leading-6">{actionError}</p>
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.85fr)]">
        <RecruitmentOverview recruitment={recruitment} />

        <div className="space-y-4 lg:sticky lg:top-6">
          <RecruitmentInterestPanel
            recruitment={recruitment}
            isOwner={isOwner}
            requestSent={requestSent}
            onRequest={() => setShowRequestModal(true)}
          />

          {!isOwner && recruitment.isOpen && !requestSent && (
            <div className="rounded-2xl border border-border-soft bg-surface-soft/50 p-4">
              <p className="text-sm font-medium text-heading">
                Make your request count
              </p>

              <p className="mt-2 text-xs leading-5 text-muted">
                Use the optional message to explain your relevant experience and
                how you could contribute to the project.
              </p>
            </div>
          )}
        </div>
      </div>

      {showRequestModal && (
        <JoinRequestModal
          recruitment={recruitment}
          onClose={() => setShowRequestModal(false)}
          onSuccess={handleRequestSuccess}
        />
      )}
    </div>
  );
}
