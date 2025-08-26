import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import Counter from '../counter/Counter';

const Header = () => {
  return (
    <div className="flex gap-5 p-5">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/comment"}>Comment</NavLink>
        <NavLink to={"/login"}>Login</NavLink>
        <Counter/>
    </div>
  );
};

export default memo(Header);