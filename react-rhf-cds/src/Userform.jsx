import React from 'react';
import { Button } from '@carbon/react';
import { useForm } from 'react-hook-form';
import FormWrapper from './FormComponents/FormWrapper';
import Inputfield from './FormComponents/Inputfield';
import Inputarea from './FormComponents/Inputarea';
import Dropdown from './FormComponents/Dropdown';
import Togglefield from './FormComponents/Togglefield';
import CheckboxInput from './FormComponents/CheckboxInput';
import Radio from './FormComponents/Radio';
import DatePickerField from './FormComponents/DatePicker';

const Userform = () => {
  const form = useForm();

  const { handleSubmit, getValues, watch, setValue, reset, resetField } = form;

  const onSubmit = (data) => {
    console.log('Submitted data:', data);
    console.log('All values:', getValues());
  };

  const subscribe = watch('subscribe');

  // Example usage
  React.useEffect(() => {
    if (subscribe) {
      setValue('preferredLanguage', 'en');
    }
  }, [subscribe, setValue]);

  return (
    <div className="app-container">
      <div className="form-card">
        <FormWrapper form={form} onSubmit={handleSubmit(onSubmit)}>
          <h3 className="bx--type-beta">User Registration</h3>

          <div className="form-grid">
            <Inputfield
              name="firstName"
              labelText="First Name"
              rules={{
                required: 'First name is required',
                minLength: {
                  value: 2,
                  message: 'First name must be at least 2 characters',
                },
                maxLength: {
                  value: 30,
                  message: 'First name cannot exceed 30 characters',
                },
              }}
            />

            <Inputfield
              name="lastName"
              labelText="Last Name"
              rules={{
                required: 'Last name is required',
                minLength: {
                  value: 2,
                  message: 'Last name must be at least 2 characters',
                },
                maxLength: {
                  value: 30,
                  message: 'Last name cannot exceed 30 characters',
                },
              }}
            />

            <Inputfield
              name="email"
              labelText="Email"
              type="email"
              required
              rules={{
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email address',
                },
              }}
            />

            <Inputfield
              name="phone"
              labelText="Phone"
              required
              rules={{
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: 'Phone number must be 10 digits',
                },
              }}
            />

            <Inputfield
              name="username"
              labelText="Username"
              required
              rules={{
                required: 'Username is required',
                minLength: {
                  value: 4,
                  message: 'Username must be at least 4 characters',
                },
                maxLength: {
                  value: 20,
                  message: 'Username cannot exceed 20 characters',
                },
                pattern: {
                  value: /^[a-zA-Z0-9_]+$/,
                  message: 'Only letters, numbers, and underscores allowed',
                },
              }}
            />

            <DatePickerField
              name="dateOfBirth"
              labelText="Date of Birth"
              required
              rules={{
                required: 'Date of birth is required',
                validate: (date) => {
                  if (!date) return 'Date of birth is required';

                  const today = new Date();
                  const age = today.getFullYear() - date.getFullYear();
                  return age >= 18 || 'You must be at least 18 years old';
                },
              }}
            />

            <Inputfield
              name="password"
              labelText="Password"
              type="password"
              required
              rules={{
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters',
                },
                validate: (value) =>
                  /[A-Z]/.test(value) ||
                  'Password must contain at least one uppercase letter',
              }}
            />

            <Inputfield
              name="confirmPassword"
              labelText="Confirm Password"
              type="password"
              required
              rules={{
                required: 'Please confirm your password',
                validate: (value) =>
                  value === getValues('password') || 'Passwords do not match',
              }}
            />

            <Radio
              name="gender"
              labelText="Gender"
              options={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
              ]}
              required
              rules={{
                required: 'Please select your gender',
              }}
            />

            <Dropdown
              name="preferredLanguage"
              labelText="Preferred Language"
              items={[
                { value: 'en', text: 'English' },
                { value: 'fr', text: 'French' },
                { value: 'de', text: 'German' },
                { value: 'es', text: 'Spanish' },
                { value: 'it', text: 'Italian' },
              ]}
              required
              rules={{
                required: 'Preferred language is required',
              }}
            />

            <Inputarea
              name="address"
              labelText="Address"
              required
              rules={{
                required: 'Address is required',
                minLength: {
                  value: 10,
                  message: 'Address must be at least 10 characters',
                },
              }}
            />

            <Togglefield
              name="subscribe"
              labelText="Subscribe to newsletter?"
              labelA="No"
              labelB="Yes"
            />

            <CheckboxInput
              name="terms"
              labelText="I accept the terms"
              required
              rules={{
                validate: (value) =>
                  value === true || 'You must accept the terms and conditions',
              }}
            />
          </div>

          <div className="form-actions">
            <Button kind="secondary" type="button" onClick={() => reset()}>
              Cancel
            </Button>

            <Button kind="primary" type="submit">
              Submit
            </Button>
          </div>
        </FormWrapper>
      </div>
    </div>
  );
};

export default Userform;
