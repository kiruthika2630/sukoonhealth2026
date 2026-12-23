import styled from "styled-components";

import { FlexAlignJustifyCenterContainer } from "../../styles/commonStyle";

const PaginationSection = styled(FlexAlignJustifyCenterContainer)`
  margin: 2.5rem 0 3.75rem;
  @media screen and (max-width: 1199px) {
    margin: 0rem 0 0rem;
  }
`;

const PaginationListWrapper = styled.ul`
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  > svg {
    padding: 0.5rem;
  }
`;

const PaginationList = styled.li`
  list-style: none;
  margin: 0 0.3rem;
  border: 1px solid #d0d0d0;
  border-radius: 32px;
  display: flex;
  cursor: ${(props) => (props.disabled ? "default" : "pointer")};
  padding: 0.5rem;
  height: 32px;
  width: 32px;
  box-sizing: border-box;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  background: ${(props) => (props.active ? "#13443E" : "#ffffff")};
  color: ${(props) => (props.active ? "#ffffff" : "#333333")};
  line-height: 16px;
  justify-content: center;
  @media (max-width: 600px) {
    height: 24px;
    width: 24px;
    font-size: 10px;
    margin: 0 0.25rem;
  }
`;

export { PaginationSection, PaginationListWrapper, PaginationList };
