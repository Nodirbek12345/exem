import { memo } from "react";

const CommentsView = ({ data }: any) => {
  console.log(data);

  return (
    <div className="container">
      <div className="comment">
        {data.map((item: any) => (
          <div className="comment__card">
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(CommentsView);
