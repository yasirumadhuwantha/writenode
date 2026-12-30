import pageNotFoundImg from "../assets/images/page-not-found.jpg";
import { useTitle } from "../hooks/useTitle";
import { Link } from "react-router-dom";

export const PageNotFound = () => {
  useTitle("Page Not Found");

  return (
    <section className="pageNotFound">
      <p>404 / Page Not Found</p>
      <img src={pageNotFoundImg} alt="Page Not Found" />
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </section>
  )
}
