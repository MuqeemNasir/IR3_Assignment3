import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PostList from "./components/PostList";
import posts from "./pages/data";

export default function App() {
  return (
    <>
      <Header />
      <main className="container py-4">
        <PostList posts={posts} />
      </main>
      <Footer />
    </>
  );
}
