import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div className=" w-full min-h-screen p-2 ">
      <Outlet />
    </div>
  );
};

export default App;
