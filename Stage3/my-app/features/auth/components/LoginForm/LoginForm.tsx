"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Input from "@/shared/components/Input";
import Button from "@/shared/components/Button";
import styles from "./LoginForm.module.css";

type FormValues = {
  email: string;
  password: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = { email: "", password: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.email.includes("@")) {
    errors.email = "Düzgün email daxil edin";
  }
  if (values.password.length < 6) {
    errors.password = "Şifrə ən az 6 simvol olmalıdır";
  }

  return errors;
}

export default function LoginForm() {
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
    console.log("Login:", values);
    setSuccess(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {success && <p className={styles.success}>Uğurla daxil oldunuz!</p>}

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

      <Button type="submit" fullWidth>
        Daxil ol
      </Button>
    </form>
  );
}
