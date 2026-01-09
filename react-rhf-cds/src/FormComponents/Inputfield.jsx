import { TextInput as CDSTextInput } from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const Inputfield = ({
  name,
  rules,
  labelText,
  placeholder,
  disabled,
  readOnly,
  required,
  size,
  type = 'text',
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
    <CDSTextInput
      id={id}
      name={field.name}
      type={type}
      value={field.value ?? ''}
      onChange={field.onChange}
      onBlur={field.onBlur}
      ref={field.ref}
      labelText={labelText}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      size={size}
      invalid={fieldState.invalid}
      invalidText={fieldState.error?.message}
      {...props}
    />
  );
};

export default Inputfield;
