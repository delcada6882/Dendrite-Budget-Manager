import { useState, type ReactNode } from "react";
import "./TabSwitcher.scss";

export interface TabSwitcherProps {
  tabs: string[];
  activeTab?: string;
  views: ReactNode[];
  onTabChange?: (tab: string) => void;
}

function TabSwitcher(props: TabSwitcherProps) {
  const [selectedTab, setSelectedTab] = useState(
    props.activeTab ?? props.tabs[0]
  );
  const { tabs, views, onTabChange = setSelectedTab } = props;

  // internal state if parent does not control activeTab
  const [internalActive, setInternalActive] = useState(
    props.activeTab ?? tabs[0]
  );
  const activeTab = props.activeTab ?? internalActive;

  const handleTabChange = (tab: string) => {
    if (onTabChange) {
      onTabChange(tab); // let parent control
    } else {
      setInternalActive(activeTab); // internal control
    }
  };

  return (
    <div id="TabSwitcher" className="tabSwitcher">
      <div className="tabHeader">
        {tabs.map((tab) => (
          <div
            key={tab}
            className={`tab ${selectedTab === tab ? "active" : ""}`}
            onClick={() => handleTabChange(tab)}
          >
            {tab}
          </div>
        ))}
      </div>

      <div className="tabContentContainer">
        <div className="tabContent">
          {views.map((view, index) => (
            <div
              key={index}
              className={`tabView ${
                selectedTab === tabs[index] ? "active" : ""
              }`}
            >
              {view}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TabSwitcher;
