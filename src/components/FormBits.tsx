import { useId } from "react";

export function DemoFormNotice() {
  return (
    <div
      role="note"
      className="mt-4 rounded-2xl border border-marigold/40 bg-marigold/10 px-4 py-3 text-sm text-foreground/90"
    >
      <strong className="font-semibold text-teal-deep">Demo form:</strong> This form is not connected — submissions aren't received. Please call{" "}
      <a className="underline" href="tel:+19732061031">973-206-1031</a> or email{" "}
      <a className="underline" href="mailto:kmcdowell@limitlessasd.com">kmcdowell@limitlessasd.com</a> to reach us.
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
};

const inputClass =
  "w-full rounded-2xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-teal";

export function TextField({ label, name, type = "text", required, placeholder, autoComplete }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-teal-deep">
        {label} {required && <span aria-hidden="true" className="text-plum">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`mt-1.5 ${inputClass}`}
      />
    </div>
  );
}

export function TextArea({
  label,
  name,
  required,
  rows = 4,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-teal-deep">
        {label} {required && <span aria-hidden="true" className="text-plum">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className={`mt-1.5 ${inputClass}`}
      />
    </div>
  );
}