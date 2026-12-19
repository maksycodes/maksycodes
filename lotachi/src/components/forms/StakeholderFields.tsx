"use client";

import { Field, TextInput, Select, RadioGroup, Checkbox } from "./fields";
import { stakeholderFields } from "@/content/stakeholder";

export type StakeholderValue = {
  role: string;
  roleOther: string;
  decisionAuthority: string;
  wantsAdditionalContact: boolean;
  additionalContactName: string;
  additionalContactRole: string;
  additionalContactEmail: string;
};

export const EMPTY_STAKEHOLDER_VALUE: StakeholderValue = {
  role: "",
  roleOther: "",
  decisionAuthority: "",
  wantsAdditionalContact: false,
  additionalContactName: "",
  additionalContactRole: "",
  additionalContactEmail: "",
};

export type StakeholderErrors = Partial<Record<"role" | "decisionAuthority", string>>;

export function validateStakeholder(value: StakeholderValue): StakeholderErrors {
  const errors: StakeholderErrors = {};
  if (!value.role) errors.role = stakeholderFields.roleRequiredError;
  if (!value.decisionAuthority) errors.decisionAuthority = stakeholderFields.decisionAuthorityRequiredError;
  return errors;
}

export function buildStakeholderPayload(value: StakeholderValue) {
  return {
    role: value.role,
    role_other: value.roleOther,
    decision_authority: value.decisionAuthority,
    additional_contact_offered: value.wantsAdditionalContact,
    additional_contact_name: value.wantsAdditionalContact ? value.additionalContactName : "",
    additional_contact_role: value.wantsAdditionalContact ? value.additionalContactRole : "",
    additional_contact_email: value.wantsAdditionalContact ? value.additionalContactEmail : "",
  };
}

// Registered by: whoever filled in the form, who may not be the person who
// can actually approve a partnership. Reused as-is by both the provider and
// brand partnership forms so the question and the "who else is involved"
// fallback read identically everywhere they appear: see
// src/content/stakeholder.ts for the shared copy, and ProviderForm.tsx /
// BrandForm.tsx for how `value`/`onChange` are wired into each form's own
// state and Formspree payload.
export function StakeholderFields({
  idPrefix,
  roleOptions,
  value,
  onChange,
  errors,
}: {
  idPrefix: string;
  roleOptions: string[];
  value: StakeholderValue;
  onChange: (value: StakeholderValue) => void;
  errors?: StakeholderErrors;
}) {
  const showAdditionalContactSection =
    value.decisionAuthority !== "" && value.decisionAuthority !== stakeholderFields.decisionAuthorityOptions[0];

  return (
    <>
      <Field label="Your role" htmlFor={`${idPrefix}-role`} required error={errors?.role}>
        <Select
          id={`${idPrefix}-role`}
          name="role"
          autoComplete="organization-title"
          value={value.role}
          onChange={(e) => onChange({ ...value, role: e.target.value })}
        >
          <option value="">Select…</option>
          {roleOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
        {value.role === "Other" && (
          <TextInput
            className="mt-3"
            name="roleOther"
            placeholder="Please specify"
            aria-label="Your role: please specify &quot;Other&quot;"
            value={value.roleOther}
            onChange={(e) => onChange({ ...value, roleOther: e.target.value })}
          />
        )}
      </Field>

      <RadioGroup
        legend={stakeholderFields.decisionAuthorityQuestion}
        name={`${idPrefix}-decision-authority`}
        options={stakeholderFields.decisionAuthorityOptions}
        value={value.decisionAuthority}
        onChange={(decisionAuthority) => onChange({ ...value, decisionAuthority })}
        required
        error={errors?.decisionAuthority}
      />

      {showAdditionalContactSection && (
        <div className="flex flex-col gap-3 rounded-[2px] border border-rule bg-paper-muted p-4">
          <div>
            <p className="text-sm font-medium text-ink-900">{stakeholderFields.additionalContactHeading}</p>
            <p className="mt-1 text-sm text-ink-600">{stakeholderFields.additionalContactIntro}</p>
          </div>

          <Checkbox
            id={`${idPrefix}-wants-additional-contact`}
            checked={value.wantsAdditionalContact}
            onChange={(wantsAdditionalContact) => onChange({ ...value, wantsAdditionalContact })}
          >
            {stakeholderFields.additionalContactCheckboxLabel}
          </Checkbox>

          {value.wantsAdditionalContact && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={stakeholderFields.additionalContactNameLabel} htmlFor={`${idPrefix}-additional-contact-name`} optional>
                <TextInput
                  id={`${idPrefix}-additional-contact-name`}
                  name="additionalContactName"
                  autoComplete="off"
                  value={value.additionalContactName}
                  onChange={(e) => onChange({ ...value, additionalContactName: e.target.value })}
                />
              </Field>
              <Field label={stakeholderFields.additionalContactRoleLabel} htmlFor={`${idPrefix}-additional-contact-role`} optional>
                <TextInput
                  id={`${idPrefix}-additional-contact-role`}
                  name="additionalContactRole"
                  autoComplete="off"
                  value={value.additionalContactRole}
                  onChange={(e) => onChange({ ...value, additionalContactRole: e.target.value })}
                />
              </Field>
              <Field label={stakeholderFields.additionalContactEmailLabel} htmlFor={`${idPrefix}-additional-contact-email`} optional>
                <TextInput
                  id={`${idPrefix}-additional-contact-email`}
                  name="additionalContactEmail"
                  type="email"
                  autoComplete="off"
                  value={value.additionalContactEmail}
                  onChange={(e) => onChange({ ...value, additionalContactEmail: e.target.value })}
                />
              </Field>
              <p className="text-xs text-ink-600 sm:col-span-2">{stakeholderFields.additionalContactPrivacyNote}</p>
            </div>
          )}

          <p className="text-xs text-ink-500">{stakeholderFields.additionalContactAlternativeNote}</p>
        </div>
      )}
    </>
  );
}
