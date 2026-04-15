import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const id = localStorage.getItem("id");

    if (!id) {
      navigate("/");
      return;
    }

    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [navigate]); 

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Profile</h1>

      <p>Name: {user.firstName} {user.lastName}</p>
      <p>Email: {user.email}</p>
      <p>Username: {user.username}</p>
      <p>Phone: {user.phone}</p>
      <p>Gender: {user.gender}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.address.city}</p>
      <p>Company: {user.company.name}</p>
      <p>University: {user.university}</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Profile;