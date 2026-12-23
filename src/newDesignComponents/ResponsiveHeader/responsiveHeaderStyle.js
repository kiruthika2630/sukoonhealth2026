import styled from "styled-components";

const HeaderWrapper = styled.div`
  display: none;

  @media (max-width: 768px) {
    position: fixed;
    bottom: 0;
    display: flex;
    align-items: center;
    background: #f0f7f4;
    width: 100%;
    justify-content: space-between;
    padding: 0.5rem 0;
    z-index: 1001;
  }
`;

const HeaderLogoWrapper = styled.div`
  display: flex;
  gap: 10px;
  margin-left: 15px;
  p {
    color: #13443e;
    font-size: 20px;
    font-family: "Lato-Regular";
    font-weight: 500;
    line-height: 20px;
  }
`;
const HeaderCallWrapper = styled.div`
  margin-right: 15px;
  img {
    height: 44px;
  }
`;

const MenuWrapper = styled.div`
  @media (max-width: 768px) {
    position: fixed;
    bottom: ${(props) => (props.isOpen ? "0" : "0")};
    width: 100%;
    background: #f0f7f4;
    min-height: ${(props) => (props.isOpen ? "500px" : "500px")};
    overflow: hidden;
    transition: max-height 0.3s ease-in-out;
    max-height: ${(props) => (props.isOpen ? "900px" : "900px")};
    border-radius: 10px 10px 0 0;
    z-index: 10;
  }
  @media (max-width: 350px) {
    min-height: ${(props) => (props.isOpen ? "545px" : "545px")};
  }
`;
const CloseIconContainer = styled.div`
  padding: 1rem;
  display: flex;
  justify-content: end;
`;

const CallContainerWrapper = styled.div`
  display: flex;
  justify-content: space-evenly;
  margin-bottom: 0.5rem;

  @media (max-width: 350px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
`;

const MenuContainerWrapper = styled.div`
  padding: 0.5rem 1.25rem;
  > a {
    color: #000;
    font-size: 18px;
    line-height: 28px;
    font-family: "Lato-Regular";
    font-weight: 400;
    padding: 10px 0;
    text-decoration: none;
  }
  > a:hover,
  > a:visited,
  > a:focus {
    color: #000;
  }
`;

const PhoneWrapper = styled.div`
  display: flex;
  padding: 0.5rem;
  gap: 10px;
  border-radius: 7px;
  background-color: #13443e;
  width: fit-content;
  align-items: center;
  p {
    color: #fff;
    margin: 0;
    font-size: 16px;
    line-height: 26px;
    font-family: "Lato-Regular";
    font-weight: 400;
  }
  img {
    width: 20px;
    height: 20px;
  }
`;
const SubMenuWrapper = styled.div`
  display: flex;
  flex-direction: column;
  p {
    color: #000;
    font-size: 18px;
    line-height: 28px;
    font-family: "Lato-Regular";
    font-weight: 400;
    padding: 0;
    margin: 0;
  }
`;
const SubMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
`;
const SubLinkMenu = styled(MenuContainerWrapper)`
  display: flex;
  flex-direction: column;
  padding: 0.5rem;
  transition: opacity 0.3s ease-in-out;
  a {
    font-size: 16px;
    border-bottom: 0.5px solid #c1c1c1;
    color: #000;
    text-decoration: none;
  }
  a:hover,
  a:visited,
  a:focus {
    color: #000;
  }
  a:last-child {
    border-bottom: none;
  }
  @media (max-width: 350px) {
    a {
      padding: 6px 0;
      font-size: 14px;
    }
  }
`;

const ConditionRow = styled.div`
  padding: 6px 0;
  border-bottom: 0.5px solid #c1c1c1;
  &:last-child {
    border-bottom: none;
  }
`;

const NestedLocationsList = styled.div`
  padding-left: 1rem;
  margin-top: 4px;
  a {
    display: block;
    font-size: 14px;
    color: #000;
    padding: 4px 0;
    border-bottom: none;
    text-decoration: none;
  }
  a:hover,
  a:visited,
  a:focus {
    color: #000;
  }
  a:last-child {
    padding-bottom: 0;
  }
`;
const SubMenuMainWrapper = styled.div`
  height: 300px;
  overflow-y: scroll;
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #888;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background-color: #f1f1f1;
    border-radius: 10px;
  }
`;
export {
  HeaderWrapper,
  HeaderLogoWrapper,
  HeaderCallWrapper,
  MenuWrapper,
  CloseIconContainer,
  CallContainerWrapper,
  MenuContainerWrapper,
  PhoneWrapper,
  SubMenuWrapper,
  SubMenuHeader,
  SubLinkMenu,
  ConditionRow,
  NestedLocationsList,
  SubMenuMainWrapper,
};
