import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import { useTitle } from "../hooks/useTitle";
import { useState } from "react";

export const CreatePost = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  useTitle("Create Post");
  const postReference = collection(db, "posts");

  async function handleSubmitPost(event) {
    event.preventDefault();
    const user = auth.currentUser;
    if (!user) {
      setError("Please log in again before creating a post.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    const document = {
      title: event.target.title.value,
      description: event.target.description.value,
      author: {
        name: user.displayName || "Anonymous",
        id: user.uid
      }
    };

    try {
      await addDoc(postReference, document);
      navigate("/");
    } catch (submitError) {
      console.error("Unable to create post:", submitError);
      setError("Post could not be saved. Check your connection and try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <section className="create">
      <div className="heading">
        <h1>Add New Post</h1>
        <form className="createPost" onSubmit={handleSubmitPost}>
          <input type="text" name="title" className="title" placeholder="Title" maxLength="50" required />
          <textarea name="description" className="description" placeholder="Description" maxLength="600" required></textarea>
          <button type="submit" className="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating…" : "Create"}
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
      </div>
    </section>
  )
}
