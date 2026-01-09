import React from 'react';
import { Form as CDSForm } from '@carbon/react';
import { FormProvider } from 'react-hook-form';

const FormWrapper = ({ form, name, children, onSubmit, ...props }) => {
  return (
    <FormProvider {...form}>
      <CDSForm name={name} onSubmit={onSubmit} {...props}>
        {children}
      </CDSForm>
    </FormProvider>
  );
};

export default FormWrapper;
