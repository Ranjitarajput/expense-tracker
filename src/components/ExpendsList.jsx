import { useState } from "react";
import { useFilter } from "../hooks/useFilter";
import ContextMenu from "./ContextMenu";

const ExpendsList = ({ expenseList ,setExpense, isEditingID, setIsEditingID}) => {
  const [allExpenses, setAllExpenses] = expenseList;
  const [menuPosition, setMenuPosition] = useState({});  
  // menu position localstorage me add karne par if we resizae the window then the contant will move but the select menu will not move it makes bad userExperince 
  const [rowId, setRowId] = useState();
  const [sortingFunction, setSortingFunction] = useState(() => {return ()=> {}}) // yaha yadi call back pass karenge to useState me initial value callback ki return value hogi jo ki undefined hai to hame to ek fun chahiye means hum yaha se ek callback se fun return karenge 


  
  const accendingOrder = () => {
    // const data = [...allExpenses].sort((a, b) => a.expend - b.expend);
    // setAllExpenses(data);
    // console.log(allExpenses); when we do above method our previuos data is no longer it becomes sorted if we want unsorted the nwe can not get so we use this method 
    setSortingFunction(() => (a, b) => a.expend - b.expend)
  };

  const decendingOrder = () => {
    // method 1
    // const data = [...allExpenses].sort((a, b) => b.expend - a.expend);
    // console.log(data == allExpenses);
    // setAllExpenses(data);
    // console.log(allExpenses)
    //// method 2
    setSortingFunction(() => (a, b) => b.expend - a.expend)
  };

  const unorder = () => {
      setSortingFunction(()=> () => {})
  }
  //  custom filterHook ..............

  //   const filteredCategoryData = allExpenses.filter((item) => item.type.toLowerCase().includes(category))
  const [filteredCategoryData, setQuery] = useFilter(allExpenses, (data) => data.type);
  // const [filteredTitleData, setTitlequery] = useFilter(allExpenses, ((data) => data.title));
  //   console.log(filteredCategoryData)

  const totalAmount = filteredCategoryData.reduce(
    (acc, currVal) => acc + parseInt(currVal.expend),
    0
  );

  const closeContextMenu = () => {
    if(menuPosition.left) {
        setMenuPosition({}); //to avoid unneccesary rendering 
    }
  };


  return (
    <>
      <ContextMenu
        menuPosition={menuPosition}
        setMenuPosition={setMenuPosition}
        expenseList={expenseList}
        rowId={rowId}
        setExpense={setExpense}
        setIsEditingID={setIsEditingID}
      />
      <div className="ExpendsContainer m-3 ms-5">
        <h3 className="m-3 fs-4" >All Expenditures</h3>
        <div className="ExpendTableCotainer">
          <table
            className=" table table-bordered table-striped"
            
            onClick={closeContextMenu}  // when we click on the table it causes unnecesary re-rendering so to stop it we will use 
          >
            <thead>
              <tr>
                <th scope="col">S no.</th>
                <th scope="col">Title 
                   <span role="button" onClick={()=> setSortingFunction(() => (a, b) => a.title.localeCompare(b.title))} title="accending">
                    <i className="fa-solid fa-arrow-up"></i>
                  </span>{" "}
                  <span onClick={()=> setSortingFunction(() => (a, b) => b.title.localeCompare(a.title))} title="Deccending">
                    <i className="fa-solid fa-arrow-down"></i>
                  </span></th>
                <th scope="col">
                  <select
                    style={{
                      border: "none",
                      outline: "none",
                      width: "100%",
                      height: "100%",
                      cursor: "pointer",
                    }}
                    onChange={(e) => {
                      setQuery(e.target.value.toLowerCase());
                    }}
                  >
                    <option hidden>category</option>
                    <option value="">All</option>
                    <option value="Food">Food</option>
                    <option value="Utility">Utility</option>
                    <option value="Grocery">Grocery</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Helth">Health</option>
                    <option value="Cloths">Cloths</option>
                    <option value="Bills">Bills</option>
                    <option value="Education">Education</option>
                  </select>
                </th>
                <th scope="col">
                  Expend{" "}
                  <span role="button" onClick={accendingOrder} title="accending">
                    <i className="fa-solid fa-arrow-up"></i>
                  </span>{" "}
                  <span onClick={decendingOrder} title="deccending">
                    <i className="fa-solid fa-arrow-down"></i>
                  </span>
                   <span onClick={unorder} title="General">
                   <i className="fa-brands fa-scribd"></i>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCategoryData.sort(sortingFunction).map((item, idx) => {
                return (
                  <tr
                    key={item._id}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      // console.log(e.clientX, e.clientY);
                      setMenuPosition({
                        // left: e.clientX + 4,  // when our page becomes responsive the scrollbar comes in our webpage then clientX and clientY works acording to vieport not according to window sige or our page size the nit will not work properly so we should use pageX and pageY  our webpage 
                        // top: e.clientY + 4,
                        left: e.pageX + 4,
                        top: e.pageY + 4
                      });
                      setRowId(item._id);
                      // console.log(menuPosition);
                    }}
                  >
                    <td scope="row">{idx + 1}</td>
                    <td>{item.title}</td>
                    <td>{item.type}</td>
                    <td> ₹ {item.expend}</td>
                  </tr>
                );
              })}

              <tr>
                <td scope="row"></td>
                <td>
                  <b>Total</b>
                </td>
                <td></td>
                <td>
                  {" "}
                  <b> ₹{totalAmount} </b>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ExpendsList;
