import React from "react";
import Select, { components } from "react-select";
import { getUrlFromImportPath } from "../../utils/cloudinary";
export default function Dropdown(props) {
  const {
    options,
    placeholder,
    placeholderClass,
    value,
    onChange,
    id,
    className,
    classNames,
  } = props;
  const [defaultPlaceholder] = React.useState("Select Appointment type");
  const handleDropOption = React.useCallback((e) => {
    onChange(e);
  });
  const CustomDropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <img
          src={getUrlFromImportPath(
            "../../newDesignImages/homepage/downArrow-select.svg"
          )}
          alt="downArrow"
        />
      </components.DropdownIndicator>
    );
  };
  return (
    <Select
      components={{ DropdownIndicator: CustomDropdownIndicator }}
      id={id}
      className={className}
      defaultValue={value}
      classNames={{
        control: () =>
          classNames
            ? `${classNames}-control`
            : "react-custom-control-dropdown",
        container: () =>
          classNames ? `${classNames}-container` : "react-custom-dropdown",
        placeholder: () =>
          placeholderClass ? placeholderClass : "react-custom-placeholder",
      }}
      onChange={handleDropOption}
      options={options || []}
      placeholder={placeholder ? placeholder : defaultPlaceholder}
    />
  );
}
