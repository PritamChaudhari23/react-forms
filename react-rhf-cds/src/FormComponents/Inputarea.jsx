import { TextArea as CDSTextArea } from '@carbon/react';
import { useFormContext, useController } from 'react-hook-form';

const Inputarea = ({
  name,
  rules,
  labelText,
  placeholder,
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
    <CDSTextArea
      id={id}
      name={field.name}
      value={field.value ?? ''}
      onChange={field.onChange}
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
    />
  );
};

export default Inputarea;
