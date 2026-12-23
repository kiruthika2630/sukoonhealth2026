import React from "react";
import { BookContainer, MaxWidthContainer } from "./style";
import Title from "../title";
import AppoinmentForm from "./appoinmentForm";
function BookAppoinment({
  cusPadding,
  title = "We are here for you",
  subTitle = "Take the first step towards recovery today.",
}) {
  const [displayMsg, setDisplayMsg] = React.useState(false);
  return (
    <BookContainer cusPadding={cusPadding}>
      <MaxWidthContainer>
        {!displayMsg ? (
          <Title
            title={title}
            subTitle={subTitle}
          />
        ) : null}
        <AppoinmentForm
          homepage
          displayMsg={displayMsg}
          setDisplayMsg={setDisplayMsg}
        />
      </MaxWidthContainer>
    </BookContainer>
  );
}

export default BookAppoinment;
