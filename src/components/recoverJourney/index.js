import React from "react";
import Faq from "../faq";
import ExploreRecoveryJourney from "./exploreClinical";
import RecoveryComponent from "./recovery";
import { TabsSection, SingleTab, DownloadSection } from "./recoveryStyle";
import YogaContent from "../weeklyRoutine/yogaContent";
import { DefaultButton } from "../button";

const tabsArray = [
  {
    name: "Recovery Journey",
    id: "recoveryJourney",
  },
  {
    name: "Daily Routine",
    id: "dailyRoutine",
  },
];

export default function RecoveryJourneyComponent({ activeInd }) {
  const [activeTab, setActiveTab] = React.useState(
    tabsArray[activeInd ? activeInd : 0]
  );

  const onChangeTab = (obj) => {
    setActiveTab(obj);
  };
  const handleDownload = (tab) => {
    const { id } = tab;
    if (id === "recoveryJourney")
      download_file(
        "https://www.google.com/url?q=https://drive.google.com/file/d/1vBVirA4pDZ92kYapQZzoEOzpWVhKUy2F/view?usp%3Ddrive_link&sa=D&source=docs&ust=1686644639293034&usg=AOvVaw0G11rCBTg-Omi6XWmqId_J",
        "Recovery Journey.pdf"
      );
    else
      download_file(
        "https://www.google.com/url?q=https://drive.google.com/file/d/1f_H_pf4JFIR8wVJnp3HUBoU46wD8uFE1/view?usp%3Ddrive_link&sa=D&source=docs&ust=1686644639292464&usg=AOvVaw3SBWdY-PCGx2XsD_Gb7j15",
        "Daily Routine.pdf"
      );
  };
  function download_file(fileURL, fileName) {
    // for non-IE
    if (!window.ActiveXObject) {
      const save = document.createElement("a");
      save.href = fileURL;
      save.target = "_blank";
      const filename = fileURL.substring(fileURL.lastIndexOf("/") + 1);
      save.download = fileName || filename;
      if (
        navigator.userAgent.toLowerCase().match(/(ipad|iphone|safari)/) &&
        navigator.userAgent.search("Chrome") < 0
      ) {
        document.location = save.href;
        // window event not working here
      } else {
        const evt = new MouseEvent("click", {
          view: window,
          bubbles: true,
          cancelable: false,
        });
        save.dispatchEvent(evt);
        (window.URL || window.webkitURL).revokeObjectURL(save.href);
      }
    }

    // for IE < 11
    else if (!!window.ActiveXObject && document.execCommand) {
      const _window = window.open(fileURL, "_blank");
      _window.document.close();
      _window.document.execCommand("SaveAs", true, fileName || fileURL);
      _window.close();
    }
  }
  return (
    <React.Fragment>
      <ExploreRecoveryJourney />
      <TabsSection>
        {tabsArray.map((tab) => (
          <SingleTab
            active={activeTab && activeTab.name === tab.name}
            onClick={() => onChangeTab(tab)}
            key={tab.name}
          >
            {tab.name}
          </SingleTab>
        ))}
      </TabsSection>
      {activeTab.name === "Recovery Journey" ? (
        <RecoveryComponent />
      ) : (
        <YogaContent />
      )}
      <DownloadSection>
        <div>
          <DefaultButton
            name="Download PDF"
            id="downloadPdf"
            className="downloadPdf"
            onClick={() => handleDownload(activeTab)}
          />
        </div>
      </DownloadSection>
      <Faq />
      {/* <SingleSectionWrapper margin="5rem 0">
        <CheerSubscribe
          title="Subscribe now!"
          image={NewsLetter}
          type="subscribe"
          subTitle="to our newsletter for updated contents"
        />
      </SingleSectionWrapper> */}
    </React.Fragment>
  );
}
