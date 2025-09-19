import React, { useRef, useState } from "react";
import Input from "./Input";
import SelectInput from "./SelectInput";

const ExpendsForm = ({
  expenseList,
  expense,
  setExpense,
  isEditingID,
  setIsEditingID,
}) => {
  const [allExpenses, setAllExpenses] = expenseList;

  const [error, setError] = useState({});
  const categoryOptions = [
    "Food",
    "Entertainment",
    "Education",
    "Bills",
    "Helth",
    "Utility",
    "Grocery",
    "Cloths",
  ];

  // //controled component ya controlled form handlling
  //   const [type, setType] = useState("category")
  //   const [title, setTitle] = useState('')
  //   const [expends, setExpends] = useState(0);

  //   const handleSubmit = (e) => {
  //       e.preventDefault();
  //       // console.log(e);
  //       setAllExpenses((prev)=> [...prev, {title: title, type: type, expend: expends}])
  //       setTitle('')
  //       setType('category')
  //       setExpends(0);
  //   }

  // // uncontrolled form handling
  // const handleSubmit = (e) =>{
  //   e.preventDefault();
  //   const formData = getFormData(e.target);
  //   setAllExpenses((prevState) => [...prevState, {...formData, _id: crypto.randomUUID()}]);
  //   alert("Item added successfully");

  //   e.target.reset();

  // }

  // const getFormData = (form) => {
  //    form = new FormData(form);

  //   //for values only
  //   // for(let value of formData.values()) {
  //   //   console.log(value);
  //   // }

  //    // for key values
  //   const data = {};

  //   for(let [key, value] of form.entries()) {
  //     // console.log([key, value]);
  //     data[key] = value;
  //   }

  //   // console.log(data)
  //   return data;

  // }

  //   const handleTitle = (e) => {
  //     setExpense((prev) =>
  //      {return {...prev, title: e.target.value}}
  //     )

  //   }

  // const handleCategory= (e) => {
  //     setExpense((prev) =>
  //       {return {...prev, type: e.target.value}}
  //     )

  //   }
  //   const handleExpends = (e) => {
  //     setExpense((prev) =>
  //      {return {...prev, expend: e.target.value}}
  //     )

  //   }

  // useref hook

  // let titleRef = useRef(null);
  // let typeRef = useRef(null);
  // let expendRef = useRef(null);
  // // console.log(titleRef.current.value, typeRef, expendRef);

  //  const handleSubmit = (e) => {
  //     e.preventDefault();

  //     setExpense({title: titleRef.current.value, type: typeRef.current.value, expend: expendRef.current.value});
  //     setAllExpenses(prev => [...prev, {...expense, _id: crypto.randomUUID()}]);
  //     setExpense({title: '', type: 'category', expend: 0});
  //   }

  // console.log(isEditingID)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense((prev) => {
      return { ...prev, [name]: e.target.value };
    });

    setError({});
  };

  const validate = (formData) => {
    const errorData = {};
    if (!formData.title) {
      errorData.title = "Title is required";
    }
    if (!formData.type) {
      errorData.type = "Category is required";
    }
    if (!formData.expend) {
      errorData.expend = "expend is required";
    }

    setError(errorData);
    return errorData;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validateRes = validate(expense);
    // console.log(validateRes)
    if (Object.keys(validateRes).length) {
      // it  will give an array of keys
      // console.log(Object.keys(validateRes))
      return;
    }
    if (isEditingID) {
      setAllExpenses(
        allExpenses.map((editableExpense) => {
          if (editableExpense._id == isEditingID) {
            return { ...expense, _id: isEditingID };
          } else {
            return editableExpense;
          }
        })
      );

      setExpense({ title: "", type: "", expend: "" });
      setIsEditingID("");

      return;
    }
    console.log(error);
    let intExpend = parseInt(expense.expend);
    setAllExpenses((prev) => [...prev, { ...expense, _id: crypto.randomUUID() }]);
    // console.log(typeof(expense.expend))
    setExpense({ title: "", type: "", expend: "" });
  };

  return (
    <div className="formContainer me-5">
      <form
        onSubmit={handleSubmit}
        className="d-flex flex-column gap-3 m-4 p-5"
      >
        {/* <div className='inputContainer' > */}
        {/* <input type='text' name = 'title' placeholder='title' className='FormInput'value={expense.title} onChange={handleTitle} ref={titleRef}/> */}
        {/*} <input type='text' name = 'title' placeholder='title' className='FormInput'value={expense.title} onChange={handleChange}/>
              <p className='form-error'>{error.title}</p>
            </div> */}

        <Input
          type="text"
          expense={expense.title}
          handleChange={handleChange}
          error={error.title}
          name="title"
          placeholder="Title"
        />

        {/* <div className='inputContainer'>
             <select  className='FormInput' name = 'type' value={expense.type} onChange={handleChange} >
                            <option hidden>category</option>
                            <option value='Food'>Food</option>
                            <option value='Utility'>Utility</option>
                            <option value='Grocery'>Grocery</option>
                            <option value='Entertainment'>Entertainment</option>
                            <option value='Helth'>Helth</option>
                            <option value='Cloths'>Cloths</option>
                            <option value='Education'>Education</option>
                        </select>
                        <p className='form-error'>{error.type}</p>
            </div> */}

        <SelectInput
          expense={expense.type}
          handleChange={handleChange}
          error={error.type}
          name="type"
          options={categoryOptions}
        />

        {/* <div className='inputContainer'>
            <input type='number' placeholder='00000' className='FormInput' name = 'expend' value={expense.expend} onChange={handleChange} />    */}
        {/* value={expends}  onChange={(e) => {if(e.target.value >= 0) setExpends(e.target.value)}} */}
        {/* <p className='form-error'>{error.expend}</p>
            </div> */}
        <Input
          type="number"
          expense={expense.expend}
          handleChange={handleChange}
          error={error.expend}
          name="expend"
          placeholder="0000"
        />

        <input
          type="submit"
          value={isEditingID ? "Save" : "add"}
          className="btn bg-secondary text-light	"
        />
      </form>
    </div>
  );
};

export default ExpendsForm;
