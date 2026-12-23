import React from "react";

const MapComponent = (props) => {
  const { locationLink } = props;
  const [title] = React.useState("MapLink");
  return (
    <div>
      <iframe
        sandbox
        title={title}
        src={locationLink}
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        rel="nofollow"
      ></iframe>
    </div>
  );
};

export default MapComponent;
