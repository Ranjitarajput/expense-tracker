
import { useState } from 'react';
import { List } from '../../data'
import ExpendsForm from './ExpendsForm'
import ExpendsList from './ExpendsList'
import { useLocalStorage } from '../hooks/useLocalStorage';

const Home = () => {
    // const [localStorageData, updateLocalStoragedata] = useLocalStorage('key', [1,2,3]);
  // console.log("res" , localStorageData);

  // inplace of useState we create a custom hook named useLocatStorage in which we store the data in localstorage and access the data the data will not delete after the page referace or even closing the tab adding new item it will remence in local storage 
  // we should not use it a lot 
  // const [allExpenses, setAllExpenses] = useState(List);
  // const [expense, setExpense] = useState({title: '', type: '', expend: ''});
  // const [isEditingID, setIsEditingID] = useState('');


  /// now after the tab close the state of the app is remance same s we leave it 
  const [allExpenses, setAllExpenses] = useLocalStorage('allExpences', List);
  const [expense, setExpense] = useLocalStorage("expence", {title: '', type: '', expend: ''});
  const [isEditingID, setIsEditingID] = useLocalStorage('isEditingId','');
  
  

  return (
    <>
    
    <div className='d-flex  flex-column align-items-center justify-content-center homeContainer'>
     <h2 className='m-4'>Create your Expends Notes</h2>
     <div className='d-flex align-items-center justify-content-center flex-wrap  gap-5'>
      <ExpendsForm expenseList={[allExpenses, setAllExpenses]} expense={expense} setExpense={setExpense} isEditingID={isEditingID} setIsEditingID={setIsEditingID}/>
      <ExpendsList expenseList={[allExpenses,setAllExpenses]} setExpense={setExpense} isEditingID={isEditingID} setIsEditingID={setIsEditingID}/>
    </div>
    </div>
    </>
  )
}

export default Home
