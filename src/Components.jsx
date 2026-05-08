import {useState} from 'react';
const Components = () => {
    const [number, setNumber] = useState(0);
    
    const increase  = () => {
        setNumber(number+1);
    }
    
    const decrease = () => {
        setNumber(number-1);
    }
  
    return (
    <>
    <div className="sonu">
        <h1 className='abbas'>Counter App</h1>
        <p className='dolly'>Counter: {number}</p>
    </div>
    <div className='manu1'>
        <button className="manu" onClick={increase}>Increase</button>
        <button className="laddu" onClick={decrease}>Decrease</button>
    </div>
    </>
  )
}

export default Components