import React, { useState } from "react";

const AddUser = ({ submitUser }) => {
  const [user, setUser] = useState({ firstname: "", lastname: "", email: "", password: "" });
  const update = (event) => setUser({ ...user, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    if (!user.firstname.trim() || !user.lastname.trim() || !user.email.trim()) return;
    submitUser(user);
    setUser({ firstname: "", lastname: "", email: "", password: "" });
  };

  return (
    <form className="user-add-form" onSubmit={submit}>
      <div className="user-form-heading"><div><span className="dashboard-eyebrow">NEW PROFILE</span><h2>Add a team member</h2></div><span className="user-add-icon">＋</span></div>
      <div className="user-add-fields">
        <label>First name<input name="firstname" placeholder="e.g. Alex" value={user.firstname} onChange={update} required /></label>
        <label>Last name<input name="lastname" placeholder="e.g. Morgan" value={user.lastname} onChange={update} required /></label>
        <label className="user-add-wide">Email address<input name="email" type="email" placeholder="alex@company.com" value={user.email} onChange={update} required /></label>
        <label className="user-add-wide">Temporary password <span className="optional-label">Optional</span><input name="password" type="password" placeholder="Leave blank if not needed" value={user.password} onChange={update} /></label>
      </div>
      <button className="dashboard-primary" type="submit">Add team member <span>→</span></button>
    </form>
  );
};

export default AddUser;
