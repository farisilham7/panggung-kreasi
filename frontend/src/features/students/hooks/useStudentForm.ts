import { useEffect, useState } from "react";

import type { Student } from "../types/student.types";

export interface StudentFormData {
  guardianId: string;
  name: string;
  nis: string;
  className: string;
}

export interface StudentFormErrors {
  name: string;
  nis: string;
  className: string;
  guardianId: string;
}

const initialValues: StudentFormData = {
  guardianId: "",
  name: "",
  nis: "",
  className: "",
};

const initialErrors: StudentFormErrors = {
  name: "",
  nis: "",
  className: "",
  guardianId: "",
};

export default function useStudentForm(student: Student | null, open: boolean) {
  const [form, setForm] = useState<StudentFormData>(initialValues);
  const [errors, setErrors] = useState<StudentFormErrors>(initialErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;

    setErrors(initialErrors);
    setIsSubmitting(false);

    if (student) {
      setForm({
        name: student.name,
        nis: student.nis,
        className: student.className,
        guardianId: student.guardianId ?? "",
      });

      return;
    }

    setForm(initialValues);
  }, [student, open]);

  const setField = <K extends keyof StudentFormData>(
    key: K,
    value: StudentFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));

    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const validate = () => {
    const newErrors: StudentFormErrors = {
      name: "",
      nis: "",
      className: "",
      guardianId: "",
    };

    if (!form.name.trim()) {
      newErrors.name = "Nama siswa wajib diisi.";
    }

    if (!form.nis.trim()) {
      newErrors.nis = "NIS wajib diisi.";
    } else if (!/^[0-9]+$/.test(form.nis)) {
      newErrors.nis = "NIS hanya boleh angka.";
    } else if (form.nis.length < 5) {
      newErrors.nis = "NIS minimal 5 digit.";
    }

    if (!form.className.trim()) {
      newErrors.className = "Kelas wajib diisi.";
    }

    if (!form.guardianId.trim()) {
      newErrors.guardianId = "Wali wajib dipilih.";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const submit = async (
    callback: (form: StudentFormData) => void | Promise<void>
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
