import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import supabase from "../../config/SupabaseClient";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../utils/supabaseGetUser";
import Button from "../../components/ui/Button";

const Animes = () => {
  const {
    data: user,
    error,
    refetch,
  } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });
  console.log(user);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) console.log(error.message);
    else console.log("you logged out successfuly");

    refetch();
  }

  if (error) {
    console.error("Error fetching user:", error);
    return <div>Error fetching user</div>;
  }
  return (
    <>
      {" "}
      <div>Animes</div>
      <div>
        <Result />
        <Anime />
      </div>
      <div>
        <h1>{user?.id}</h1>
        <h1>{user?.email}</h1>
      </div>
      {user ? (
        <button className="bg-red-200" onClick={handleLogout}>
          {" "}
          logout{" "}
        </button>
      ) : (
        <Link to={"/login"}> login</Link>
      )}
    </>
  );
};

export default Animes;
