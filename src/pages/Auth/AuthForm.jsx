import React, { useEffect, useId, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAuth } from "../../config/SupabaseClient";

export const TextInput = ({ label, ...props }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-1.5">
        {label}
      </label>
      <input
        id={id}
        required
        className="w-full h-12 px-4 rounded-lg bg-page border border-raised hover:border-muted/50 focus:border-accent-soft outline-none transition-colors"
        {...props}
      />
    </div>
  );
};

/** `onSubmit` gets the form's values and returns an error message, if any */
const AuthForm = ({ title, onSubmit, other, children }) => {
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);
  const location = useLocation();
  useEffect(() => void getAuth().catch(() => {}), []); // ready before they submit

  async function submitHandler(e) {
    e.preventDefault();
    setError(null);
    setSending(true);
    const message = await onSubmit(
      Object.fromEntries(new FormData(e.currentTarget))
    );
    setSending(false);
    setError(message ?? null);
  }

  return (
    <form
      className="mx-auto max-w-sm mt-[6dvh] rounded-2xl bg-surface p-6 sm:p-8 flex flex-col gap-5"
      onSubmit={submitHandler}
    >
      <title>{`${title} | Anime Slayer`}</title>
      <h1 className="font-display text-4xl">{title}</h1>
      {children}
      {error ? (
        <p role="alert" className="text-[#ff8b98]">
          {error}
        </p>
      ) : null}
      <button className="btn-primary" disabled={sending}>
        {sending ? "One moment" : title}
      </button>
      <p className="text-muted text-center">
        {other.text}{" "}
        <Link
          to={other.to}
          state={location.state}
          className="text-accent-soft font-medium hover:underline inline-block py-2"
        >
          {other.link}
        </Link>
      </p>
    </form>
  );
};

export default AuthForm;
