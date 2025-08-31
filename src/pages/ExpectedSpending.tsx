import BudgetContainer from "../components/BudgetContainer";

function ExpectedSpending() {
  return (
    <div id="ExpectedSpendingPage">
      <div className="needs">
        <h2>Expected Spending</h2>
        <p>
          This is where we will show the expected spending based on your budget.
        </p>
        <BudgetContainer />
      </div>
    </div>
  );
}

export default ExpectedSpending;
