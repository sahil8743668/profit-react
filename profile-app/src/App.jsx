import './App.css';

function App() {
  const user = {
    name: "sahil",
    title: "Frontend Developer",
    image: "https://via.placeholder.com/150", // 👈 Replace with your image URL
    bio: "Passionate about building beautiful and functional web interfaces.",
    email: "123@gamil.com",
    location: "New Delhi, India",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  };

  return (
    <div className="profile-container">
      <img src={user.image} alt="Profile" className="profile-img" />
      <h1>{user.name}</h1>
      <h3>{user.title}</h3>
      <p>{user.bio}</p>
      <div className="info">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Location:</strong> {user.location}</p>
        <p><strong>Skills:</strong> {user.skills.join(', ')}</p>
      </div>
    </div>
  );
}

export default App;
