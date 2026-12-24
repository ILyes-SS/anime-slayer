import { Link } from "react-router-dom";
import Message from "./Message";

const NotFound = ({ what = "Page" }) => {
  return (
    <Message
      title={`${what} not found`}
      text="The link may be wrong, or it may have been removed."
      image="/images/emptyBox.png"
    >
      <title>Not found | Anime Slayer</title>
      <Link className="btn-primary" to="/animes/all">
        Browse animes
      </Link>
    </Message>
  );
};

export default NotFound;
