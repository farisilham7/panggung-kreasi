import { useEffect, useState } from "react";
import type { Guardian } from "../types/guardian.types";

export interface GuardianFormData {
  name: string;
  phone: string;
  address: string;
}

export interface GuardianFormErrors {
  name: string;
  phone: string;
  address: string;
}

const initialValues: GuardianFormData = {
  name: "",
  phone: "",
  address: "",
};

const initialErrors: GuardianFormErrors = {
  name: "",
  phone: "",
  address: "",
};

export default function useGuardianForm(
  guardian: Guardian | null,
  open: boolean
) {
  const [form, setForm] = useState<GuardianFormData>(initialValues);
  const [errors, setErrors] = useState<GuardianFormErrors>(initialErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;

    setErrors(initialErrors);
    setIsSubmitting(false);

    if (guardian) {
      setForm({
        name: guardian.name,
        phone: guardian.phone,
        address: guardian.address,
      });
    } else {
      setForm(initialValues);
    }
  }, [guardian, open]);

  const setField = <K extends keyof GuardianFormData>(
    key: K,
    value: GuardianFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const newErrors: GuardianFormErrors = {
      name: "",
      phone: "",
      address: "",
    };

    if (!form.name.trim()) {
      newErrors.name = "Nama wali wajib diisi.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Nomor HP wajib diisi.";
    } else if (!/^[0-9]+$/.test(form.phone)) {
      newErrors.phone = "Nomor HP hanya boleh angka.";
    } else if (form.phone.length < 10) {
      newErrors.phone = "Nomor HP minimal 10 digit.";
    }

    if (!form.address.trim()) {
      newErrors.address = "Alamat wajib diisi.";
    }

    setErrors(newErrors);

    return Object.values(newErrors).every((value) => value === "");
  };

  const submit = async (
    callback: (data: GuardianFormData) => void | Promise<void>
  ) => {
    if (isSubmitting) return false;
    if (!validate()) return false;

    try {
      setIsSubmitting(true);
      await callback(form);
      return true;
    } catch (error) {
      console.error(error);
      return false;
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
