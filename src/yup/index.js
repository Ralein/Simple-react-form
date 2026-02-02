
import * as Yup from 'yup';
import yupPassword from 'yup-password';
yupPassword(Yup); // extend yup verify

export const validationSchema = Yup.object({
    username: Yup.string().min(3).required("Please enter valid username"),
    password: Yup.string()
    .required("No password provided.")
    .min(8, "Password is too short - should be 8 chars minimum.")
    .minLowercase(1, "password must contain at least 1 lower case letter")
    .minUppercase(1, "password must contain at least 1 upper case letter")
    .minNumbers(1, "password must contain at least 1 number")
    .minSymbols(1, "password must contain at least 1 special character"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required("Please confirm your password"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    confirmEmail: Yup.string()
    .oneOf([Yup.ref('email')], 'Emails must match')
    .required("Please confirm your email"),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Phone number must be exactly 10 digits")
    .required("Phone number is required"),
  gender: Yup.string().required("Please select your gender"),
  dob: Yup.date().required("Date of birth is required"),
  bloodGroup: Yup.string().required("Please select your blood group"),
  bio: Yup.string(),
  agreeToTerms: Yup.boolean().oneOf([true], "You must accept the terms and conditions"),
  height: Yup.number().required("Height is required").positive("Height must be a positive number"),
  weight: Yup.number().required("Weight is required").positive("Weight must be a positive number"),
  chronicIllness: Yup.boolean(),
  chronicIllnessDetails: Yup.string().when('chronicIllness', {
    is: true,
    then: (schema) => schema.required("Please provide details about chronic illnesses"),
    otherwise: (schema) => schema.notRequired(),
  }),
  allergy: Yup.string().when('chronicIllness', {
    is: true,
    then: (schema) => schema.required("Please provide details about allergies"),
    otherwise: (schema) => schema.notRequired(),
  }),
  currentMedication: Yup.string().when('chronicIllness', {
    is: true,
    then: (schema) => schema.required("Please provide details about current medication"),
    otherwise: (schema) => schema.notRequired(),
  }),
});
