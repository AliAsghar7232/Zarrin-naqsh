
import List from "./list";

const NavHeader = () => {
  return (
    <nav className="p-5 mb-3">
      <div className="flex justify-between w-full h-fit ">
        <List mob={true} row={true} />
        <div className="w-50 h-50 rounded-full  shadow-black shadow-xl bg-green-900/70">
          <img src="/src/assets/img/logo/logo.png" alt="logo" />
        </div>
      </div>
    </nav>
  );
};

export default NavHeader;
