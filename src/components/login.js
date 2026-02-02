import React from 'react';
import { useFormik } from 'formik';
import { validationSchema } from '../yup';

const initialValues = {
  username: '',
  password: '',
  confirmPassword: '',
  email: '',
  confirmEmail: '',
  phone: '',
  gender: '',
  dob: '',
  bloodGroup: '',
  bio: '',
  agreeToTerms: false,
  height: '',
  weight: '',
  chronicIllness: false,
  chronicIllnessDetails: '',
  allergy: '',
  currentMedication: '',
};
//login using formik

function LoginForm() {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log('Form data', values);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formik.values.username}
          onChange={formik.handleChange}
        />
        {formik.touched.username && formik.errors.username ? (
          <div className="error">{formik.errors.username}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
        />
        {formik.touched.password && formik.errors.password ? (
          <div className="error">{formik.errors.password}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="confirmPassword">Confirm Password:</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
        />
        {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
          <div className="error">{formik.errors.confirmPassword}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
        />
        {formik.touched.email && formik.errors.email ? (
          <div className="error">{formik.errors.email}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="confirmEmail">Confirm Email:</label>
        <input
          type="email"
          id="confirmEmail"
          name="confirmEmail"
          value={formik.values.confirmEmail}
          onChange={formik.handleChange}
        />
        {formik.touched.confirmEmail && formik.errors.confirmEmail ? (
          <div className="error">{formik.errors.confirmEmail}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="phone">Phone Number:</label>
        <input
          type="text" 
          id="phone"
          name="phone"
          value={formik.values.phone}
          onChange={formik.handleChange}
        />
        {formik.touched.phone && formik.errors.phone ? (
          <div className="error">{formik.errors.phone}</div>
        ) : null}
      </div>
      <div>
        <label>Gender:</label>
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formik.values.gender === 'male'}
              onChange={formik.handleChange}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formik.values.gender === 'female'}
              onChange={formik.handleChange}
            />
            Female
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="other"
              checked={formik.values.gender === 'other'}
              onChange={formik.handleChange}
            />
            Other
          </label>

         
        </div>
        {formik.touched.gender && formik.errors.gender ? (
          <div className="error">{formik.errors.gender}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="dob">Date of Birth:</label>
        <input
          type="date"
          id="dob"
          name="dob"
          value={formik.values.dob}
          onChange={formik.handleChange}
        />
        {formik.touched.dob && formik.errors.dob ? (
          <div className="error">{formik.errors.dob}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="bloodGroup">Blood Group:</label>
        <select
          id="bloodGroup"
          name="bloodGroup"
          value={formik.values.bloodGroup}
          onChange={formik.handleChange}
        >
          <option value="">Select</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
        {formik.touched.bloodGroup && formik.errors.bloodGroup ? (
          <div className="error">{formik.errors.bloodGroup}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="height">Height (cm):</label>
        <input
          type="number"
          id="height"
          name="height"
          value={formik.values.height}
          onChange={formik.handleChange}
        />
        {formik.touched.height && formik.errors.height ? (
          <div className="error">{formik.errors.height}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="weight">Weight (kg):</label>
        <input
          type="number"
          id="weight"
          name="weight"
          value={formik.values.weight}
          onChange={formik.handleChange}
        />
        {formik.touched.weight && formik.errors.weight ? (
          <div className="error">{formik.errors.weight}</div>
        ) : null}
      </div>
      <div>
        <label htmlFor="bio">Bio:</label>
        <textarea
          id="bio"
          name="bio"
          value={formik.values.bio}
          onChange={formik.handleChange}
        />
        {formik.touched.bio && formik.errors.bio ? (
          <div className="error">{formik.errors.bio}</div>
        ) : null}
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            name="chronicIllness"
            checked={formik.values.chronicIllness}
            onChange={formik.handleChange}
          />
          Do you have any chronic illnesses?
        </label>
        {formik.touched.chronicIllness && formik.errors.chronicIllness ? (
          <div className="error">{formik.errors.chronicIllness}</div>
        ) : null}
      </div>

      {formik.values.chronicIllness && (
        <>
          <div>
            <label htmlFor="chronicIllnessDetails">Chronic Illness Details:</label>
            <textarea
              id="chronicIllnessDetails"
              name="chronicIllnessDetails"
              value={formik.values.chronicIllnessDetails}
              onChange={formik.handleChange}
            />
            {formik.touched.chronicIllnessDetails && formik.errors.chronicIllnessDetails ? (
              <div className="error">{formik.errors.chronicIllnessDetails}</div>
            ) : null}
          </div>
          <div>
            <label htmlFor="allergy">Allergies:</label>
            <textarea
              id="allergy"
              name="allergy"
              value={formik.values.allergy}
              onChange={formik.handleChange}
            />
            {formik.touched.allergy && formik.errors.allergy ? (
              <div className="error">{formik.errors.allergy}</div>
            ) : null}
          </div>
          <div>
            <label htmlFor="currentMedication">Current Medication:</label>
            <textarea
              id="currentMedication"
              name="currentMedication"
              value={formik.values.currentMedication}
              onChange={formik.handleChange}
            />
            {formik.touched.currentMedication && formik.errors.currentMedication ? (
              <div className="error">{formik.errors.currentMedication}</div>
            ) : null}
          </div>
        </>
      )}

      <div>
        <label>
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formik.values.agreeToTerms}
            onChange={formik.handleChange}
          />
          I agree to the terms and conditions
        </label>
        {formik.touched.agreeToTerms && formik.errors.agreeToTerms ? (
          <div className="error">{formik.errors.agreeToTerms}</div>
        ) : null}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default LoginForm;
