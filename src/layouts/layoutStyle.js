import styled from "styled-components";
import variables from "../styles/variables";

const Container = styled.main`
  margin: 0 auto;
  background: ${variables.colors.light};
`;
const LayoutChildren = styled.section`
`;
const ResponsiveContainer = styled.div`
  @media (max-width: 768px) {
    height: 80px;
  }
`;
const LayoutStyle = {
  Container,
  LayoutChildren,
  ResponsiveContainer
};
export default LayoutStyle;
