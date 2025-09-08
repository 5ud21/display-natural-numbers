import './App.css';
import {useState} from 'react';

function App()
{
    let arr=[];
    const [num,setNum] = useState("");
    const [submittedNum, setSubmittedNum] = useState(null);

    const handleChange = (e) => {
        setNum(e.target.value);
    };

    const handleSubmit = (e) =>{
        e.preventDefault();
        setSubmittedNum(num);
    };

     if(submittedNum!==null&&submittedNum!=="")
        {
            for (let index = 1; index <= parseInt(submittedNum); index++) {
      arr.push(index);
    }
      }

    return(
        <div className="App">
            <h2>Program to print first N natural numbers</h2>
            <h3>Enter a natural number:</h3>
            <form onSubmit={handleSubmit}>
                <input type="number" min="1" value={num} onChange={handleChange}/>
                <button type="submit">Submit</button>
            </form>
            {
                submittedNum!==""?arr.map((element)=>(
                    <p>{element}</p>
                )):<p>Please enter a valid input</p>
            }
        </div>
    );
}

export default App;