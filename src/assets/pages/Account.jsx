import React, { useContext } from "react";

import { SessionContext } from "./Session";
import { Navigate } from "react-router-dom";
import "../styles/account.css";
import Button from "../components/Button";

function Account() {
  const { user, loading, logout } = useContext(SessionContext);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (!user) {
    return <Navigate to="/" />;
  }

  function handleLogout() {
    logout();
  }

  return (
    <div className="account-container">
      <div className="account-settings">
        <h2>Account Settings</h2>
      </div>

      <div className="account-section">
        <div className="account-profile">
          <div className="profile-side">
            <img
              className="profile-pic"
              src="/icons/Ellipse114.png"
              srcSet="/icons/Ellipse114@2x.png 2x"
              alt="profile pic"
            />

            <img
              className="edit-icon"
              src="/imgs/Group1585.png"
              srcSet="/imgs/Group1585.png 2x"
              alt="edit icon"
            />
          </div>

          <div className="user-info">
            <p className="user-name">{user.fullName}</p>
            <p className="user-email">{user.email}</p>
          </div>
        </div>

        <p className="user-info">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
        <Button
          variant="primary"
          onClickLogic={handleLogout}
          className="logout-btn"
        >
          Logout
        </Button>
      </div>
      <hr />

      <hr className="doted-line" />
    </div>
  );
}

export default Account;
