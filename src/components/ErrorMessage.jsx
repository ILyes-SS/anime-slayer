import { useQueryClient } from "@tanstack/react-query";
import Message from "./Message";

const ErrorMessage = () => {
  const queryClient = useQueryClient();
  return (
    <Message
      title="We couldn't load this"
      text="The server didn't answer. Check your connection and try again."
    >
      <button className="btn-primary" onClick={() => queryClient.resetQueries()}>
        Try again
      </button>
    </Message>
  );
};

export default ErrorMessage;
