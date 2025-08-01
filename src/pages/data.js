const posts = [
  {
    id: 1,
    username: "john_doe",
    imgUrl: "https://placehold.co/400x200?text=Hello+World",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 2,
    username: "jane_smith",
    imgUrl: "https://placehold.co/400x200?text=Smiling+Jane",
    content:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    username: "alice_wonder",
    imgUrl: "https://placehold.co/400x200?text=Alice+In+Wonder+Park",
    content:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
];

export const userData = {
  john_doe: {
    fullName: "John Doe",
    bio: "Software Developer | Tech Enthusiast",
    imageUrl: "https://placehold.co/250",
    followers: 1000,
    following: 500,
    posts: 50,
  },
  jane_smith: {
    fullName: "Jane Smith",
    bio: "Graphic Designer | Nature Lover",
    imageUrl: "https://placehold.co/250",
    followers: 800,
    following: 300,
    posts: 40,
  },
  alice_wonder: {
    fullName: "Alice Wonder",
    bio: "Travel Blogger | Foodie",
    imageUrl: "https://placehold.co/150",
    followers: 1200,
    following: 600,
    posts: 60,
  },
};

export default posts;
