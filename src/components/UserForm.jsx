import { useState } from "react";

function UserForm({ onAddUser }) {

  // Store form input values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic form validation
    if (name.trim() === "" || email.trim() === "") {
      alert("Please fill in all fields");
      return;
    }

    // Send the new user to the parent component
    onAddUser({
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      status: "Active"
    });

    // Clear the form after submission
    setName("");
    setEmail("");
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Add User</button>

    </form>
  );
}

export default UserForm;