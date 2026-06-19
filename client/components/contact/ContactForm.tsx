"use client";

import { spacing } from "@/lib/design-system/spacing";
import { budgetOptions, contactServices } from "@/lib/studio-data";
import { Controller, useForm } from "react-hook-form";
import Select, { type StylesConfig } from "react-select";
import { useState } from "react";

type SelectOption = {
  value: string;
  label: string;
};

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: SelectOption | null;
  budget: SelectOption | null;
  details: string;
};

const selectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    minHeight: spacing.controlHeight,
    background: "rgba(255, 255, 255, 0.055)",
    borderColor: state.isFocused ? "rgba(210, 179, 106, 0.72)" : "var(--line)",
    borderRadius: spacing.radiusSmall,
    boxShadow: "none",
    color: "var(--text)",
    fontSize: "var(--fs-body)",
    transition: "border-color 180ms ease, background 180ms ease",
    ":hover": {
      borderColor: "rgba(210, 179, 106, 0.55)",
    },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "0 12px",
  }),
  menu: (base) => ({
    ...base,
    zIndex: 20,
    overflow: "hidden",
    background: "var(--bg-soft)",
    border: "1px solid var(--line)",
    borderRadius: spacing.radiusSmall,
  }),
  menuList: (base) => ({
    ...base,
    padding: 6,
  }),
  option: (base, state) => ({
    ...base,
    borderRadius: 4,
    background: state.isSelected
      ? "rgba(210, 179, 106, 0.22)"
      : state.isFocused
        ? "rgba(255, 255, 255, 0.08)"
        : "transparent",
    color: "var(--text)",
    cursor: "pointer",
  }),
  singleValue: (base) => ({
    ...base,
    color: "var(--text)",
  }),
  input: (base) => ({
    ...base,
    color: "var(--text)",
  }),
  placeholder: (base) => ({
    ...base,
    color: "var(--text-muted)",
  }),
  indicatorSeparator: (base) => ({
    ...base,
    background: "var(--line)",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "var(--text-soft)",
    ":hover": {
      color: "var(--gold)",
    },
  }),
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: null,
      budget: null,
      details: "",
    },
  });

  const onSubmit = handleSubmit(async () => {
    setSubmitted(false);
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    setSubmitted(true);
  });

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            type="text"
            autoComplete="name"
            {...register("name", { required: "Name is required." })}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <small>{errors.name.message}</small> : null}
        </label>

        <label>
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email.",
              },
            })}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <small>{errors.email.message}</small> : null}
        </label>

        <label>
          <span>Phone</span>
          <input type="tel" autoComplete="tel" {...register("phone")} />
        </label>

        <label>
          <span>Company</span>
          <input type="text" autoComplete="organization" {...register("company")} />
        </label>

        <label>
          <span>Service</span>
          <Controller
            name="service"
            control={control}
            rules={{ required: "Choose a service." }}
            render={({ field }) => (
              <Select
                {...field}
                instanceId="service-select"
                options={contactServices}
                placeholder="Choose service"
                styles={selectStyles}
                classNamePrefix="luxury-select"
              />
            )}
          />
          {errors.service ? <small>{errors.service.message}</small> : null}
        </label>

        <label>
          <span>Budget</span>
          <Controller
            name="budget"
            control={control}
            rules={{ required: "Choose a budget." }}
            render={({ field }) => (
              <Select
                {...field}
                instanceId="budget-select"
                options={budgetOptions}
                placeholder="Choose budget"
                styles={selectStyles}
                classNamePrefix="luxury-select"
              />
            )}
          />
          {errors.budget ? <small>{errors.budget.message}</small> : null}
        </label>

        <label className="form-grid__wide">
          <span>Project Details</span>
          <textarea
            rows={7}
            {...register("details", {
              required: "Tell me a little about the project.",
              minLength: {
                value: 20,
                message: "Add at least 20 characters.",
              },
            })}
            aria-invalid={Boolean(errors.details)}
          />
          {errors.details ? <small>{errors.details.message}</small> : null}
        </label>
      </div>

      <div className="form-actions">
        <button className="button button--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending" : "Send Inquiry"}
        </button>
        {submitted ? (
          <p role="status">Inquiry staged. The form is ready for a backend endpoint.</p>
        ) : null}
      </div>
    </form>
  );
}
