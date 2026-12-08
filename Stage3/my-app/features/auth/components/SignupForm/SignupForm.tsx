"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Input from "@/shared/components/Input";
import Button from "@/shared/components/Button";
import styles from "./SignupForm.module.css";

type FormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Ad ən az 2 simvol olmalıdır";
  }
  if (!values.email.includes("@")) {
    errors.email = "Düzgün email daxil edin";
  }
  if (values.password.length < 6) {
    errors.password = "Şifrə ən az 6 simvol olmalıdır";
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Şifrələr eyni deyil";
  }

  return errors;
}

export default function SignupForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    // Burada backend-ə sorğu göndəriləcək
    console.log("Signup:", values);
    setSuccess(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {success && <p className={styles.success}>Qeydiyyat uğurla tamamlandı!</p>}

      <Input
        label="Ad"
        name="name"
        placeholder="Adınız"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Input
        label="Şifrə"
        name="password"
        type="password"
        placeholder="••••••"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />
      <Input
        label="Şifrəni təkrarla"
        name="confirmPassword"
        type="password"
        placeholder="••••••"
        value={values.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      <Button type="submit" fullWidth>
        Qeydiyyatdan keç
      </Button>
    </form>
  );
}
