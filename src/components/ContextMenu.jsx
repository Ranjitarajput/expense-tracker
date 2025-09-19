import React from "react";

const ContextMenu = ({ menuPosition, setExpense, setMenuPosition, expenseList, rowId, setIsEditingID}) => {
    const [allExpenses, setAllExpenses] = expenseList;
  if (!menuPosition.left) return;
  return (
    <div className="context-menu" style={menuPosition}>
      <div
        className="edit-btn"
        onClick={() => {
          // console.log("EditingID");
          setMenuPosition({});
          setIsEditingID(rowId);
          // console.log(rowId)

         let {title, type, expend} =  allExpenses.find((item) => item._id === rowId)

          setExpense({title, type, expend})
        }}
      >
        Edit
      </div>

      <div className="delete-btn" onClick={() => {
        setMenuPosition({})
        setAllExpenses(allExpenses.filter((item) => item._id != rowId))

      }}>
        Delete
      </div>
    </div>
  );
};

export default ContextMenu;
