import React from 'react';
import { Select as CDSSelect, SelectItem } from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const Dropdown = ({
  name,
  rules,
  labelText,
  placeholder,
  disabled,
  readOnly,
  required,
  items = [],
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
    <CDSSelect
      id={id}
      name={field.name}
      value={field.value ?? ''}
      onChange={(e) => field.onChange(e.target.value)}
      onBlur={field.onBlur}
      ref={field.ref}
      labelText={labelText}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={fieldState.invalid}
      invalidText={fieldState.error?.message}
      {...props}
    >
      {items.map((item) => (
        <SelectItem key={item.value} value={item.value} text={item.text} />
      ))}
    </CDSSelect>
  );
};

export default Dropdown;
