
import { useState } from 'react'
import './App.css'
import Form from './component/Form'

function App() {

  const [submittedValue, setSubmittedValue] = useState("");
  const [noOfWords, setNoOfWords] = useState(0);


 const handleChange =(event)=>{
  setSubmittedValue(event.target.value);
  
 }

  const handleOnclick =(value)=>{
     
     setSubmittedValue(value);
     count(value);

  
  }
  const count =(value)=>{
    const words =value.trim().split(/\s+/);
    const wordCount = value.trim() === "" ? 0 :words.length;
    setNoOfWords(wordCount);
    
  }
 return (
    <>
      <Form handleOnclick={handleOnclick} handleChange={handleChange}></Form>
      <p>You Entered: {submittedValue}</p>
      <p>No of words is : {noOfWords}</p>
      </>
  )
}

export default App
