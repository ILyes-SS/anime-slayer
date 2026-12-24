import { Navigate, useParams } from "react-router-dom";
import { animeLink } from "../../utils/links";

// A relative link would break on names that contain "?"
const DescriptionRedirect = () => (
  <Navigate to={animeLink({ anime_name: useParams().animeName })} replace />
);

export default DescriptionRedirect;
