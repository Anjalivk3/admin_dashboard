function UserTable({ users, onDeleteUser, onToggleStatus }) {

  return (
    <div className="table-container">

      <h2>User List</h2>

      {users.length === 0 ? (
        <p className="empty-message">No users found.</p>
      ) : (

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (

              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>

                <td>
                  <span className={user.status === "Active" ? "active" : "inactive"}>
                    {user.status}
                  </span>
                </td>

                <td>
                  <button
                    className="status-btn"
                    onClick={() => onToggleStatus(user.id)}
                  >
                    Change Status
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDeleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>

            ))}
          </tbody>
        </table>

      )}

    </div>
  );
}

export default UserTable;