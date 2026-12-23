import React, { useEffect } from "react";
import { StaticImage } from "gatsby-plugin-image";
import FaqAccordion from "./faqAccordion";
import FaqContent from "./faqContent";
import { getMediaDatas } from "../../api";
import {
  FaqContainer,
  FaqContentMain,
  FaqFooter,
  FaqMainSection,
  ViewAllFaq,
} from "./faqStyle";
import Loader from "../loader";
import CloudinaryImage from "../CloudinaryImage";
import { Link } from "gatsby";
function Faq(props) {
  const {
    newHomepage,
    blog,
    faqArrayProp,
    locationProp,
    disorderPage,
    /** Inside a page column that already sets max-width/padding (e.g. conditions). */
    embedInParent,
    /** Small label above the main FAQ title (e.g. "FAQ's"). */
    faqEyebrow,
  } = props;
  const [faqArray] = React.useState(faqArrayProp);
  const [loading, setLoading] = React.useState(false);
  const hendleFaqData = async () => {
    // Skip API call if faqArrayProp is provided (e.g., disorder pages with dynamic data)
    if (faqArrayProp && faqArrayProp.length > 0) {
      return;
    }
    const url = "faqs?populate=*&pagination[page]=1&sort=rank:asc";
    setLoading(true);
    try {
      const newData = await getMediaDatas(url);
      const { status } = newData;
      if (status === 200) {
        setLoading(false);
        // setFaqArray(bg ? data : data);
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error("FAQ API error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    hendleFaqData();
  }, []);

  return (
    <>
      {faqArray && (
        <FaqContainer
          blog={blog}
          newHomepage={newHomepage}
          locationProp={locationProp}
          disorderPage={disorderPage}
          $embedInParent={embedInParent}
        >
          <FaqMainSection newHomepage={newHomepage} $embedInParent={embedInParent}>
            <FaqContentMain newHomepage={newHomepage}>
              <FaqContent
                newHomepage={newHomepage}
                disorderPage={disorderPage}
                embedInParent={embedInParent}
                faqEyebrow={faqEyebrow}
              />
            </FaqContentMain>

            {loading ? (
              <Loader />
            ) : faqArray?.length > 0 ? (
              <FaqAccordion
                dataArray={faqArray?.length > 0 ? faqArray : []}
                newHomepage={newHomepage}
                disorderPage={disorderPage}
                embedInParent={embedInParent}
              />
            ) : (
              <Loader />
            )}
            {newHomepage && !disorderPage ? (
              <ViewAllFaq disorderPage={disorderPage}>
                <Link to="/faqs">
                  {disorderPage ? "View More " : "View All "}
                  <CloudinaryImage
                    alt="viewall"
                    src="../../newDesignImages/homepage/back_black.svg"
                  />
                </Link>
              </ViewAllFaq>
            ) : (
              ""
            )}
          </FaqMainSection>
          {newHomepage ? (
            ""
          ) : (
            <FaqFooter>
              <div>
                <StaticImage
                  alt="footer image"
                  src="../../images/faq/faqFooter.png"
                />
              </div>
            </FaqFooter>
          )}
        </FaqContainer>
      )}
    </>
  );
}

export default Faq;
