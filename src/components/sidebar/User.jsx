import { useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Link } from "react-router-dom";
import { getUser } from "../../utils/supabaseGetUser";
import supabase from "../../config/SupabaseClient";

const User = () => {
  const queryClient = useQueryClient();
  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) console.error("Error logging out:", error);
    else queryClient.setQueryData(["user"], null);
  }

  return (
    <div className="flex mb-2 border-b-2 gap-4 p-4">
      <div className="self-end">
        <img
          className="inline-block mix-blend-hard-light w-[50px]"
          src="/images/image-removebg-preview.png"
          alt="avatar image"
        />
        <div className="self-end ml-4 inline-block">
          {user ? (
            <button
              className="bg-blue-600 text-gray-200 rounded-md py-1 px-2  hover:cursor-pointer"
              onClick={handleLogout}
            >
              {" "}
              Logout{" "}
            </button>
          ) : (
            <Link
              className="bg-blue-600 text-gray-200 rounded-md py-1 px-2  hover:cursor-pointer"
              to={"/login"}
            >
              {" "}
              Login{" "}
            </Link>
          )}
        </div>
        <p className="text-gray-200"> {user?.email ?? "not logged in"} </p>
      </div>
    </div>
  );
};

export default User;
