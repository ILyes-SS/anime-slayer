import React, { useState } from "react";
import TextInput from "../../components/form/TextInput";
import Button from "../../components/ui/Button";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import supabase from "../../config/SupabaseClient";

const Login = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState(null);

  async function submitHandler(e) {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setFormError(error.message);
      return;
    }

    queryClient.setQueryData(["user"], data.user);
    navigate("/animes/all", { replace: true });
  }
  return (
    <div className="h-[100dvh] p-4 flex items-center justify-center">
      <form
        className="ring-1 p-7 flex flex-col rounded-2xl shadow-xl"
        onSubmit={submitHandler}
      >
        <h1 className="text-4xl text-gray-100 mb-5 text-heading font-bold text-center">
          Log in
        </h1>
        <TextInput
          label={"email address"}
          type={"email"}
          placeholder={"something@gmail.com"}
          value={email}
          onChange={setEmail}
        />
        <TextInput
          label={"password"}
          type={"password"}
          placeholder={"123456"}
          value={password}
          onChange={setPassword}
        />
        <Button>Submit</Button>
        <p className="my-2 text-center text-red-500">{formError}</p>
        <Link
          to={"/signup"}
          className="hover:underline text-center text-gray-200 text-sm "
        >
          Sign up
        </Link>
      </form>
    </div>
  );
};

export default Login;
