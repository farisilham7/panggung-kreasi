import { useEffect, useState } from "react";

import type { Invitation } from "../types/invitation.types";

export interface InvitationFormData {
  studentId: string;
}

export interface InvitationFormErrors {
  studentId: string;
}

const initialValues: InvitationFormData = {
  studentId: "",
};

const initialErrors: InvitationFormErrors = {
  studentId: "",
};

export default function useInvitationForm(
  invitation: Invitation | null,
  open: boolean
) {
  const [form, setForm] = useState<InvitationFormData>(initialValues);
  const [errors, setErrors] = useState<InvitationFormErrors>(initialErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;

    setErrors(initialErrors);
    setIsSubmitting(false);

    if (invitation) {
      setForm({
        studentId: invitation.studentId ?? "",
      });

      return;
    }

    setForm(initialValues);
  }, [invitation, open]);

  const setField = <K extends keyof InvitationFormData>(
    key: K,
    value: InvitationFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));

    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const validate = () => {
    const newErrors: InvitationFormErrors = {
      studentId: "",
    };

    if (!form.studentId.trim()) {
      newErrors.studentId = "Murid wajib dipilih.";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const submit = async (
    callback: (form: InvitationFormData) => void | Promise<void>
  ) => {
    if (!validate()) return false;

    try {
      setIsSubmitting(true);
      await callback(form);
      return true;
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initialValues);
    setErrors(initialErrors);
    setIsSubmitting(false);
  };

  return { form, errors, isSubmitting, setField, validate, submit, resetForm };
}
