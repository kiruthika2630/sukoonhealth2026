import React, { useMemo, useEffect } from "react";
import { FormContainer } from "./getInTouchStyle";
import Select, { createFilter } from "react-select";
import {
  FormField,
  FormInput,
  FormLabel,
  FormtextArea,
  FormError,
} from "../form/formStyle";
import { SuccessModalContentWrapper } from "../bookAppointmentModal/bookAppointmentStyle";
import { PrimaryLargeButton } from "../button";
import countryList from "react-select-country-list";
import { postMethod } from "../../api";
import PhoneNumberInput from "../phoneNumberInput";
import { getInTouchValidatedataObj } from "../validate/get-in-touch-validate";
import { captureLeadToLsq } from "../../utils/leadsquared";

function TouchForm(props) {
  const { frompath, formSuccess, setformSuccess } = props;
  const [getIntouchForm, setgetIntouchForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    information: "",
  });
  const options = useMemo(() => countryList().getData(), []);
  const [errorObj, setErrorObj] = React.useState({});
  const [countryListArr, setcountryListArr] = React.useState([]);

  const handleChanges = React.useCallback((e) => {
    const { name, value } = e.target;
    setgetIntouchForm((prevGetIntouchForm) => ({
      ...prevGetIntouchForm,
      [name]: value,
    }));
    setErrorObj((prevErrorObj) => {
      const updatedErrorObj = { ...prevErrorObj };
      delete updatedErrorObj[name];
      return updatedErrorObj;
    });
  }, []);

  const handleCountryChanges = React.useCallback((val, name) => {
    setgetIntouchForm({ ...getIntouchForm, [name]: val });
    if (Object.keys(errorObj).length !== 0) {
      delete errorObj[name];
    }
  });
  const handlePhoneNumber = React.useCallback((number) => {
    setgetIntouchForm({ ...getIntouchForm, phone: number });
    if (Object.keys(errorObj).length !== 0) {
      delete errorObj.phone;
    }
  });

  const handleMap = (x) => {
    const tempArr = [];
    const obj = {
      label: x.label,
      value: x.label,
    };
    tempArr.push(obj);
    return obj;
  };
  const convertCountry = () => {
    const countryListArray =
      options.length > 0 ? options.map((x) => handleMap(x)) : [];
    setcountryListArr(countryListArray);
  };
  useEffect(() => {
    convertCountry();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);
  const handlesubmit = async (e) => {
    e.preventDefault();
    const err = getInTouchValidatedataObj(getIntouchForm);
    if (Object.keys(err).length === 0) {
      const url = frompath ? frompath : "get-in-touches";
      const payloaddata = {
        data: getIntouchForm,
      };
      const newDataObj = await postMethod(url, payloaddata);
      const { status } = newDataObj;
      if (status === 200 || status === 201) {
        captureLeadToLsq({
          leadData: {
            ...getIntouchForm,
            websiteUrl:
              typeof window !== "undefined" ? window.location.href : "",
          },
          searchBy: "Phone",
        });

        setgetIntouchForm({
          name: "",
          email: "",
          phone: "",
          country: "",
          information: "",
        });
        setformSuccess(true);
      } else {
        setformSuccess(false);
      }
    } else {
      setErrorObj({ ...errorObj, ...err });
    }
  };
  return (
    <FormContainer
      padding={frompath === "virtual-consultations" ? "0" : "1.5rem"}
      maxHeight={frompath === "virtual-consultations"}
    >
      {!formSuccess ? (
        <div id="touchFormContainer" className="touchFormContainer">
          <form id="touchForm" className="touchForm" method="POST">
            <input
              type="hidden"
              name="website_url_capture"
              value={typeof window !== "undefined" ? window.location.href : ""}
              readOnly
            />
            <FormField>
              <FormLabel>Name</FormLabel>
              <FormInput
                id="touchformName"
                className="touchformName"
                placeholder="Enter Name"
                name="name"
                onChange={handleChanges}
                value={getIntouchForm.name}
              />
              {errorObj.name && <FormError>{errorObj.name}</FormError>}
            </FormField>
            <FormField>
              <FormLabel>Email </FormLabel>
              <FormInput
                placeholder="Enter Email ID"
                name="email"
                id="touchformEmail"
                className="touchformEmail"
                type="email"
                onChange={handleChanges}
                value={getIntouchForm.email}
              />
              {errorObj.email && <FormError>{errorObj.email}</FormError>}
            </FormField>
            <FormField>
              <FormLabel>Phone number</FormLabel>
              <PhoneNumberInput
                id="touchformPhone"
                className="touchformPhone"
                value={getIntouchForm.phone}
                name="phone"
                onChange={handlePhoneNumber}
              />
              {errorObj.phone && <FormError>{errorObj.phone}</FormError>}
            </FormField>
            <FormField>
              <FormLabel>Country</FormLabel>
              <Select
                options={countryListArr}
                name="country"
                id="touchformSelect"
                className="touchformSelect"
                placeholder="Select country"
                defaultValue={getIntouchForm.country}
                onChange={(e) => handleCountryChanges(e.label, "country")}
                filterOption={createFilter({ matchFrom: "start" })}
              />
              {errorObj.country && <FormError>{errorObj.country}</FormError>}
            </FormField>
            <FormField>
              <FormLabel> Message</FormLabel>
              <FormtextArea
                placeholder="Leave us a message"
                id="touchformMessage"
                className="touchformMessage"
                name="information"
                value={getIntouchForm.information}
                onChange={handleChanges}
                rows="5"
                cols="50"
              />
              {errorObj.information && (
                <FormError>{errorObj.information}</FormError>
              )}
            </FormField>
            <PrimaryLargeButton
              name="Submit"
              onClick={handlesubmit}
              id="touchFormSubmit"
              className="touchFormSubmit"
              type="submit"
            />
          </form>
        </div>
      ) : (
        <SuccessModalContentWrapper>
          <p>Your Request Has Been Submitted Successfully </p>
        </SuccessModalContentWrapper>
      )}
    </FormContainer>
  );
}

export default TouchForm;
