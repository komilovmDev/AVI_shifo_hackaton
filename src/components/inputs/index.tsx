import React from "react";

type BaseInputProps = {
  label: string;
  name: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  tooltip?: string;
  type?: string;
};

type SelectOption = {
  label: string;
  value: string;
};

type SelectInputProps = Omit<BaseInputProps, "type" | "placeholder"> & {
  options: SelectOption[];
};

type TextareaProps = Omit<BaseInputProps, "type"> & {
  rows?: number;
};

type RadioGroupProps = {
  label: string;
  name: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  error?: string;
};

type CheckboxGroupProps = {
  label: string;
  name: string;
  required?: boolean;
  values: string[];
  onChange: (values: string[]) => void;
  options: SelectOption[];
  error?: string;
};

const FieldLabel = ({
  label,
  required,
  tooltip
}: {
  label: string;
  required?: boolean;
  tooltip?: string;
}) => (
  <div className="flex flex-wrap items-center justify-between gap-2">
    <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">
      {label}
      {required ? <span className="ml-1 text-medical-green">*</span> : null}
    </label>
    {tooltip ? <span className="text-xs text-text-muted">{tooltip}</span> : null}
  </div>
);

export const TextInput = ({
  label,
  name,
  required,
  value,
  onChange,
  error,
  placeholder,
  tooltip,
  type = "text"
}: BaseInputProps) => {
  return (
    <div className="space-y-2">
      <FieldLabel label={label} required={required} tooltip={tooltip} />
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 text-sm"
      />
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
};

export const SelectInput = ({
  label,
  name,
  required,
  value,
  onChange,
  options,
  error
}: SelectInputProps) => {
  return (
    <div className="space-y-2">
      <FieldLabel label={label} required={required} />
      <select
        id={name}
        name={name}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full px-4 py-3 text-sm"
      >
        <option value="" disabled>
          Tanlang
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
};

export const Textarea = ({
  label,
  name,
  required,
  value,
  onChange,
  error,
  placeholder,
  rows = 4
}: TextareaProps) => {
  return (
    <div className="space-y-2">
      <FieldLabel label={label} required={required} />
      <textarea
        id={name}
        name={name}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 text-sm"
      />
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
};

export const RadioGroup = ({
  label,
  name,
  required,
  value,
  onChange,
  options,
  error
}: RadioGroupProps) => {
  return (
    <div className="space-y-2">
      <FieldLabel label={label} required={required} />
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${
              value === option.value
                ? "border-ios-blue bg-ios-blue/10 text-ios-blue"
                : "border-white/60 bg-white/60 text-text-muted hover:border-ios-blue/40"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
              required={required}
            />
            {option.label}
          </label>
        ))}
      </div>
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
};

export const CheckboxGroup = ({
  label,
  name,
  required,
  values,
  onChange,
  options,
  error
}: CheckboxGroupProps) => {
  const toggleValue = (optionValue: string) => {
    if (values.includes(optionValue)) {
      onChange(values.filter((value) => value !== optionValue));
      return;
    }
    onChange([...values, optionValue]);
  };

  return (
    <div className="space-y-2">
      <FieldLabel label={label} required={required} />
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = values.includes(option.value);
          return (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                isSelected
                  ? "border-ios-blue bg-ios-blue/10 text-ios-blue"
                  : "border-white/60 bg-white/60 text-text-muted hover:border-ios-blue/40"
              }`}
            >
              <input
                type="checkbox"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => toggleValue(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
};
