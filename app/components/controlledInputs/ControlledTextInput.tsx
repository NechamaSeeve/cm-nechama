import React from "react";
import { Controller, Control, FieldValues, UseControllerProps } from "react-hook-form";
import TextInput from "../TextInput";

interface ControlledTextInputProps<T extends FieldValues> extends UseControllerProps<T> {
  control: Control<T>;
  placeholder?: string;
  className?: string;
  variant?: "default" | "error" | "success";
  disabled?: boolean;
  type?: string;
}

const ControlledTextInput = <T extends FieldValues>({
  control,
  name,
  placeholder,
  className,
  disabled = false,
  rules,
  defaultValue,
  type,
  ...props
}: ControlledTextInputProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState, formState }) => (
        <TextInput
          {...field}
          {...props}
          placeholder={placeholder}
          className={className}
          variant={fieldState.error ? "error" : formState.isSubmitted && field.value ? "success" : "default"}
          error={fieldState.error ? fieldState.error.message : undefined}
          disabled={disabled}
          type={type}
        />
      )}
    />
  );
};

export default ControlledTextInput;
