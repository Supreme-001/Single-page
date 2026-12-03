import React, { useState } from "react";

const DisplayUser = ({ allUsers, deleteUser, editUser }) => {
  const [clickedIndex, setClickedIndex] = useState(null);
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEdit = (index, user) => {
    setClickedIndex(index);
    setFirstname(user.firstname);
    setLastname(user.lastname);
    setEmail(user.email);
    setPassword(user.password);
  };

  return (
    <div className="d-flex justify-content-start flex-wrap gap-3 m-4">
      {allUsers.map((user, index) => (
        <div className="card" style={{ width: "18rem" }} key={index}>
          <div className="card-body">
            <h2 className="card-title">
              {user.firstname} {user.lastname}
            </h2>

            <h6 className="card-subtitle mb-2 text-muted">{user.email}</h6>

            <p className="card-text">{user.password}</p>

            <button
              className="btn btn-primary me-2"
              onClick={() => deleteUser(index)}
            >
              Delete
            </button>

            <button
              className="btn btn-secondary"
              data-bs-toggle="modal"
              data-bs-target="#staticBackdrop"
              onClick={() => handleEdit(index, user)}
            >
              Edit
            </button>
          </div>
        </div>
      ))}

      <div
        className="modal fade"
        id="staticBackdrop"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex="-1"
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="staticBackdropLabel">
                Edit User
              </h1>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>

            <div className="modal-body">
              <input
                className="form-control mb-3"
                type="text"
                placeholder="First name"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
              />

              <input
                className="form-control mb-3"
                type="text"
                placeholder="Last name"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
              />

              <input
                className="form-control mb-3"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                className="form-control mb-3"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>

              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
                onClick={() =>
                  editUser(clickedIndex, {
                    firstname,
                    lastname,
                    email,
                    password,
                  })
                }
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisplayUser;
