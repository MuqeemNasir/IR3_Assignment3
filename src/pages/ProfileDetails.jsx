import { userData } from "./data";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ProfileDetails = () => {
  const profile = userData["john_doe"];

  return (
    <>
      <Header />
      <main className="container py-4">
        <div className="row">
          <div className="col-md-4">
            <img
              src={profile.imageUrl}
              alt={`Image of ${profile.fullName}`}
              className="rounded-circle"
            />
          </div>
          <div className="col-md-8">
            <h4 className="fw-medium">{profile.fullName}</h4>
            <p>{profile.bio}</p>
            <p>Follower: {profile.followers}</p>
            <p>Following: {profile.following}</p>
            <p>Posts: {profile.posts}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProfileDetails;
