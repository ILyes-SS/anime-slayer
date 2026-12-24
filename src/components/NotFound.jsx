import { Link } from "react-router-dom";

const NotFound = ({ what = "Page" }) => {
  return (
    <div className="flex text-gray-200 gap-7 justify-center items-center flex-col mt-[10dvh]">
      <h1 className="text-2xl">{what} not found</h1>
      <img src="/images/emptyBox.png" className="h-[200px]" alt="" />
      <Link className="bg-blue-700 px-4 py-1 rounded-md" to="/animes/all">
        Discover animes
      </Link>
    </div>
  );
};

export default NotFound;
