import React from 'react';
import moment from 'moment';
import { Formik, Form } from 'formik';
import FormikErrorFocus from 'formik-error-focus';
import * as Yup from 'yup';

import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import Checkbox from '@mui/material/Checkbox';
import Switch from '@mui/material/Switch';

import { userFormClasses } from './Userform.styles';

const Userform = () => {
  const initialForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    userName: '',
    password: '',
    confirmPassword: '',
    address: '',
    preferredLanguage: '',
    subscription: false,
    acceptTerms: false,
  };

  const preferredLanguages = [
    { value: 'en', text: 'English' },
    { value: 'fr', text: 'French' },
    { value: 'de', text: 'German' },
    { value: 'es', text: 'Spanish' },
    { value: 'it', text: 'Italian' },
  ];

  const genderOptions = [
    { value: 'male', text: 'Male' },
    { value: 'female', text: 'Female' },
    { value: 'other', text: 'Other' },
  ];

  const formValidation = Yup.object({
    firstName: Yup.string().trim().required('First name is required'),
    lastName: Yup.string().trim().required('Last name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
      .required('Phone number is required'),
    userName: Yup.string().min(4).required('Username is required'),
    password: Yup.string().min(6).required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),
    gender: Yup.string().required('Gender is required'),
    dateOfBirth: Yup.date().required('Date of birth is required'),
    address: Yup.string().min(10).required('Address is required'),
    preferredLanguage: Yup.string().required('Preferred language is required'),
    acceptTerms: Yup.boolean().oneOf([true], 'You must accept the terms'),
  });

  const onFormSubmit = (values) => {
    console.log('Submitting form....');
    setTimeout(() => {
      console.log('Submitted: ', values);
    }, 3000);
  };

  return (
    <Formik
      initialValues={initialForm}
      validationSchema={formValidation}
      onSubmit={onFormSubmit}
    >
      {({ values, errors, touched, setFieldValue }) => (
        <div className={userFormClasses.appContainer}>
          <div className={userFormClasses.formCard}>
            <Form>
              <Typography variant="h6" gutterBottom>
                User Registration
              </Typography>

              <div className={userFormClasses.formGrid}>
                <div>
                  <Typography variant="subtitle2">First Name</Typography>
                  <TextField
                    id="firstName"
                    name="firstName"
                    placeholder="Enter first name"
                    fullWidth
                    value={values.firstName}
                    onChange={(e) => setFieldValue('firstName', e.target.value)}
                    error={touched.firstName && Boolean(errors.firstName)}
                  />
                  {touched.firstName && errors.firstName && (
                    <Typography variant="caption" color="error">
                      {errors.firstName}
                    </Typography>
                  )}
                </div>

                <div>
                  <Typography variant="subtitle2">Last Name</Typography>
                  <TextField
                    id="lastName"
                    name="lastName"
                    placeholder="Enter last name"
                    fullWidth
                    value={values.lastName}
                    onChange={(e) => setFieldValue('lastName', e.target.value)}
                    error={touched.lastName && Boolean(errors.lastName)}
                  />
                  {touched.lastName && errors.lastName && (
                    <Typography variant="caption" color="error">
                      {errors.lastName}
                    </Typography>
                  )}
                </div>

                <div>
                  <Typography variant="subtitle2">Email</Typography>
                  <TextField
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    fullWidth
                    value={values.email}
                    onChange={(e) => setFieldValue('email', e.target.value)}
                    error={touched.email && Boolean(errors.email)}
                  />
                  {errors.email && touched.email && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.email}
                    </Typography>
                  )}
                </div>

                <div>
                  <Typography variant="subtitle2">Phone</Typography>
                  <TextField
                    id="phone"
                    name="phone"
                    placeholder="Enter phone number"
                    type="tel"
                    fullWidth
                    value={values.phone}
                    onChange={(e) => setFieldValue('phone', e.target.value)}
                    error={touched.phone && Boolean(errors.phone)}
                  />
                  {errors.phone && touched.phone && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.phone}
                    </Typography>
                  )}
                </div>
              </div>

              <div className={userFormClasses.formGrid}>
                <div>
                  <Typography variant="subtitle2" sx={{ mt: 2 }}>
                    Gender
                  </Typography>
                  <RadioGroup
                    row
                    name="gender"
                    value={values.gender}
                    onChange={(e) => setFieldValue('gender', e.target.value)}
                  >
                    {genderOptions.map((gender) => (
                      <FormControlLabel
                        key={gender.value}
                        value={gender.value}
                        control={<Radio />}
                        label={gender.text}
                      />
                    ))}
                  </RadioGroup>
                  {errors.gender && touched.gender && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.gender}
                    </Typography>
                  )}
                </div>
                <div>
                  <Typography variant="subtitle2">Date of Birth</Typography>
                  <TextField
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    placeholder="Select date of birth"
                    fullWidth
                    value={values.dateOfBirth}
                    onChange={(e) =>
                      setFieldValue('dateOfBirth', e.target.value)
                    }
                    error={touched.dateOfBirth && Boolean(errors.dateOfBirth)}
                    inputProps={{
                      max: moment().format('YYYY-MM-DD'),
                    }}
                  />
                  {errors.dateOfBirth && touched.dateOfBirth && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.dateOfBirth}
                    </Typography>
                  )}
                </div>
              </div>

              <div className={userFormClasses.formGrid}>
                <div>
                  <Typography variant="subtitle2" sx={{ mt: 2 }}>
                    Username
                  </Typography>
                  <TextField
                    id="userName"
                    name="userName"
                    placeholder="Choose a username"
                    fullWidth
                    value={values.userName}
                    onChange={(e) => setFieldValue('userName', e.target.value)}
                    error={touched.userName && Boolean(errors.userName)}
                  />
                  {errors.userName && touched.userName && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.userName}
                    </Typography>
                  )}
                </div>

                <div>
                  <Typography variant="subtitle2" sx={{ mt: 2 }}>
                    Password
                  </Typography>
                  <TextField
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    fullWidth
                    value={values.password}
                    onChange={(e) => setFieldValue('password', e.target.value)}
                    error={touched.password && Boolean(errors.password)}
                  />
                  {errors.password && touched.password && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.password}
                    </Typography>
                  )}
                </div>

                <div>
                  <Typography variant="subtitle2">Confirm Password</Typography>
                  <TextField
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Re-enter password"
                    fullWidth
                    value={values.confirmPassword}
                    onChange={(e) =>
                      setFieldValue('confirmPassword', e.target.value)
                    }
                    error={
                      touched.confirmPassword && Boolean(errors.confirmPassword)
                    }
                  />
                  {errors.confirmPassword && touched.confirmPassword && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.confirmPassword}
                    </Typography>
                  )}
                </div>

                <div>
                  <Typography variant="subtitle2">
                    Preferred Language
                  </Typography>
                  <TextField
                    id="preferredLanguage"
                    name="preferredLanguage"
                    select
                    placeholder="Select language"
                    fullWidth
                    value={values.preferredLanguage}
                    onChange={(e) =>
                      setFieldValue('preferredLanguage', e.target.value)
                    }
                    error={
                      touched.preferredLanguage &&
                      Boolean(errors.preferredLanguage)
                    }
                  >
                    {preferredLanguages.map((language) => (
                      <MenuItem key={language.value} value={language.value}>
                        {language.text}
                      </MenuItem>
                    ))}
                  </TextField>
                  {errors.preferredLanguage && touched.preferredLanguage && (
                    <Typography component="h1" variant="caption" color="error">
                      {errors.preferredLanguage}
                    </Typography>
                  )}
                </div>
              </div>

              <div>
                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                  Address
                </Typography>
                <TextField
                  id="address"
                  name="address"
                  placeholder="Enter full address"
                  multiline
                  rows={3}
                  fullWidth
                  value={values.address}
                  onChange={(e) => setFieldValue('address', e.target.value)}
                  error={touched.address && Boolean(errors.address)}
                />
                {errors.address && touched.address && (
                  <Typography component="h1" variant="caption" color="error">
                    {errors.address}
                  </Typography>
                )}
              </div>

              <div>
                <FormControlLabel
                  control={
                    <Switch
                      checked={values.subscription}
                      onChange={(e) =>
                        setFieldValue('subscription', e.target.checked)
                      }
                    />
                  }
                  label="Subscribe to newsletter"
                />
              </div>

              <div>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={values.acceptTerms}
                      onChange={(e) =>
                        setFieldValue('acceptTerms', e.target.checked)
                      }
                    />
                  }
                  label="I accept the terms and conditions"
                />
                {errors.acceptTerms && touched.acceptTerms && (
                  <Typography component="h1" variant="caption" color="error">
                    {errors.acceptTerms}
                  </Typography>
                )}
              </div>

              <div className={userFormClasses.formActions}>
                <Button type="reset" variant="outlined">
                  Cancel
                </Button>
                <Button type="submit" variant="contained">
                  Submit
                </Button>
              </div>

              <FormikErrorFocus />
            </Form>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default Userform;
