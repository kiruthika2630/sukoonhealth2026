import styled from "styled-components";
import {
  ContentHeaderWrapper,
  ContentMapWrapper,
  ContentParagraphWrapper,
  ContentSubHeader,
} from "../termsAndCondition/termsAndConditionStyle";

const ContentPrivacyWrapper = styled(ContentHeaderWrapper)`
`;
const ContentPrivacyParagraph = styled(ContentParagraphWrapper)`
  p {
    margin: 0.25rem 0;
    font-size: 20px;
  }
`;
const ContentPrivacySubHeader = styled(ContentSubHeader)``;
const ContentPrivacyInnerWrapper = styled(ContentMapWrapper)`
  p,
  li {
    margin: 0.25rem 0;
    font-size: 20px;
  }
`;

const GrievanceOfficerBox = styled.div`
  background: #f5f5f5;
  border: 2px solid #13443e;
  border-radius: 8px;
  padding: 2rem;
  margin: 2rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const GrievanceOfficerTitle = styled.h3`
  font-family: "Lato-Bold";
  font-size: 20px;
  font-weight: 700;
  color: #13443e;
  margin: 0 0 1rem 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const GrievanceOfficerName = styled.h4`
  font-family: "Lato-Bold";
  font-size: 24px;
  font-weight: 700;
  color: #272727;
  margin: 0 0 1.5rem 0;
`;

const GrievanceOfficerDetails = styled.div`
  p {
    font-family: "Lato-Regular";
    font-size: 16px;
    line-height: 24px;
    color: #272727;
    margin: 0.75rem 0;
    
    strong {
      font-family: "Lato-Bold";
      font-weight: 700;
      color: #13443e;
    }
    
    a {
      color: #13443e;
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
  }
  
  @media (max-width: 768px) {
    p {
      font-size: 14px;
      line-height: 22px;
    }
  }
`;

export {
  ContentPrivacyInnerWrapper,
  ContentPrivacyParagraph,
  ContentPrivacySubHeader,
  ContentPrivacyWrapper,
  GrievanceOfficerBox,
  GrievanceOfficerTitle,
  GrievanceOfficerName,
  GrievanceOfficerDetails,
};
