import { Toggle as CDSToggle } from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const Togglefield = ({
  name,
  rules,
  labelText,
  disabled,
  readOnly,
  required,
  labelA,
  labelB,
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
    <CDSToggle
      id={id}
      name={field.name}
      checked={field.value ?? false}
      onChange={(checked) => field.onChange(checked)}
      onBlur={field.onBlur}
      ref={field.ref}
      labelText={labelText}
      labelA={labelA}
      labelB={labelB}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={fieldState.invalid}
      invalidText={fieldState.error?.message}
      {...props}
    />
  );
};

export default Togglefield;
