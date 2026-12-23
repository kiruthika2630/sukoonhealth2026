import React from "react";

import { PrimaryLargeButton } from "../button";
import { FormField, FormInput, FormLabel, FormError } from "../form/formStyle";
import {
  ModalContentSection,
  SuccessModalContentWrapper,
} from "./bookAppointmentStyle";
import Dropdown from "../dropdown";
import PhoneNumberInput from "../phoneNumberInput";
import { postMethod } from "../../api";
import { validatedataObj } from "../validate";
import { captureLeadToLsq } from "../../utils/leadsquared";
const appointmentOptions = [
  {
    label: "In Person",
    value: "in-progress",
  },
  {
    label: "Online",
    value: "online",
  },
];

export default function ModalContent(props) {
  const { displayMsg, setDisplayMsg } = props;
  const [appointmentObj, setAppointmentObj] = React.useState({
    name: "",
    email: "",
    phone: "",
    type: "",
  });
  const [errorObj, setErrorObj] = React.useState({});

  const handleChangeAppointment = (e) => {
    const { name, value } = e.target;
    setAppointmentObj({ ...appointmentObj, [name]: value });
    if (Object.keys(errorObj).length !== 0) {
      delete errorObj[name];
    }
  };

  const handlePhoneNumber = (number) => {
    setAppointmentObj({ ...appointmentObj, phone: number });
    if (Object.keys(errorObj).length !== 0) {
      delete errorObj.phone;
    }
  };

  const handleDropOption = (e) => {
    const { value } = e;
    setAppointmentObj({ ...appointmentObj, type: value });
    if (Object.keys(errorObj).length !== 0) {
      delete errorObj.type;
    }
  };

  const bookAppointmentButton = async (e) => {
    e.preventDefault();
    const err = validatedataObj(appointmentObj);
    if (Object.keys(err).length === 0) {
      const url = "bookings";
      const payloaddata = {
        data: appointmentObj,
      };
      const newDataObj = await postMethod(url, payloaddata);
      const { status } = newDataObj;
      if (status === 200 || status === 201) {
        captureLeadToLsq({
          leadData: {
            ...appointmentObj,
            websiteUrl:
              typeof window !== "undefined" ? window.location.href : "",
          },
          searchBy: "Phone",
        });
        setAppointmentObj({
          name: "",
          email: "",
          phone: "",
          type: "",
        });
        setDisplayMsg(true);
      } else {
        setDisplayMsg(false);
      }
    } else {
      setErrorObj({ ...errorObj, ...err });
    }
  };

  return (
    <div>
      {!displayMsg ? (
        <ModalContentSection
          id="bookAppoinmentContainer"
          className="bookAppoinmentContainer"
        >
          <form
            id="bookAppoinmentForm"
            className="bookAppoinmentForm"
            method="POST"
          >
            <FormField>
              <FormLabel>Name</FormLabel>
              <FormInput
                id="formName"
                className="formName"
                placeholder="Enter Name"
                name="name"
                value={appointmentObj.name}
                onChange={handleChangeAppointment}
              />
              {errorObj.name && <FormError>{errorObj.name}</FormError>}
            </FormField>
            <FormField>
              <FormLabel>Email</FormLabel>
              <FormInput
                id="formEmail"
                className="formEmail"
                placeholder="Enter Email ID"
                name="email"
                value={appointmentObj.email}
                onChange={handleChangeAppointment}
              />
              {errorObj.email && <FormError>{errorObj.email}</FormError>}
            </FormField>
            <FormField>
              <FormLabel>Phone number</FormLabel>
              <PhoneNumberInput
                value={appointmentObj.phone}
                id="formPhone"
                className="formPhone"
                name="phone"
                onChange={handlePhoneNumber}
              />
              {errorObj.phone && <FormError>{errorObj.phone}</FormError>}
            </FormField>

            <FormField>
              <FormLabel>Appointment type</FormLabel>
              <Dropdown
                id="formType"
                className="formType"
                options={appointmentOptions}
                value={appointmentObj.type}
                name="type"
                onChange={handleDropOption}
              />
              {errorObj.type && <FormError>{errorObj.type}</FormError>}
            </FormField>
            <PrimaryLargeButton
              name="Book Appointment"
              onClick={bookAppointmentButton}
              id="appoinmentBook"
              className="appoinmentBook"
              type="submit"
            />
          </form>
        </ModalContentSection>
      ) : (
        <SuccessModalContentWrapper>
          <p>Request has been submitted</p>
        </SuccessModalContentWrapper>
      )}
    </div>
  );
}
