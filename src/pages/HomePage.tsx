import Header from "../components/Header";
import "./HomePage.scss";
import TabSwitcher from "../components/TabSwitcher";
import ExpectedSpending from "./ExpectedSpending";

function HomePage() {
  return (
    <div id="HomePage" style={{ width: "100vw" }}>
      <Header />
      <TabSwitcher
        tabs={["Expected", "Actual"]}
        activeTab="Expected"
        views={[
          <div key="expected">
            <ExpectedSpending />
          </div>,
          <div key="actual">View 2 Content</div>,
        ]}
      />
    </div>
  );
}

export default HomePage;
