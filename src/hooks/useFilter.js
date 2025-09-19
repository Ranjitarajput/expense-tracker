import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

export const useFilter = (data, callback) => {
    const [query, setQuery] = useLocalStorage('query', "");
    
    // console.log(data)
    // console.log(query)
    // console.log(compareQuery)
    const filteredData = data.filter((item) => callback(item).toLowerCase().includes(query))

    return [filteredData, setQuery];

}