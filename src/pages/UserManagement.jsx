import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AddUser from "../components/AddUser";
import { logoutUser } from "../rudex/authSlice";

const initialUsers = [
  { firstname: "Avery", lastname: "Johnson", email: "avery.johnson@northstar.co", password: "", role: "Administrator", status: "Active" },
  { firstname: "Jordan", lastname: "Lee", email: "jordan.lee@northstar.co", password: "", role: "Editor", status: "Active" },
  { firstname: "Morgan", lastname: "Diaz", email: "morgan.diaz@northstar.co", password: "", role: "Viewer", status: "Invited" },
];

const initials = (user) => `${user.firstname?.[0] ?? ""}${user.lastname?.[0] ?? ""}`.toUpperCase();

const UserManagement = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState("");
  const filteredUsers = useMemo(() => users.filter((user) => `${user.firstname} ${user.lastname} ${user.email}`.toLowerCase().includes(query.toLowerCase())), [users, query]);
  const submitUser = (newUser) => setUsers((current) => [...current, { ...newUser, role: "Member", status: "Active" }]);
  const deleteUser = (index) => {
    const user = filteredUsers[index];
    setUsers((current) => current.filter((item) => item !== user));
  };
  const renameUser = (user) => {
    const firstname = window.prompt("First name", user.firstname);
    if (firstname === null || !firstname.trim()) return;
    const lastname = window.prompt("Last name", user.lastname);
    if (lastname === null || !lastname.trim()) return;
    setUsers((current) => current.map((item) => item === user ? { ...item, firstname: firstname.trim(), lastname: lastname.trim() } : item));
  };

  return (
    <main className="user-dashboard">
      <aside className="dashboard-sidebar">
        <Link to="/dashboard" className="dashboard-brand"><span className="brand-mark">U</span><span>userdesk<small>WORKSPACE</small></span></Link>
        <div className="sidebar-label">WORKSPACE</div>
        <Link to="/dashboard" className="sidebar-link sidebar-link-active"><span>▦</span> Overview</Link>
        <Link to="/dashboard" className="sidebar-link"><span>♙</span> Team members <b>{users.length}</b></Link>
        <Link to="/dashboard" className="sidebar-link"><span>⚙</span> Settings</Link>
        <div className="sidebar-bottom"><div className="sidebar-avatar">NS</div><div className="sidebar-account">Northstar Studio<small>Free workspace</small></div><span>⌄</span></div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Team</strong></div><div className="dashboard-top-actions"><button className="icon-button" aria-label="Notifications">♧</button><div className="topbar-user"><span className="avatar avatar-dark">{`${user?.firstName?.[0] ?? "U"}${user?.lastName?.[0] ?? ""}`.toUpperCase()}</span><span>{user ? `${user.firstName} ${user.lastName}` : "Account"}<small>{user?.email}</small></span><button className="dashboard-logout" onClick={() => dispatch(logoutUser())}>Sign out</button></div></div></header>
        <div className="dashboard-content">
          <div className="dashboard-welcome"><div><div className="dashboard-eyebrow">MONDAY, NOVEMBER 30, 2026</div><h1>Your team, at a glance.</h1><p>Manage the people who make your workspace run.</p></div><button className="dashboard-invite" onClick={() => document.querySelector("#add-member")?.scrollIntoView({ behavior: "smooth" })}>＋ Invite a member</button></div>
          <div className="dashboard-stats">
            <article className="stat-card"><span className="stat-label">TOTAL MEMBERS</span><div>{users.length}<span className="stat-note"> in your workspace</span></div><span className="stat-icon">♙</span></article>
            <article className="stat-card"><span className="stat-label">ACTIVE THIS MONTH</span><div>{users.filter((u) => u.status === "Active").length}<span className="stat-note"> members</span></div><span className="stat-icon">↗</span></article>
            <article className="stat-card"><span className="stat-label">PENDING INVITES</span><div>{users.filter((u) => u.status === "Invited").length}<span className="stat-note"> awaiting response</span></div><span className="stat-icon">✉</span></article>
          </div>

          <section className="team-panel">
            <div className="team-panel-header"><div><div className="dashboard-eyebrow">YOUR WORKSPACE</div><h2>Team members <span>{users.length}</span></h2></div><label className="member-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search members" /></label></div>
            <div className="user-table-wrap"><table className="user-table"><thead><tr><th>MEMBER</th><th>ROLE</th><th>STATUS</th><th>EMAIL</th><th>ACTIONS</th></tr></thead><tbody>{filteredUsers.map((user, index) => <tr key={`${user.email}-${index}`}><td><div className="member-cell"><span className={`avatar avatar-${index % 3}`}>{initials(user)}</span><strong>{user.firstname} {user.lastname}<small>Team member</small></strong></div></td><td><span className="role-pill">{user.role || "Member"}</span></td><td><span className={`status-pill ${user.status === "Invited" ? "status-pending" : ""}`}><i />{user.status || "Active"}</span></td><td className="member-email">{user.email}</td><td className="member-actions"><button onClick={() => renameUser(user)}>Edit</button><button onClick={() => deleteUser(index)}>Remove</button></td></tr>)}</tbody></table>
              {filteredUsers.length === 0 && <div className="empty-users">No team members match “{query}”.</div>}
              <div className="table-footer">Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong> members <span>Updated just now</span></div>
            </div>
          </section>

          <div className="dashboard-lower"><section className="activity-card"><div className="lower-card-title"><div><div className="dashboard-eyebrow">RECENT UPDATES</div><h2>Activity</h2></div><button className="quiet-link">View all →</button></div><div className="activity-item"><span className="activity-symbol">＋</span><div><strong>Avery Johnson added a new member</strong><small>Morgan Diaz was invited to the workspace.</small></div><time>2h ago</time></div><div className="activity-item"><span className="activity-symbol activity-symbol-muted">↻</span><div><strong>Workspace settings updated</strong><small>Member access controls were changed.</small></div><time>1d ago</time></div></section>
            <div id="add-member"><AddUser submitUser={submitUser} /></div>
          </div>
          <footer className="dashboard-footer">USERDESK <span>·</span> Made for better teamwork <span className="footer-help">Need help? <a href="mailto:support@userdesk.example">Contact support</a></span></footer>
        </div>
      </section>
    </main>
  );
};

export default UserManagement;
