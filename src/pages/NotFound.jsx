
import React from 'react'
import { Link } from 'react-router-dom'


const NotFound = () => {
  return (
    <div className="notfound-page">

      <div className="notfound-shape shape-one"></div>
      <div className="notfound-shape shape-two"></div>
      <div className="notfound-shape shape-three"></div>

      <div className="container min-vh-100 d-flex align-items-center">
        <div className="row align-items-center w-100">

          <div className="col-lg-7 text-center text-lg-start">
            <h1 className="error-number">404</h1>

            <h2 className="error-heading">
              Omo! Where you dey go? 😂
            </h2>

            <h3 className="error-subheading">
              Wetin you sef dey find here?
            </h3>

            <p className="error-description">
              E be like say this page don waka comot!
              <br />
              The page you're looking for doesn't exist,
              may have been moved, or the link is incorrect.
            </p>

            <div className="d-flex justify-content-center justify-content-lg-start gap-3 flex-wrap mt-4">

              <Link to="/" className="error-home-btn">
                <i className="bi bi-house-door-fill me-2"></i>
                Go Home
              </Link>

              <button
                onClick={() => window.history.back()}
                className="error-back-btn"
              >
                <i className="bi bi-arrow-left me-2"></i>
                Go Back
              </button>

            </div>

            <p className="error-footer">
              No vex abeg! Make we carry you go where you suppose dey. ❤️
            </p>
          </div>

          <div className="col-lg-5 d-none d-lg-flex justify-content-center">
            <div className="error-illustration">
              <i className="bi bi-question-circle"></i>
              <div className="error-circle">
                <span>404</span>
              </div>
              <i className="bi bi-emoji-frown error-face"></i>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default NotFound
