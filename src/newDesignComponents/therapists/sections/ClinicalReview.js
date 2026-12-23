import React from "react";
import { Link } from "gatsby";
import reviewerImage from "../../../images/disorders/Dr_Satish_Ramaiah.webp";

export default function ClinicalReview() {
  return (
    <div className="therapists-review-strip">
      <div className="therapists-review-inner">
        <img src={reviewerImage} alt="Dr. Satish Ramaiah" width="64" height="64" />
        <div>
          <p className="therapists-small">
            Clinically reviewed by: <Link to="/our-doctors/">Dr. Satish Ramaiah</Link>
          </p>
          <p className="therapists-small">Executive Director, Psychiatry Services · Sukoon Health</p>
        </div>
      </div>
    </div>
  );
}
