import { userData } from "./data";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const UserProfile = () => {
  const { username } = useParams();

  const displayProfile = userData[username];

  return (
    <>
      <Header />
      <main className="container py-4">
        <div className="row">
          <div className="col-md-4">
            <img
              src={displayProfile.imageUrl}
              className="rounded-circle"
              alt={`Image of ${displayProfile.username}`}
            />
          </div>
          <div className="col-md-8">
            <h4 className="fw-medium">{displayProfile.fullName}</h4>
            <p>@</p>
            <p>{displayProfile.bio}</p>
            <p>Followers: {displayProfile.followers}</p>
            <p>Following: {displayProfile.following}</p>
            <p>Posts: {displayProfile.posts}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default UserProfile;
