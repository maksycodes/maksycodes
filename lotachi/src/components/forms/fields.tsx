import { cloneElement, InputHTMLAttributes, isValidElement, ReactElement, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const inputClasses =
  "w-full rounded-[2px] border border-[#CDBDB3] bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

// Groups a form's fields into a labelled, numbered section so a long form
// reads as a handful of digestible steps rather than one undifferentiated
// wall of choices: see ModelForm.tsx and ProviderForm.tsx.
export function FormSection({
  step,
  title,
  description,
  children,
  hidden,
  stepped = hidden !== undefined,
}: {
  step: number;
  title: string;
  description?: string;
  children: ReactNode;
  // Set by a stepped form (see steps.tsx) on every section but the current
  // one. The fields stay mounted, so nothing typed is lost between steps.
  hidden?: boolean;
  stepped?: boolean;
}) {
  return (
    <div
      hidden={hidden}
      // "hidden" as a class too: Tailwind's "flex" would otherwise override the attribute.
      className={`${hidden ? "hidden" : "flex"} flex-col gap-5 ${stepped ? "" : "border-t border-ink-100 pt-6 first:border-t-0 first:pt-0"}`}
    >
      {/* In a stepped form the progress line above already names the step. */}
      <div>
        <p className={`flex items-baseline gap-2 ${stepped ? "sr-only" : ""}`}>
          <span className="font-serif text-base italic text-accent">{String(step).padStart(2, "0")}</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-400">{title}</span>
        </p>
        {description && <p className={`${stepped ? "" : "mt-2 "}text-sm text-ink-500`}>{description}</p>}
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </div>
  );
}

export function Field({
  label,
  htmlFor,
  required,
  optional,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink-900">
        {label}
        {required && (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        )}
        {optional && <span className="font-normal text-ink-400"> (optional)</span>}
      </label>
      {withErrorLink(children, error ? `${htmlFor}-error` : undefined)}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

// Ties an error message to its field (technical audit, 20 Dec): the input
// gets aria-invalid and aria-describedby. Only plain inputs and the wrappers
// below, which pass props straight through to the DOM element.
function withErrorLink(children: ReactNode, errorId: string | undefined) {
  if (!errorId || !isValidElement(children)) return children;
  const child = children as ReactElement<Record<string, unknown>>;
  const passesProps = typeof child.type === "string" || child.type === TextInput || child.type === Textarea || child.type === Select;
  if (!passesProps) return children;
  const describedBy = [child.props["aria-describedby"], errorId].filter(Boolean).join(" ");
  return cloneElement(child, { "aria-invalid": true, "aria-describedby": describedBy });
}

export function TextInput({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClasses} ${className}`} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={inputClasses} rows={props.rows ?? 4} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={inputClasses}>
      {props.children}
    </select>
  );
}

export function CheckboxGroup({
  legend,
  name,
  options,
  values,
  onChange,
  hint,
  error,
  required,
  otherValue,
  onOtherChange,
  otherOption = "Other",
}: {
  legend: string;
  name: string;
  options: string[];
  values: string[];
  onChange: (values: string[]) => void;
  hint?: string;
  error?: string;
  required?: boolean;
  // When one of `options` is exactly "Other", pass these to reveal a
  // free-text field for it once selected, otherwise "Other" is collected
  // with no way to say what it means.
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  // The option that reveals the free-text field, when it isn't "Other"
  // (e.g. the taxonomy's "Other beauty and wellness").
  otherOption?: string;
}) {
  function toggle(option: string) {
    if (values.includes(option)) {
      onChange(values.filter((v) => v !== option));
    } else {
      onChange([...values, option]);
    }
  }

  const showOther = onOtherChange && values.includes(otherOption);

  return (
    <fieldset className="flex flex-col">
      <legend className="text-sm font-medium text-ink-900">
        {legend}
        {required && (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        )}
      </legend>
      {hint && <p className="mt-1 text-sm text-ink-500">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((option) => {
          const id = `${name}-${option.replace(/\s+/g, "-").toLowerCase()}`;
          const checked = values.includes(option);
          return (
            <label
              key={option}
              htmlFor={id}
              className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] border px-4 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${
                checked
                  ? "border-ink-900 bg-ink-900 text-paper"
                  : "border-[#CDBDB3] bg-paper text-ink-700 hover:border-ink-400"
              }`}
            >
              <input
                id={id}
                type="checkbox"
                name={name}
                value={option}
                checked={checked}
                onChange={() => toggle(option)}
                className="sr-only"
              />
              {option}
            </label>
          );
        })}
      </div>
      {showOther && (
        <TextInput
          className="mt-3"
          name={`${name}Other`}
          placeholder="Please specify"
          aria-label={`${legend}: please specify "${otherOption}"`}
          value={otherValue ?? ""}
          onChange={(e) => onOtherChange(e.target.value)}
        />
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  hint,
  error,
  required,
  otherValue,
  onOtherChange,
  otherOption = "Other",
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  required?: boolean;
  // When one of `options` is exactly "Other", pass these to reveal a
  // free-text field for it once selected, otherwise "Other" is collected
  // with no way to say what it means.
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  // The option that reveals the free-text field, when it isn't "Other"
  // (e.g. the taxonomy's "Other beauty and wellness").
  otherOption?: string;
}) {
  const showOther = onOtherChange && value === otherOption;

  return (
    <fieldset className="flex flex-col">
      <legend className="text-sm font-medium text-ink-900">
        {legend}
        {required && (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        )}
      </legend>
      {hint && <p className="mt-1 text-sm text-ink-500">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((option) => {
          const id = `${name}-${option.replace(/\s+/g, "-").toLowerCase()}`;
          const checked = value === option;
          return (
            <label
              key={option}
              htmlFor={id}
              className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] border px-4 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${
                checked
                  ? "border-ink-900 bg-ink-900 text-paper"
                  : "border-[#CDBDB3] bg-paper text-ink-700 hover:border-ink-400"
              }`}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={option}
                checked={checked}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              {option}
            </label>
          );
        })}
      </div>
      {showOther && (
        <TextInput
          className="mt-3"
          name={`${name}Other`}
          placeholder="Please specify"
          aria-label={`${legend}: please specify "${otherOption}"`}
          value={otherValue ?? ""}
          onChange={(e) => onOtherChange(e.target.value)}
        />
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function Checkbox({
  id,
  checked,
  onChange,
  required,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        required={required}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 rounded border-ink-300 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />
      <label htmlFor={id} className="text-sm text-ink-700">
        {children}
      </label>
    </div>
  );
}

// Formspree's honeypot convention: a field named "_gotcha" that's invisible
// to real visitors (off-screen, unfocusable, hidden from assistive tech) but
// still present in the DOM for simple bots to fill in. If Formspree receives
// a non-empty value for it, the submission is silently discarded server-side;
// the field's value must be included in the payload passed to
// submitToFormspree() for this to work, since our forms build a plain JSON
// object rather than relying on native form-encoded submission.
export function Honeypot({
  value,
  onChange,
  id = "_gotcha",
}: {
  value: string;
  onChange: (value: string) => void;
  // Unique per form instance so multiple forms rendered on the same page
  // (e.g. a page form plus the footer's email-capture form) never produce
  // duplicate DOM ids. The field NAME stays "_gotcha" on every instance:
  // that's the part Formspree actually checks.
  id?: string;
}) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
      <label htmlFor={id}>Leave this field blank</label>
      <input
        type="text"
        id={id}
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function FormNotice({ tone, children }: { tone: "success" | "error"; children: ReactNode }) {
  return (
    <p
      role="status"
      className={`border-l-2 px-4 py-3 text-sm ${
        tone === "success" ? "border-ink-900 bg-paper-muted text-ink-900" : "border-red-800 bg-red-50 text-red-800"
      }`}
    >
      {children}
    </p>
  );
}

export function FormSuccess({ heading, body }: { heading: string; body: string }) {
  return (
    <div
      role="status"
      className="flex min-h-[20rem] flex-col items-center justify-center gap-4 py-10 text-center sm:min-h-[24rem]"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center text-accent-dark">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-10 w-10">
          <path d="M5 12.5 9.5 17 19 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      </span>
      <div className="max-w-xs">
        <p className="font-serif text-xl font-semibold text-ink-900">{heading}</p>
        <p className="mt-2 text-ink-600">{body}</p>
      </div>
    </div>
  );
}
