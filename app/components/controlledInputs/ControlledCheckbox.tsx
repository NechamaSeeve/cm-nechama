import React from "react";
import Checkbox from "../CheckBox";
import { Controller, Control, FieldValues, UseControllerProps } from "react-hook-form";

interface ControlledCheckboxProps<T extends FieldValues> extends UseControllerProps<T> {
  control: Control<T>;
  label: React.ReactNode;
  className?: string;
  variant?: "default" | "error";
  disabled?: boolean;
}

const ControlledCheckbox = <T extends FieldValues>({
  control,
  name,
  label,
  disabled = false,
  rules,
  defaultValue,
  ...props
}: ControlledCheckboxProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState }) => (
        <div className='flex flex-col'>
          <Checkbox
            {...props}
            label={label}
            checked={!!field.value}
            onChange={field.onChange}
            disabled={disabled}
            variant={fieldState.error ? "error" : "default"}
            error={fieldState.error?.message}
          />
        </div>
      )}
    />
  );
};

export default ControlledCheckbox;
