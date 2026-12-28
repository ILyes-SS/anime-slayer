import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Message from "../../components/Message";
import { getAuth } from "../../config/SupabaseClient";
import AuthForm, { TextInput } from "./AuthForm";

const SignUp = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [sentTo, setSentTo] = useState(null);

  async function signUp({ email, password, confirm }) {
    if (password !== confirm) return "The two passwords don't match.";

    const { data, error } = await (await getAuth()).signUp({ email, password });
    if (error) return error.message;
    if (!data.session) return void setSentTo(email); // must confirm the email first
    navigate(state?.from ?? "/animes/all", { replace: true });
  }

  if (sentTo)
    return (
      <Message
        title="Check your email"
        text={`We sent a link to ${sentTo}. Open it to finish creating your account.`}
      />
    );
  return (
    <AuthForm
      title="Create account"
      onSubmit={signUp}
      other={{ text: "Already have an account?", link: "Log in", to: "/login" }}
    >
      <TextInput label="Email" name="email" type="email" autoComplete="email" />
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={6}
      />
      <TextInput
        label="Confirm password"
        name="confirm"
        type="password"
        autoComplete="new-password"
      />
    </AuthForm>
  );
};

export default SignUp;
