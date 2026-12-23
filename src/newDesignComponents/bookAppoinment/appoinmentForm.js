import React from "react";
import Dropdown from "../../components/dropdown";
import {
  FormField,
  FormInput,
  FormLabel,
  FormError,
  FormFieldWrapper,
  ModalContentSection,
} from "./style";
import { PrimaryLargeButton } from "../../components/button";
import { postMethod } from "../../api";
import { validatedataObj } from "../../components/validate";
import SuccessPageComponent from "./successPage";
import { captureLeadToLsq } from "../../utils/leadsquared";
function AppoinmentForm(props) {
  const [appointmentObj, setAppointmentObj] = React.useState({
    name: "",
    email: "",
    phone: "",
    type: "",
  });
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
  const [errorObj, setErrorObj] = React.useState({});

  const { modalForm, btnName, homepage, displayMsg, setDisplayMsg, blogPage } =
    props;

  const handleChangeAppointment = (e) => {
    const { name, value } = e.target;
    setAppointmentObj({ ...appointmentObj, [name]: value });
    if (Object.keys(errorObj).length !== 0) {
      delete errorObj[name];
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

        setDisplayMsg(true);
        setAppointmentObj({
          name: "",
          email: "",
          phone: "",
          type: "",
        });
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
          btnStyle={homepage}
        >
          <form
            id="bookAppoinmentForm"
            className="bookAppoinmentForm"
            method="POST"
          >
            <input
              type="hidden"
              name="website_url_capture"
              value={typeof window !== "undefined" ? window.location.href : ""}
              readOnly
            />
            <FormFieldWrapper blogPage={blogPage}>
              <FormField btnStyle={homepage} blogPage={blogPage}>
                <FormLabel labelHeight={homepage}>Name</FormLabel>
                <FormInput
                  id="formName"
                  className="formName"
                  placeholder="Enter  Name"
                  name="name"
                  color="#272727"
                  value={appointmentObj.name}
                  onChange={handleChangeAppointment}
                />
                {errorObj.name && <FormError>{errorObj.name}</FormError>}
              </FormField>
              <FormField positionChange="leftside1" blogPage={blogPage}>
                <FormLabel labelHeight={homepage}>Email ID</FormLabel>
                <FormInput
                  id="formEmail"
                  className="formEmail"
                  placeholder="Enter Email ID"
                  name="email"
                  color="#272727"
                  value={appointmentObj.email}
                  onChange={handleChangeAppointment}
                />
                {errorObj.email && <FormError>{errorObj.email}</FormError>}
              </FormField>
              <FormField positionChange="leftside2" blogPage={blogPage}>
                <FormLabel labelHeight={homepage}>Phone number</FormLabel>
                <FormInput
                  id="formEmail"
                  className="formEmail"
                  placeholder="Enter Phone number"
                  name="phone"
                  color="#272727"
                  value={appointmentObj.phone}
                  onChange={handleChangeAppointment}
                />
                {errorObj.phone && <FormError>{errorObj.phone}</FormError>}
              </FormField>
            </FormFieldWrapper>

            <FormFieldWrapper blogPage={blogPage}>
              <FormField positionChange="rightside1" blogPage={blogPage}>
                <FormLabel labelHeight={homepage}>Phone number</FormLabel>
                <FormInput
                  id="formEmail"
                  className="formEmail"
                  placeholder="Enter Phone number"
                  name="phone"
                  color="#272727"
                  value={appointmentObj.phone}
                  onChange={handleChangeAppointment}
                />
                {errorObj.phone && <FormError>{errorObj.phone}</FormError>}
              </FormField>
              <FormField positionChange="rightside2">
                <FormLabel labelHeight={homepage}>Email ID</FormLabel>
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
              <FormField blogPage={blogPage}>
                <FormLabel labelHeight={homepage}>Appointment type</FormLabel>
                <Dropdown
                  id="formType"
                  className="formType"
                  classNames="formType"
                  options={appointmentOptions}
                  value={appointmentObj.type}
                  name="type"
                  onChange={handleDropOption}
                />
                {errorObj.type && <FormError>{errorObj.type}</FormError>}
              </FormField>
            </FormFieldWrapper>
            <PrimaryLargeButton
              name={
                modalForm
                  ? btnName
                    ? btnName
                    : "Get help now"
                  : "Request a Call Back"
              }
              onClick={bookAppointmentButton}
              id="appoinmentBook"
              className="appoinmentBook"
              type="submit"
            />
          </form>
        </ModalContentSection>
      ) : (
        <SuccessPageComponent />
      )}
    </div>
  );
}

export default AppoinmentForm;
