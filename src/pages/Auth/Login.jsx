import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getAuth } from "../../config/SupabaseClient";
import AuthForm, { TextInput } from "./AuthForm";

const Login = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  async function logIn({ email, password }) {
    const { error } = await (await getAuth()).signInWithPassword({ email, password });
    if (error) return error.message;
    navigate(state?.from ?? "/animes/all", { replace: true });
  }

  return (
    <AuthForm
      title="Log in"
      onSubmit={logIn}
      other={{ text: "New here?", link: "Create an account", to: "/signup" }}
    >
      <TextInput label="Email" name="email" type="email" autoComplete="email" />
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
      />
    </AuthForm>
  );
};

export default Login;
