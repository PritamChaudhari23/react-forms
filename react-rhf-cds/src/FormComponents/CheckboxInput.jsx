import React from 'react';
import {
  Checkbox as CDSCheckbox,
  CheckboxGroup as CDSCheckboxGroup,
} from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const CheckboxInput = ({
  name,
  rules,
  labelText,
  disabled,
  readOnly,
  required,
  ...props
}) => {
  const { control } = useFormContext();

  const { field, fieldState } = useController({
    name,
    control,
    rules,
  });

  const id = control?._options?.name
    ? `${control._options.name}.${name}`
    : name;

  return (
    <CDSCheckbox
      id={id}
      name={field.name}
      checked={field.value ?? false}
      onChange={(checked) => field.onChange(checked)}
      onBlur={field.onBlur}
      ref={field.ref}
      labelText={labelText}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={fieldState.invalid}
      invalidText={fieldState.error?.message}
      {...props}
    />
  );
};

export default CheckboxInput;
