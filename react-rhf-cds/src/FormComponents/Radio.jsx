import React from 'react';
import { RadioButtonGroup, RadioButton } from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const Radio = ({
  name,
  rules,
  labelText,
  disabled,
  readOnly,
  required,
  options = [],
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
    <div>
      {labelText && <label className="bx--label">{labelText}</label>}
      <RadioButtonGroup
        name={field.name}
        valueSelected={field.value}
        onChange={(value) => field.onChange(value)}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        invalid={fieldState.invalid}
        invalidText={fieldState.error?.message}
        {...props}
      >
        {options.map((option) => (
          <RadioButton
            key={option.value}
            id={`${id}-${option.value}`}
            labelText={option.label}
            value={option.value}
          />
        ))}
      </RadioButtonGroup>
    </div>
  );
};

export default Radio;
