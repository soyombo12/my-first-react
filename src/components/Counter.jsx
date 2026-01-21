import { useState } from "react";
export const Counter = () => {
const [count, setCount] = useState(0)
    return (
        <div>
             <h1>Counter</h1>
             <p>Count: {count}</p>
             <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
             <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
};
        

     