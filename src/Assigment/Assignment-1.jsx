
import React, { useState } from "react";

function Counter() {
const [count, setCount] = useState(0);


    const increase = () => {
        setCount(count + 1);
    }
    const decrease = () => {
        setCount(count - 1);
    }
    const reset = () => {
        setCount(0);
    }

    return (<div className="counter-container">
        <p className="count-disply">{count}</p>
        <button className="counter-buttion" onClick={decrease}>Decrease</button>
        <button className="counter-buttion" onClick={reset}>Reset</button>
        <button className="counter-buttion" onClick={increase}>Increase</button>


    </div>

    );

}

export default Counter