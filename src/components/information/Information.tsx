import { memo, useState } from "react";

const Information = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="container">
      <h2>Information</h2>
      {isOpen ? (
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
          voluptas eius nisi corrupti eveniet repellat est tempore libero cumque
          cum quam quas veniam dicta eum assumenda corporis laborum, numquam
          perspiciatis dolor, similique ipsum quis! Quae eveniet temporibus quo
          repellat asperiores aliquam maxime adipisci delectus, ut sequi culpa,
          nesciunt veniam ex?
        </p>
      ) : (
      <></>
      )}
      <button onClick={() => setIsOpen(!isOpen)}>show</button>
    </div>
  );
};

export default memo(Information);
