import { useEffect, useRef, useState } from "react";
import "./BudgetContainer.scss";
import ArrowDown from "../assets/svg/ArrowDown";
import AddCircle from "../assets/svg/AddCircle";

function BudgetContainer() {
  const [totalBudget, setTotalBudget] = useState(3000);
  const [budgetItems, setBudgetItems] = useState([
    { name: "Groceries", amount: 300 },
    { name: "Utilities", amount: 150 },
    { name: "Rent", amount: 1200 },
  ]);

  const arrowDownRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setTotalBudget(budgetItems.reduce((acc, item) => acc + item.amount, 0));
  }, [budgetItems]);

  function editBudgetItems(index: number, newAmount: number) {
    const tempBudgetItems = [...budgetItems];
    tempBudgetItems[index].amount = newAmount;
    setBudgetItems(tempBudgetItems);
  }

  function renderBudgetItems() {
    return budgetItems.map((item, index) => (
      <div key={index} className="budgetItem">
        <span className="itemName">{item.name}</span>
        <div className="input">
          <input
            title="Amount"
            type="number"
            className="itemInput"
            defaultValue={item.amount}
            dir="rtl"
            onBlur={(e) => {
              e.target.value = Math.round(Number(e.target.value)).toString();
              editBudgetItems(
                index,
                Number((e.target as HTMLInputElement).value)
              );
            }}
          />
          <span className="dollarSign">$</span>
        </div>
      </div>
    ));
  }

  return (
    <div id="BudgetContainer" className="budgetContainer">
      <div className="header">
        <div className="left">
          <div className="dropdown">
            <ArrowDown
              onClick={() => {
                arrowDownRef.current?.classList.toggle("closed");
              }}
              ref={arrowDownRef}
            />
          </div>

          <h3>Budget Container</h3>
        </div>
        <div className="right">
          <span>Total: ${totalBudget}</span>
        </div>
      </div>
      <div className="content">
        <p>This is where the budget details will be displayed.</p>
        <div className="budgetItems">
          {renderBudgetItems()}
          <div className="addItem">
            <AddCircle />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetContainer;
