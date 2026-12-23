import React from "react";
import { Link } from "gatsby";

import { StaticStyle } from "./cheerSubscribeStyle";
import { DefaultButton, PrimaryLargeButton } from "../button";
import BookAppointmentModal from "../bookAppointmentModal";
import { FormError, FormInput, FormSuccess } from "../form/formStyle";
import { postMethod } from "../../api";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import Title from "../../newDesignComponents/title";

function CheerSubscribe(props) {
  const { title, subTitle, image, type } = props;
  const [openModal, setOpenModal] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState("");
  const [emailSuccess, setEmailSuccess] = React.useState("");

  const onOpenModal = React.useCallback(() => {
    setOpenModal(true);
  });

  const onCloseModal = React.useCallback(() => {
    setOpenModal(false);
  });

  const subscribeMail = async () => {
    const checkEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      setEmailError("Please enter your email address*");
      setEmailSuccess("");
    } else if (!checkEmail.test(email)) {
      setEmailError("Invalid email address*");
      setEmailSuccess("");
    } else {
      const url = "subscriptions";
      const payloaddata = {
        data: {
          email: email,
        },
      };
      const newDataObj = await postMethod(url, payloaddata);
      const { status } = newDataObj;
      if (status === 200) {
        setEmail("");
        setEmailSuccess("Subscribed successfully!");
      } else {
        setEmailError("Subscription failed, please try again later");
      }
    }
  };
  const handleChange = React.useCallback((e) => {
    setEmail(e.target.value);
    setEmailError("");
  });
  return (
    <StaticStyle.StaticContainer bg={props.bg} cardName={type}>
      <MaxWidthContainer>
        <StaticStyle.StaticWrapper cardName={type}>
          <StaticStyle.StaticTextWrapper cardName={type}>
            <Title title={title} subTitle={subTitle} />
            {/* <h2 className="cheer-card-title">{title}</h2>
            <h5 className="cheer-card-sub-title">{subTitle}</h5> */}
            {type === "subscribe" && (
              <StaticStyle.SubScribeInputSection>
                <FormInput
                  id="subscribeEmail"
                  className="subscribeEmail"
                  bg="#fff"
                  placeholder="Your email"
                  onChange={handleChange}
                  value={email}
                />
                {emailError && <FormError> {emailError} </FormError>}
                {emailSuccess && <FormSuccess> {emailSuccess} </FormSuccess>}
              </StaticStyle.SubScribeInputSection>
            )}
            {title === "Explore Sukoon" ? (
              <Link to="/clinical-programs">
                <DefaultButton
                  id="explore_sukoon"
                  className="explore_sukoon"
                  name={props.btnName ? props.btnName : "View Program"}
                />
              </Link>
            ) : (
              <PrimaryLargeButton
                id="cheerUpBtn"
                className="cheerUpBtn"
                name={type === "subscribe" ? "Subscribe" : `Book Appointment`}
                onClick={type === "subscribe" ? subscribeMail : onOpenModal}
              />
            )}
          </StaticStyle.StaticTextWrapper>
          <StaticStyle.StaticImageWrapper cardName={type}>
            <img src={image} alt="carousel" />
            <div className="cheerUpBtn-responsive-wrapper">
              <PrimaryLargeButton
                className="cheerUpBtn-responsive"
                name={type === "subscribe" ? "Subscribe" : `Book Appointment`}
                onClick={type === "subscribe" ? subscribeMail : onOpenModal}
              />
            </div>
          </StaticStyle.StaticImageWrapper>
        </StaticStyle.StaticWrapper>
        <BookAppointmentModal
          open={openModal}
          onCloseModal={onCloseModal}
          title={props.btnName ? props.btnName : "Book an Appoinment"}
        />
      </MaxWidthContainer>
    </StaticStyle.StaticContainer>
  );
}

export default CheerSubscribe;
