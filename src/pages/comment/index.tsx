import { memo } from 'react';
import { COMMENTS } from '../../static';
import CommentsView from '../../components/comments-view/CommentsView';

const Comment = () => {
    const data = COMMENTS
  return (
    <div className="Comment">
      <h2>Comment</h2>
      <CommentsView data={data}/>
    </div>
  );
};

export default memo(Comment);