import { InputHTMLAttributes } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function FormField({ label, className = "", id, ...rest }: FormFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={inputId}
        className={`w-full rounded-2xl border border-gray-300 bg-white/80 px-3.5 py-2.5 text-sm backdrop-blur transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 ${className}`}
        {...rest}
      />
    </div>
  );
}
