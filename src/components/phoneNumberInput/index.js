import React from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { ValidationText } from "../../styles/homePageStyle";

export default function PhoneNumberInput({ value, onChange, id, className }) {
  const [placeholderText] = React.useState("Enter Phone number");
  const handleChange = React.useCallback((e) => onChange(e));
  return (
    <>
      <PhoneInput
        placeholder={placeholderText}
        onChange={handleChange}
        id={id}
        className={className}
        value={value}
        international
        isValidPhoneNumber={isValidPhoneNumber}
        error={
          value
            ? isValidPhoneNumber(value)
              ? undefined
              : "Invalid phone number"
            : "Phone number required"
        }
      />
      {value && isValidPhoneNumber(value) ? (
        ""
      ) : (
        <>
          {value ? (
            <ValidationText>
              <p>Please enter a valid mobile number</p>
            </ValidationText>
          ) : null}
          {value === undefined ? (
            <ValidationText>
              <p>This field is required</p>
            </ValidationText>
          ) : (
            ""
          )}
        </>
      )}
    </>
  );
}
