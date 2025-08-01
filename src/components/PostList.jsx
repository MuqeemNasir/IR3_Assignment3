import posts from "../pages/data";
import { Link } from "react-router-dom";

const PostList = () => {
  const postListing = posts.map((post) => (
    <div key={post.id}>
      <li className="list-group-item align-items-start">
        <Link to={`/user/${post.username}`} className="text-primary">
          {post.username}
        </Link>
        <br />
        <img src={post.imgUrl} alt={post.username} />
        <p>{post.content}</p>
      </li>
    </div>
  ));

  return (
    <>
      <h1 className="display-5 fw-medium">Posts</h1>
      <ul className="list-group">{postListing}</ul>
    </>
  );
};

export default PostList;
