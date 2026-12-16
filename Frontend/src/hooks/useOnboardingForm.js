import { useEffect, useRef, useState } from "react";

import {
  FIELD_STEPS,
  validateOnboarding,
  validateOnboardingStep,
  validateProfilePicture,
} from "../utils/onboardingValidation.js";

import { buildOnboardingPayload } from "../utils/onboardingPayload.js";

import { completeOnboarding } from "../services/userServices.js";

const getSavedSkills = (user) => {
  if (Array.isArray(user?.rawSkills) && user.rawSkills.length > 0) {
    return user.rawSkills
      .filter((skill) => typeof skill === "string")
      .join(", ");
  }

  if (Array.isArray(user?.skills)) {
    return user.skills
      .map((skill) => {
        if (typeof skill === "string") {
          return skill;
        }

        return skill?.displayName || skill?.name || "";
      })
      .filter(Boolean)
      .join(", ");
  }

  return "";
};

const createInitialData = (user) => {
  const allowedExperience = ["Beginner", "Intermediate", "Advanced"];

  return {
    profilePicture: null,
    bio: user?.bio || "",
    skills: getSavedSkills(user),
    experience: allowedExperience.includes(user?.experience)
      ? user.experience
      : "Beginner",
    college: {
      name: user?.college?.name || "",
      branch: user?.college?.branch || "",
      passingYear: user?.college?.passingYear
        ? String(user.college.passingYear)
        : "",
    },
    githubUrl: user?.githubUrl || "",
    linkedinUrl: user?.linkedinUrl || "",
  };
};

const getErrorField = (name) => {
  const fieldMap = {
    "college.name": "collegeName",
    "college.branch": "branch",
    "college.passingYear": "passingYear",
  };

  return fieldMap[name] || name;
};

export default function useOnboardingForm(user) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(() => createInitialData(user));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [firstErrorField, setFirstErrorField] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requestInFlight = useRef(false);
  const previewUrlRef = useRef("");

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = "";
      }
    };
  }, []);

  const clearError = (field) => {
    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setFormError("");
    setFirstErrorField(null);
  };

  const setFieldValue = (name, value) => {
    const isCollege = name.startsWith("college.");
    const field = isCollege ? name.split(".")[1] : name;

    setFormData((previous) => {
      if (isCollege) {
        return {
          ...previous,
          college: {
            ...previous.college,
            [field]: value,
          },
        };
      }

      return {
        ...previous,
        [field]: value,
      };
    });

    clearError(getErrorField(name));
  };

  const change = (event) => {
    const { name, value } = event.target;

    setFieldValue(name, value);
  };

  const selectImage = (file) => {
    if (!file) return false;

    const imageError = validateProfilePicture(file);

    if (imageError) {
      setErrors((previous) => ({
        ...previous,
        profilePicture: imageError,
      }));

      setFormError(imageError);
      setFirstErrorField("profilePicture");

      return false;
    }

    try {
      const nextPreviewUrl = URL.createObjectURL(file);

      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }

      previewUrlRef.current = nextPreviewUrl;

      setPreviewUrl(nextPreviewUrl);

      setFormData((previous) => ({
        ...previous,
        profilePicture: file,
      }));

      clearError("profilePicture");

      return true;
    } catch {
      const message = "Unable to preview this image. Please select another.";

      setErrors((previous) => ({
        ...previous,
        profilePicture: message,
      }));

      setFormError(message);
      setFirstErrorField("profilePicture");

      return false;
    }
  };

  const changeImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    selectImage(file);
    event.target.value = "";
  };

  const removeImage = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = "";
    }

    setPreviewUrl("");

    setFormData((previous) => ({
      ...previous,
      profilePicture: null,
    }));

    clearError("profilePicture");
  };

  const check = (allSteps = false) => {
    const nextErrors = allSteps
      ? validateOnboarding(formData)
      : validateOnboardingStep(step, formData);

    setErrors(nextErrors);

    const firstField = Object.keys(nextErrors)[0];

    if (firstField) {
      setFirstErrorField(firstField);

      if (allSteps) {
        setStep(FIELD_STEPS[firstField] ?? 0);
      }

      setFormError("Please correct the highlighted fields.");

      return false;
    }

    setFirstErrorField(null);
    setFormError("");

    return true;
  };

  const next = () => {
    if (!check()) return;

    setStep((previous) => Math.min(previous + 1, 3));
  };

  const back = () => {
    setErrors({});
    setFormError("");
    setFirstErrorField(null);

    setStep((previous) => Math.max(previous - 1, 0));
  };

  const goToStep = (targetStep) => {
    if (!Number.isInteger(targetStep) || targetStep < 0 || targetStep >= step) {
      return;
    }

    setErrors({});
    setFormError("");
    setFirstErrorField(null);
    setStep(targetStep);
  };

  const submit = async () => {
    if (requestInFlight.current) return null;

    if (!check(true)) return null;

    requestInFlight.current = true;
    setIsSubmitting(true);

    try {
      const payload = buildOnboardingPayload(formData);

      return await completeOnboarding(payload);
    } catch (error) {
      setFormError(
        error.response?.data?.message ||
          "Unable to save your profile. Please try again.",
      );

      return null;
    } finally {
      requestInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return {
    step,
    formData,
    errors,
    formError,
    firstErrorField,
    previewUrl,
    isSubmitting,
    change,
    setFieldValue,
    changeImage,
    selectImage,
    removeImage,
    next,
    back,
    goToStep,
    submit,
  };
}
