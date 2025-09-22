import {useRef} from 'react';


const Form =  ({handleOnclick, handleChange}) =>{
  const inputRef = useRef();

    const onSubmit = (e) => {
    e.preventDefault(); 
    handleOnclick(inputRef.current.value); 
    inputRef.current.value = ""; 
  };

  return(<>
    <form onSubmit={onSubmit}>
      <textarea type="text" ref={inputRef} onChange={handleChange} />
      <button type='submit'>Submit</button>

    </form>
    
    </>

  )
}
export default Form;