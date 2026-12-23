import React from "react";
import {
  OpdSectionWrapper,
  OutpatientResponsiveWrapper,
} from "./gurgaonChhatarpurStyle";

import ActiveBgImage from "../../images/opd/innerBg.png";
import ActivitiesFirst from "../../images/gurgaonActivities/activities1.jpg";
import ActivitiesSecond from "../../images/gurgaonActivities/activities2.jpg";
import ActivitiesThird from "../../images/gurgaonActivities/activities3.jpg";
import ActivitiesFourth from "../../images/gurgaonActivities/activities4.jpg";
import ActivitiesFifth from "../../images/gurgaonActivities/activities5.jpg";
import ActivitiesSixth from "../../images/gurgaonActivities/activities6.jpg";
import ActivitiesSeventh from "../../images/gurgaonActivities/activities7.jpg";
import ActivitiesEight from "../../images/gurgaonActivities/activities8.jpg";
import ActivitiesNine from "../../images/gurgaonActivities/activities9.jpg";
import ActivitiesTen from "../../images/gurgaonActivities/activities10.jpg";
import Odp from "../opdSection";
import GurgaonResponsive from "./gurgaonResponsive";

import InPersonWeb from "../../images/facilities/Outpatient/in-person_consults_web.svg";
import PharmacyWeb from "../../images/facilities/Outpatient/pharmacy_web.svg";
import RtmsWeb from "../../images/facilities/Outpatient/rTMS_treatment_in_gurgaon_web.svg";
import VideoConsultWeb from "../../images/facilities/Outpatient/video_consultations_web.svg";
import ArtTherapyWeb from "../../images/facilities/Outpatient/art_therapy_sessions_web.svg";
import CafeteriaWeb from "../../images/facilities/Outpatient/cafeteria_web.svg";
import WaitingAreaWeb from "../../images/facilities/Outpatient/waiting_area_web.svg";

import InPersonResponsive from "../../images/facilities/Outpatient/in-person_consults_mob.webp";
import PharmacyResponsive from "../../images/facilities/Outpatient/pharmacy_mob.webp";
import RtmsResponsive from "../../images/facilities/Outpatient/rTMS_treatment_in_gurgaon_mob.webp";
import VideoConsultResponsive from "../../images/facilities/Outpatient/video_consultations_mob.webp";
import ArtTherapyResponsive from "../../images/facilities/Outpatient/art_therapy_sessions_mob.webp";
import CafeteriaResponsive from "../../images/facilities/Outpatient/cafeteria_mob.webp";
import WaitingAreaResponsive from "../../images/facilities/Outpatient/waiting_area_mob.webp";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import InPersonActiveBg from "../../images/facilities/bengaluru-facility/inpersonactive.webp";
import PharmacyActiveBg from "../../images/facilities/bengaluru-facility/pharmacyactive.webp";
import PharmacyBg from "../../images/facilities/bengaluru-facility/pharmacybg.png";
import RtmsActiveBg from "../../images/facilities/bengaluru-facility/rtmsactive.webp";
import RtmsBg from "../../images/facilities/bengaluru-facility/rtmsbg.png";
import VideoconsultantActiveBg from "../../images/facilities/bengaluru-facility/videoconsultantactive.webp";
import VideoconsultantBg from "../../images/facilities/bengaluru-facility/videoconsultantbg.png";
import EmergencyActiveBg from "../../images/facilities/bengaluru-facility/emergencyactive.webp";
import EmergencyBg from "../../images/facilities/bengaluru-facility/emergencyactive.png";
import ArttheraphyActiveBg from "../../images/facilities/bengaluru-facility/arttheraphyactive.webp";
import ArttheraphyBg from "../../images/facilities/bengaluru-facility/arttheraphybg.png";
import CafeActiveBg from "../../images/facilities/bengaluru-facility/cafeactive.webp";
import CafeBg from "../../images/facilities/bengaluru-facility/cafebg.png";
import WaitingareaActiveBg from "../../images/facilities/bengaluru-facility/waitingareaactive.png";
import WaitingareaBg from "../../images/facilities/bengaluru-facility/waitingareabg.png";

import InPersonBglr from "../../images/facilities/bengaluru-facility/personConsult.png";
import PharmacyBglr from "../../images/facilities/bengaluru-facility/pharmacy.png";
import RtmsBglr from "../../images/facilities/bengaluru-facility/rtms.png";
import VideoconsultantBglr from "../../images/facilities/bengaluru-facility/videoConsult.png";
import EmergencyBglr from "../../images/facilities/bengaluru-facility/emergency.png";
import ArtTherapyBglr from "../../images/facilities/bengaluru-facility/artBased.png";
import CafetBglr from "../../images/facilities/bengaluru-facility/cafe.png";

export default function GurgaonChhatarpurActivities(props) {
  const { forScreen, titleChangeFor } = props;
  const opdData = [
    {
      name: "In-person Consultations",
      bg: InPersonWeb,
      data: {
        img: InPersonWeb,
        responsiveImage: InPersonResponsive,
        bg: ActiveBgImage,
        title: "In-person Consultations",
        description:
          titleChangeFor === "Chhatarpur"
            ? `Designed for utmost safety, you can rest assured and swim to your
        heart’s content in our swimming pool. You can calm your mind or soak your body in
        the solitude and quiet of the water.`
            : `Collaborate with our compassionate psychiatrists, psychologists, art-based therapists, or occupational therapists in our private consulting chambers. We provide a safe and private environment, enabling open communication and effective action towards your recovery.`,
      },
    },
    {
      name: "Pharmacy",
      bg: PharmacyWeb,
      data: {
        img: PharmacyWeb,
        responsiveImage: PharmacyResponsive,
        bg: ActiveBgImage,
        title: "Pharmacy",
        description:
          titleChangeFor === "Chhatarpur"
            ? `One of the most physically and mentally satisfying sports, badminton
        allows you to run, play around, and energise your body.`
            : `Our in-house, well-stocked pharmacy ensures convenient access to prescribed medication for all our clients. All our prescriptions are <a href='https://www.hhs.gov/hipaa/index.html' target='_blank'  rel='nofollow'>HIPPA</a> certified to maintain complete privacy and confidentiality.`,
      },
    },
    {
      name: "rTMS Treatment in Gurgaon",
      bg: RtmsWeb,
      data: {
        img: RtmsWeb,
        responsiveImage: RtmsResponsive,
        bg: ActiveBgImage,
        title: "rTMS Treatment in Gurgaon",
        description:
          titleChangeFor === "Chhatarpur"
            ? `- Enjoy some quiet time with yourself, aim right and swing gold at our
        mini golf area.`
            : `We offer rTMS treatment in Gurgaon with state-of-the-art technology.  Repetitive Transcranial Magnetic Stimulations is an evidence-based, non-invasive, painless procedure that targets specific areas of the brain for effective treatment.`,
      },
    },
    {
      name: "Video Consultations",
      bg: VideoConsultWeb,
      data: {
        img: VideoConsultWeb,
        responsiveImage: VideoConsultResponsive,
        bg: ActiveBgImage,
        title: "Video Consultations",
        description:
          titleChangeFor === "Chhatarpur"
            ? `- Gardening and growing plants is a great way to connect with your
        inner self. Nurture the soil while you nurture your soul and enjoy the fruit of your
        labour.`
            : `Connect with your psychologist, therapist, counsellor or psychiatrist in Gurgaon from anywhere. Book an online consultation via video, chat or telephone and access compassionate care from our multi-disciplinary team of experts.`,
      },
    },
    {
      name: "Art Therapy sessions",
      bg: ArtTherapyWeb,
      data: {
        img: ArtTherapyWeb,
        responsiveImage: ArtTherapyResponsive,
        bg: ActiveBgImage,
        title: "Art Therapy sessions",
        description:
          titleChangeFor === "Chhatarpur"
            ? `Focus, aim and shoot your troubles away till you get it right with archery.
        Learn hand-eye coordination and stability of mind and body with archery.`
            : `Our Art therapy sessions offer an interactive and nurturing platform for expression, effective communication and self-reflection. Our licensed art-based psychologist in Gurgaon will guide you through your process of recognition and recovery.`,
      },
    },
    {
      name: "Cafeteria",
      bg: CafeteriaWeb,
      data: {
        img: CafeteriaWeb,
        responsiveImage: CafeteriaResponsive,
        bg: ActiveBgImage,
        title: "Cafeteria",
        description:
          titleChangeFor === "Chhatarpur"
            ? `Declutter the noise of the outside world while you let your shots make
        the noise! Hone your skills at our pool table or enjoy a friendly competition with
        others.`
            : `We understand the significance of diet on mental wellness. At Sukoon Psychiatry Centres, we provide nutritionally balanced meals to nourish both your body and mind. We follow a farm-to-table approach to provide you with healthy and scrumptious food.`,
      },
    },
    {
      name: "Waiting Area",
      bg: WaitingAreaWeb,
      data: {
        img: WaitingAreaWeb,
        responsiveImage: WaitingAreaResponsive,
        bg: ActiveBgImage,
        title: "Waiting Area",
        description:
          titleChangeFor === "Chhatarpur"
            ? `Our alcohol rehabilitation centres in Delhi has all the types of therapies
          for you to try, with our favourite being dog therapy. Connect and play with your
          four-legged friends.`
            : `At Sukoon Psychiatry Centres, healing begins right from when you enter. Our waiting area has been designed to provide a safe and calming environment with ample art to keep you engaged while you comfortably wait.`,
      },
    },
  ];

  const bengaluruOpdData = [
    {
      name: "In-person Consultations",
      bg: InPersonBglr,
      data: {
        img: InPersonActiveBg,
        responsiveImage: InPersonActiveBg,
        bg: InPersonActiveBg,
        title: "In-person Consultations",
        backDrop: true,
        description:
          "Collaborate with our compassionate psychiatrists, psychologists, art-based therapists, or occupational therapists in our private consulting chambers. We provide a safe and private environment, enabling open communication and effective action towards your recovery.",
      },
    },
    {
      name: "Pharmacy",
      bg: PharmacyBglr,
      data: {
        img: PharmacyActiveBg,
        responsiveImage: PharmacyActiveBg,
        bg: PharmacyActiveBg,
        title: "Pharmacy",
        backDrop: true,
        description:
          "Our in-house, well-stocked pharmacy ensures convenient access to prescribed medication for all our clients. All our prescriptions are <a href='https://www.hhs.gov/hipaa/index.html' target='_blank'  rel='nofollow'>HIPPA</a> certified to maintain complete privacy and confidentiality.",
      },
    },
    {
      name: "rTMS Treatment",
      bg: RtmsBglr,
      data: {
        img: RtmsActiveBg,
        responsiveImage: RtmsActiveBg,
        bg: RtmsActiveBg,
        title: "rTMS Treatment in Bengaluru",
        backDrop: true,
        description:
          "We offer rTMS treatment in Bengaluru with state-of-the-art technology.  Repetitive Transcranial Magnetic Stimulations is an evidence-based, non-invasive, painless procedure that targets specific areas of the brain for effective treatment.",
      },
    },
    {
      name: "Video Consultations",
      bg: VideoconsultantBglr,
      data: {
        img: VideoconsultantActiveBg,
        responsiveImage: VideoconsultantActiveBg,
        bg: VideoconsultantActiveBg,
        title: "Video Consultations",
        backDrop: true,
        description:
          "Connect with your psychologist, therapist, counsellor or psychiatrist in Bengaluru from anywhere. Book an online consultation via video, chat or telephone and access compassionate care from our multi-disciplinary team of experts.",
      },
    },
    {
      name: "Emergency Room",
      bg: EmergencyBglr,
      data: {
        img: EmergencyActiveBg,
        responsiveImage: EmergencyActiveBg,
        bg: EmergencyActiveBg,
        title: "Emergency Room",
        backDrop: true,
        description:
          "Our 24/7 emergency room is always staffed with experienced doctors and nurses to address all mental health emergencies such as acute stress, self-harm, panic attacks, violent behaviour and withdrawal symptoms. It is equipped with the latest technologies in a safe and controlled environment.",
      },
    },
    {
      name: "Art Therapy sessions",
      bg: ArtTherapyBglr,
      data: {
        img: ArttheraphyActiveBg,
        responsiveImage: ArttheraphyActiveBg,
        bg: ArttheraphyActiveBg,
        title: "Art Therapy sessions",
        backDrop: true,
        description:
          "Our Art therapy sessions offer an interactive and nurturing platform for expression, effective communication and self-reflection. Our licensed art-based psychologist in Bangalore will guide you through your process of recognition and recovery.",
      },
    },
    {
      name: "Cafeteria",
      bg: CafetBglr,
      data: {
        img: CafeActiveBg,
        responsiveImage: CafeActiveBg,
        bg: CafeActiveBg,
        title: "Cafeteria",
        backDrop: true,
        description:
          "We understand the significance of diet on mental wellness. At Sukoon Psychiatry Centres, we provide nutritionally balanced meals to nourish both your body and mind. We follow a farm-to-table approach to provide you with healthy and scrumptious food.",
      },
    },
    {
      name: "Waiting Area",
      bg: WaitingareaBg,
      data: {
        img: WaitingareaActiveBg,
        responsiveImage: WaitingareaActiveBg,
        bg: WaitingareaActiveBg,
        title: "Waiting Area",
        backDrop: false,
        description:
          "At Sukoon Psychiatry Centres, healing begins right from when you enter. Our waiting area has been designed to provide a safe and calming environment with ample art to keep you engaged while you comfortably wait.",
      },
    },
  ];

  const activitiesData = [
    {
      name: "Swimming",
      bg: ActivitiesFirst,
      data: {
        img: ActivitiesFirst,
        bg: ActiveBgImage,
        title: "Swimming",
        description:
          forScreen === "Chhatarpur"
            ? `Designed for utmost safety, you can swim to your heart’s content in our
            swimming pool. You can calm your mind or soak your body in solitude and quiet.`
            : "",
      },
    },
    {
      name: "Badminton",
      bg: ActivitiesSecond,
      data: {
        img: ActivitiesSecond,
        bg: ActiveBgImage,
        title: "Badminton",
        description:
          forScreen === "Chhatarpur"
            ? `One of the most physically and mentally satisfying sports, badminton
            allows you to run, play around, and energise your body.`
            : "",
      },
    },
    {
      name: "Mini Golfing",
      bg: ActivitiesThird,
      data: {
        img: ActivitiesThird,
        bg: ActiveBgImage,
        title: "Mini Golfing",
        description:
          forScreen === "Chhatarpur"
            ? `Enjoy some quiet time with yourself, aim right and swing gold at our
            mini golf area.`
            : "",
      },
    },
    {
      name: "Horticulture",
      bg: ActivitiesFourth,
      data: {
        img: ActivitiesFourth,
        bg: ActiveBgImage,
        title: "Horticulture",
        description:
          forScreen === "Chhatarpur"
            ? `Gardening and growing plants is a great way to connect with your
            inner self. Nurture the soil while you nurture your soul and enjoy the fruit of your
            labour.`
            : "",
      },
    },
    {
      name: "Archery",
      bg: ActivitiesFifth,
      data: {
        img: ActivitiesFifth,
        bg: ActiveBgImage,
        title: "Archery",
        description:
          forScreen === "Chhatarpur"
            ? `Focus, aim and shoot your troubles away till you get it right with archery.
            Learn hand-eye coordination and stability of mind and body with archery.`
            : "",
      },
    },
    {
      name: "Pool Table",
      bg: ActivitiesSixth,
      data: {
        img: ActivitiesSixth,
        bg: ActiveBgImage,
        title: "Pool",
        description:
          forScreen === "Chhatarpur"
            ? `Declutter the noise of the outside world while you let your shots make
            the noise! Hone your skills at our pool table or enjoy a friendly competition with
            others.`
            : "",
      },
    },
    {
      name: "Dog Therapy",
      bg: ActivitiesSeventh,
      data: {
        img: ActivitiesSeventh,
        bg: ActiveBgImage,
        title: "Dog Therapy",
        description:
          forScreen === "Chhatarpur"
            ? `Our alcohol rehabilitation centres in Delhi has all the types of therapies
            for you to try, with our favourite being dog therapy. Connect and play with your
            four-legged friends and soak in all the cuteness.`
            : "",
      },
    },
    {
      name: "Cooking Classes",
      bg: ActivitiesEight,
      data: {
        img: ActivitiesEight,
        bg: ActiveBgImage,
        title: "Cooking Classes",
        description:
          forScreen === "Chhatarpur"
            ? `Whether you already love to cook or just want to build a hobby,
            we have got you! Master your cooking skills and transform the way you cook with our
            interactive, hands-on cooking classes.`
            : "",
      },
    },
    {
      name: "Gaming",
      bg: ActivitiesNine,
      data: {
        img: ActivitiesNine,
        bg: ActiveBgImage,
        title: "Gaming",
        description:
          forScreen === "Chhatarpur"
            ? `We have board games, Jenga, puzzles, you name it! Use your analytical
            skills to enjoy and win games with your companions.`
            : "",
      },
    },
    {
      name: "Art Classes",
      bg: ActivitiesTen,
      data: {
        img: ActivitiesTen,
        bg: ActiveBgImage,
        title: "Art Classes",
        description:
          forScreen === "Chhatarpur"
            ? `Our art class is the perfect place for you to recognise your inner
            emotions. Communicate your thoughts through pottery, painting, and many other
            creative regimes that are a part of our art therapy routines.`
            : "",
      },
    },
  ];

  const hyderabadOpdData = [
    {
      name: "In-person Consultations",
      bg: InPersonBglr,
      data: {
        img: InPersonActiveBg,
        responsiveImage: InPersonActiveBg,
        bg: InPersonActiveBg,
        title: "In-person Consultations",
        backDrop: true,
        description:
          "Collaborate with our compassionate psychiatrists, psychologists, art-based therapists, or occupational therapists in our private consulting chambers. We provide a safe and private environment, enabling open communication and effective action towards your recovery.",
      },
    },
    {
      name: "Pharmacy",
      bg: PharmacyBglr,
      data: {
        img: PharmacyActiveBg,
        responsiveImage: PharmacyActiveBg,
        bg: PharmacyActiveBg,
        title: "Pharmacy",
        backDrop: true,
        description:
          "Our in-house, well-stocked pharmacy ensures convenient access to prescribed medication for all our clients. All our prescriptions are <a href='https://www.hhs.gov/hipaa/index.html' target='_blank'  rel='nofollow'>HIPPA</a> certified to maintain complete privacy and confidentiality.",
      },
    },
    {
      name: "rTMS Treatment",
      bg: RtmsBglr,
      data: {
        img: RtmsActiveBg,
        responsiveImage: RtmsActiveBg,
        bg: RtmsActiveBg,
        title: "rTMS Treatment in Hyderabad",
        backDrop: true,
        description:
          "We offer rTMS treatment in Hyderabad with state-of-the-art technology.  Repetitive Transcranial Magnetic Stimulations is an evidence-based, non-invasive, painless procedure that targets specific areas of the brain for effective treatment.",
      },
    },
    {
      name: "Video Consultations",
      bg: VideoconsultantBglr,
      data: {
        img: VideoconsultantActiveBg,
        responsiveImage: VideoconsultantActiveBg,
        bg: VideoconsultantActiveBg,
        title: "Video Consultations",
        backDrop: true,
        description:
          "Connect with your psychologist, therapist, counsellor or psychiatrist in Hyderabad from anywhere. Book an online consultation via video, chat or telephone and access compassionate care from our multi-disciplinary team of experts.",
      },
    },
    {
      name: "Emergency Room",
      bg: EmergencyBglr,
      data: {
        img: EmergencyActiveBg,
        responsiveImage: EmergencyActiveBg,
        bg: EmergencyActiveBg,
        title: "Emergency Room",
        backDrop: true,
        description:
          "Our 24/7 emergency room is always staffed with experienced doctors and nurses to address all mental health emergencies such as acute stress, self-harm, panic attacks, violent behaviour and withdrawal symptoms. It is equipped with the latest technologies in a safe and controlled environment.",
      },
    },
    {
      name: "Art Therapy sessions",
      bg: ArtTherapyBglr,
      data: {
        img: ArttheraphyActiveBg,
        responsiveImage: ArttheraphyActiveBg,
        bg: ArttheraphyActiveBg,
        title: "Art Therapy sessions",
        backDrop: true,
        description:
          "Our Art therapy sessions offer an interactive and nurturing platform for expression, effective communication and self-reflection. Our licensed art-based psychologist in Bangalore will guide you through your process of recognition and recovery.",
      },
    },
    {
      name: "Cafeteria",
      bg: CafetBglr,
      data: {
        img: CafeActiveBg,
        responsiveImage: CafeActiveBg,
        bg: CafeActiveBg,
        title: "Cafeteria",
        backDrop: true,
        description:
          "We understand the significance of diet on mental wellness. At Sukoon Psychiatry Centres, we provide nutritionally balanced meals to nourish both your body and mind. We follow a farm-to-table approach to provide you with healthy and scrumptious food.",
      },
    },
    {
      name: "Waiting Area",
      bg: WaitingareaBg,
      data: {
        img: WaitingareaActiveBg,
        responsiveImage: WaitingareaActiveBg,
        bg: WaitingareaActiveBg,
        title: "Waiting Area",
        backDrop: false,
        description:
          "At Sukoon Psychiatry Centres, healing begins right from when you enter. Our waiting area has been designed to provide a safe and calming environment with ample art to keep you engaged while you comfortably wait.",
      },
    },
  ];

  const [commonArr] = React.useState(
    titleChangeFor === "Gurgaon"
      ? opdData
      : titleChangeFor === "Bengaluru"
      ? bengaluruOpdData
      : titleChangeFor === "Hyderabad"
      ? hyderabadOpdData
      : activitiesData
  );

  return (
    <>
      <OpdSectionWrapper>
        <MaxWidthContainer>
          <Odp dataArr={commonArr} titleData={titleChangeFor} />
        </MaxWidthContainer>
      </OpdSectionWrapper>
      <OutpatientResponsiveWrapper>
        <MaxWidthContainer>
          <GurgaonResponsive
            dataArr={
              titleChangeFor === "Bengaluru" || titleChangeFor === "Hyderabad"
                ? bengaluruOpdData
                : opdData
            }
          />
        </MaxWidthContainer>
      </OutpatientResponsiveWrapper>
    </>
  );
}
