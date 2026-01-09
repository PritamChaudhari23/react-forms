import React from 'react';
import { DatePicker, DatePickerInput } from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const DatePickerField = ({
  name,
  rules,
  labelText,
  placeholder,
  disabled,
  readOnly,
  required,
  dateFormat = 'm/d/Y',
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
    <DatePicker
      dateFormat={dateFormat}
      datePickerType="single"
      value={field.value}
      onChange={(dates) => field.onChange(dates[0])}
      style={{ width: '100%' }}
    >
      <DatePickerInput
        id={id}
        name={field.name}
        placeholder={placeholder}
        labelText={labelText}
        size="md"
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        invalid={fieldState.invalid}
        invalidText={fieldState.error?.message}
        {...props}
      />
    </DatePicker>
  );
};

export default DatePickerField;
