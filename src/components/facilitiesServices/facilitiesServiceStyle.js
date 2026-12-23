import styled from "styled-components";

import variables from "../../styles/variables";

const { colors } = variables;
const FacilitiesServicesContainer = styled.div`
  // border-radius: 0px 400px 0px 0px;
  padding: ${(props) => (props.service ? "0.5rem 0rem 0" : "2rem 5rem 0")};
  margin: 0rem 0;
  @media (max-width: 1100px) {
    height: fit-content;
    border-radius: 0px;
    background-color: ${colors.light};
    padding: 0rem 1rem;
    margin: 1rem 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) =>
      props.pageTitle === "Chhatarpur" ? "2rem 3rem 0" : "0rem 3rem 0"};
    margin: 0px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2rem 3rem 0;
    margin: 0px;
  }
  @media (max-width: 768px) {
    padding: 0;
  }
`;

const FacilitiesServiceHeaderText = styled.p`
  font-family: "Lucida-Regular";
  font-size: 504px;
  font-weight: 400;
  line-height: 60px;
  letter-spacing: 0em;
  margin-top: 0px;
  margin-bottom: 1rem;
  @media (max-width: 768px) {
    font-size: 24px;
    line-height: 28px;
    margin: 0.5rem 0;
  }
`;
const FacilitiesHeaderWrapper = styled.div`
  height: fit-content;

  @media (max-width: 1024px) {
    width: fit-content;
  }
`;

const FacilitiesServiceSpan = styled.span`
  font-family: Lato;
  font-size: 28px;
  font-weight: 400;
  line-height: 46px;
  letter-spacing: 0em;
  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 28px;
  }
`;

const FacilitiesServiceListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin: 2rem 1.5rem 3rem 0;
  @media (max-width: 1100px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: ${(props) =>
      props.pageTitle === "Delhi"
        ? "2rem 1.5rem 2.75rem 0"
        : "0rem 1.5rem 2.75rem 0"};
  }
  @media (max-width: 1100px) {
    grid-template-columns: repeat(3, 1fr);
    margin: 1rem 0 0;
    border-bottom: 2px solid #d9d9d9;
    overflow-x: scroll;
    scrollbar-width: none !important;
  }
`;

const FacilitiesServiceListTitle = styled.p`
  font-family: "Lato-Bold";
  font-size: 24px;
  font-weight: 700;
  line-height: 38px;
  letter-spacing: 0px;
  text-align: left;
  color: ${(props) => (props.isSelected ? "#13443E" : "#272727")};
  background-color: ${(props) => (props.isSelected ? "#F5F7F6" : "#fff")};
  padding: 1.5rem 1rem;
  cursor: pointer;
  margin: 0.5rem 0.5rem;
  width: 320px;
  border-radius: 4px;
  border-left: ${(props) =>
    props.isSelected ? "6px solid #13443E" : "6px solid #fff"};
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 22px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 20px;
  }
  @media (max-width: 1100px) {
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    width: auto;
    color: ${(props) => (props.isSelected ? "#13443E" : "#B4B4B4")};
    border-left: none;
    background-color: #fff;
    padding: 1rem 0rem 0.5rem;
    margin: 0;
    position: relative;
    &::after {
      content: "";
      display: block;
      width: 100%;
      border-bottom: ${(props) =>
        props.isSelected ? "4px solid #13443e" : "none"};
      position: absolute;
      bottom: 0px;
      border-radius: 5px;
    }
  }
  @media screen and (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
  @media screen and (max-width: 375px) {
    font-size: 16px;
    line-height: 30px;
  }
`;

const FacilitiesListItemsWrapper = styled.div`
  margin: 2rem auto 3rem;
  display: flex;
  gap: 1rem;
  align-items: center;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 2.5rem auto 2.15rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 2.5rem auto 2.15rem;
  }
  @media (max-width: 768px) {
    margin: 1rem 0rem 0.5rem;
    gap: 6px;
    width: 100%;
  }
`;

const FacilitiesItemDot = styled.img`
  height: 16px;
  width: 16px;
  @media (max-width: 768px) {
    // display: none;
  }
`;
const FacilitiesItem = styled.span`
  font-family: Lato-Regular;
  font-size: 22px;
  line-height: 38px;
  letter-spacing: -0.01em;
  text-align: left;
  font-weight: 400;
  letter-spacing: 0.5px;
  color: #656565;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 18px;
    line-height: 32px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 32px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0.5px;
  }
`;

const FacilitiesListContainer = styled.div`
  display: flex;
  @media (max-width: 768px) {
    min-width: 180px;
  }
`;
const SubFacilitiesWrapper = styled.div`
  display: flex;
  @media (max-width: 1100px) {
    flex-direction: column;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: ${(props) => (props.pageTitle === "Delhi" ? "0" : "2rem 0 0")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
  }
`;
const SubListWrapper = styled.div`
  margin: ${(props) =>
    props.selected
      ? "2.5rem 3rem 0.5rem"
      : props.pageTitle === "Delhi"
      ? "3.25rem 0 0rem"
      : "0"};
  h5 {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: left;
    margin: 0;
    color: #484848;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: ${(props) =>
      props.selected
        ? "0rem 1rem 0.5rem"
        : props.pageTitle === "Delhi"
        ? "1.25rem 0 0"
        : "0"};
    font-size: 20px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: ${(props) =>
      props.selected
        ? "2.5rem 3rem 0.5rem"
        : props.pageTitle === "Delhi"
        ? "1.25rem 0"
        : "0"};
  }
  @media (max-width: 1100px) {
    h5 {
      display: ${(props) => (props.pageTitle === "Delhi" ? "block " : "none")};
    }
  }
  @media (max-width: 768px) {
    margin: ${(props) =>
      props.selected ? "0;" : props.pageTitle === "Delhi" ? "1.5rem 0 0" : "0"};
    h5 {
      // display: ${(props) =>
        props.pageTitle === "Delhi" ? "block " : "none"};
      line-height: 19px;
      color: #13443e;
    }
  }
`;
const FacilitiesContentWrapper = styled(SubFacilitiesWrapper)`
  @media (max-width: 1100px) {
    flex-direction: row;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 0;
  }
`;
const SubListFacilitiesWrapper = styled.div`
  margin: 0 1rem 0 3rem;
  @media (max-width: 768px) {
    margin: 0;
  }
`;
const FacilitiesSideMenuWrapper = styled.div`
  background-color: #fff;
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 90%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
  }
`;
const FacilitiesNestedWrapper = styled.div`
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    flex: 1;
  }
`;
const FacilitiesNestedSubWrapper = styled.div`
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
  }
`;
const FacilitiesMainContainer = styled.section`
  // background-color: #f5f7f68c;
`;
const FacilitiesWebTabWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;
const FacilitiesRespTabWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
export {
  FacilitiesServicesContainer,
  FacilitiesServiceHeaderText,
  FacilitiesHeaderWrapper,
  FacilitiesServiceSpan,
  FacilitiesServiceListWrapper,
  FacilitiesServiceListTitle,
  FacilitiesListItemsWrapper,
  FacilitiesItemDot,
  FacilitiesItem,
  FacilitiesListContainer,
  SubFacilitiesWrapper,
  SubListWrapper,
  FacilitiesContentWrapper,
  SubListFacilitiesWrapper,
  FacilitiesSideMenuWrapper,
  FacilitiesNestedWrapper,
  FacilitiesNestedSubWrapper,
  FacilitiesMainContainer,
  FacilitiesWebTabWrapper,
  FacilitiesRespTabWrapper,
};
