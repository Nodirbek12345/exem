import { lazy, memo } from "react";
import { useRoutes } from "react-router-dom";
import Header from "./components/header";
const Layout = lazy(() => import("./pages/Layout"));
const Home = lazy(() => import("./pages/home"));
const Comment = lazy(() => import("./pages/comment"));
const Login = lazy(() => import("./pages/login"));
const App = () => {
  return (
    <div className="px-5">
      <Header />
      {useRoutes([
        { path: "/", element: <Layout />,
           children:[
            {index:true,element:<Home/>},
            {path:"/comment",element:<Comment/>},
          ]}, 
      { path: "/login",element:<Login/> }])}
    </div>
  );
};

export default memo(App);
