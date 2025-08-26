import { memo } from "react";
import Information from "../../components/information/Information";

const Home = () => {
  return (
    <div className="Home">
      <h2>Home</h2>
      <Information />
    </div>
  );
};

export default memo(Home);
