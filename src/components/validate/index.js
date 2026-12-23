const checkEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const checkName = /^[a-zA-Z\s]+$/;

export const validatedataObj = (values) => {
  const errors = {};
  const errorMsg = "This field is required";
  const dataObject = Object.keys(values);
  const removeItem = dataObject.indexOf("information");
  let fieldArray = "";

  if (removeItem > -1) {
    dataObject.splice(removeItem, 1);
  }
  dataObject.forEach((x) => {
    switch (x) {
      case "name":
        fieldArray =
          values[x].length === 0
            ? (errors[x] = errorMsg)
            : !checkName.test(values[x]) ||
              values[x].replace(/\s/g, "").length === 0
            ? (errors[x] = "Please enter a valid name")
            : "";
        break;
      case "email":
        fieldArray =
          values[x].length === 0
            ? (errors[x] = errorMsg)
            : !checkEmail.test(values[x])
            ? (errors[x] = "Please enter a valid email")
            : "";
        break;

      case "phone":
        fieldArray =
          values[x].length === 0
            ? (errors[x] = errorMsg)
            : values[x].length < 10
            ? (errors[x] = "Please enter a valid phone number")
            : "";
        break;

      default:
        fieldArray = values[x].length === 0 ? (errors[x] = errorMsg) : "";
        break;
    }
    return fieldArray;
  });
  return errors;
};
