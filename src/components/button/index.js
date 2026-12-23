import React from "react";

import ButtonStyle from "./buttonStyle";

const DefaultButton = ({ name, id, className, onClick }) => {
  const [BtnName] = React.useState("Click Here");

  return (
    <ButtonStyle.PrimaryButton
      onClick={onClick}
      name={id ? id : "primaryButton"}
      id={id ? id : "Click Here"}
      className={className ? className : "Click Here"}
    >
      {name ? name : BtnName}
    </ButtonStyle.PrimaryButton>
  );
};
const OutlineButton = ({ name, id, className, onClick, ...rest }) => {
  const [BtnName] = React.useState("Click Here");
  return (
    <ButtonStyle.OutlineButton
      onClick={onClick}
      id={id ? id : "Click Here"}
      name={id ? id : "OutlineButton"}
      className={className ? className : "Click Here"}
      {...rest}
    >
      {name ? name : BtnName}
    </ButtonStyle.OutlineButton>
  );
};

const OutlineLargeButton = ({ name, id, className, onClick }) => {
  const [BtnName] = React.useState("Discover");
  return (
    <ButtonStyle.OutlineLargeButton
      onClick={onClick}
      id={id ? id : "Discover"}
      className={className ? className : "Discover"}
      name={id ? id : "OutLineLargeButton"}
    >
      {name ? name : BtnName}
    </ButtonStyle.OutlineLargeButton>
  );
};

const PrimaryLargeButton = ({ name, id, className, onClick, ...rest }) => {
  const [BtnName] = React.useState("Book an Appoinment");
  return (
    <ButtonStyle.PrimaryLargeButton
      onClick={onClick}
      tabIndex="0"
      onKeyDown={onClick}
      id={id ? id : "Book an Appoinment"}
      className={className ? className : "Book an Appoinment"}
      name={id ? id : "PrimaryLargeButton"}
      {...rest}
    >
      {name ? name : BtnName}
    </ButtonStyle.PrimaryLargeButton>
  );
};

export { DefaultButton, OutlineButton, OutlineLargeButton, PrimaryLargeButton };
