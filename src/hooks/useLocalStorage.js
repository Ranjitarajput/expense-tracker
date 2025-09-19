import { useEffect, useState } from "react";

//localstorage me data key value ke form me hi store hota hai isme ham datako stingify karke hi add karte hai 
export function useLocalStorage(key, initialValue) {
  const [data, setData] = useState(initialValue);
  // so many rerenders se bachane ke liye ise useEfeect hook me dala hai
  useEffect(() => {
    const existingData = JSON.parse(localStorage.getItem(key)); //parse method data ko string se vapas normal form me parse akrne ke liye use kaarte hai 
    if (existingData) {
      setData(existingData);
    } else {
      localStorage.setItem(key, JSON.stringify(initialValue));
    }
  }, []);

  const updateLocalStorage = (newData) => {
    if (typeof newData === "function") {
      localStorage.setItem(key, JSON.stringify(newData(data)));
    } else {
      localStorage.setItem(key, JSON.stringify(newData));
    }
    setData(newData);
  };

  return [data, updateLocalStorage];
}
