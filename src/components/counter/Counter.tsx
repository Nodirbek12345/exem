import { memo, useState } from 'react';

const Counter = () => {
  const [count,setCount]=useState<number>(0)
  
  return (
    <div className="flex gap-2">
      <h2>Counter: {count}</h2>
      <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
  );
};

export default memo(Counter);