
import React from "react";
import { Link } from "react-router-dom";

const NavbarUp = () => {
  return (
    <header className="zendesk-header">

      {/* Top navigation */}
      <div className="container-fluid px-4 ">
        <div className="d-flex justify-content-end align-items-center gap-4 py-2 top-nav">

          <Link to="/login" className="top-link">
            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iY3VycmVudENvbG9yIiB2aWV3Qm94PSIwIDAgMTYgMTYiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEwLjA4NSA3LjMxMmEzLjUgMy41IDAgMSAwLTQuMTY5IDBDMi44MjEgOC4yODQgMSAxMS4zOCAxIDE0LjV2LjVoMTR2LS41YzAtMy4xMi0xLjgyMi02LjIxNi00LjkxNS03LjE4OE01LjUgNC41YTIuNSAyLjUgMCAxIDEgNSAwIDIuNSAyLjUgMCAwIDEtNSAwTTggOGMzLjQ3NSAwIDUuNzYzIDIuODM1IDUuOTgzIDZIMi4wMTdDMi4yMzcgMTAuODM1IDQuNTI1IDggOCA4Ij48L3BhdGg+PC9zdmc+" alt="" />
            Sign in
          </Link>

          <Link to="/contact" className="top-link">
            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iY3VycmVudENvbG9yIiB2aWV3Qm94PSIwIDAgMTYgMTYiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTMuNzM5LjE2NSA4LjA0MiA0LjE2IDUuNzIgNi40ODFsMy45MDggMy45MDggMi4zMjEtMi4zMiA0LjAyIDQuMzI5LS43MzMuNzA3Yy0yLjA3OCAyLjAwNC01LjI1IDIuNjMtNy42NjguODQ2QTI2IDI2IDAgMCAxIDQuNjYgMTEuNDVhMjIgMjIgMCAwIDEtMi44MjgtMy41Qy4yNTggNS41NDUgMS4wNiAyLjU0NCAzLjEyLjcxNXptLS4wMTQgMS4zNUMxLjk5IDMuMSAxLjQ0MyA1LjUzIDIuNjY5IDcuNDAyYTIxIDIxIDAgMCAwIDIuNjk4IDMuMzQyYy45Ni45NiAxLjkxOSAxLjc1NiAyLjc5NiAyLjQwNCAxLjkzNCAxLjQyNyA0LjU2NC45ODkgNi4zOC0uNzYybC4wMjctLjAyNi0yLjY0Ny0yLjg1LTIuMjk0IDIuMjk1TDQuMzA2IDYuNDhsMi4yOTUtMi4yOTR6Ij48L3BhdGg+PC9zdmc+" alt="" />
            Contact us
          </Link>

          <a href="#" className="top-link">
            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iY3VycmVudENvbG9yIiB2aWV3Qm94PSIwIDAgMTYgMTYiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTggMEE4IDggMCAwIDAgLjk1MiAxMS43ODhMLjAxNyAxNiA0LjEgMTQuOTg3QTggOCAwIDEgMCA4IDBtMCAxYy44MyAwIDEuNjk4LjYzOSAyLjM4NyAxLjkzMi4zMTQuNTg4LjU3NiAxLjI4OC43NjYgMi4wNjhINC44NDdjLjE5LS43OC40NTItMS40OC43NjYtMi4wNjhDNi4zMDMgMS42MzkgNy4xNyAxIDggMU0xLjY3NCA1YTcuMDMgNy4wMyAwIDAgMSAzLjY1My0zLjQ3MiA3IDcgMCAwIDAtLjU5Ny45MzNjLS4zODguNzMtLjY5OCAxLjU5LS45MSAyLjUzOXpNMS4yOSA2aDIuMzQ5Yy0uMDkxLjY0LS4xMzkgMS4zMTEtLjEzOSAycy4wNDggMS4zNi4xMzkgMmgtMi4zNUE3IDcgMCAwIDEgMSA4YzAtLjY5NS4xMDEtMS4zNjYuMjktMm0uMzgzIDVIMy44MmMuMjEyLjk0OS41MjIgMS44MS45MSAyLjUzOS4xOC4zMzUuMzc5LjY0OS41OTcuOTMzYTcgNyAwIDAgMS0uODk2LS40NWwtLjE3Ny0uMTA0LTIuOTEuNzIyLjY2Ny0zLjAwOS0uMDk2LS4xNjhBNyA3IDAgMCAxIDEuNjczIDExbTkgMy40NzJjLjIxOC0uMjg0LjQxOC0uNTk4LjU5Ny0uOTMzLjM4OC0uNzMuNjk4LTEuNTkuOTEtMi41MzloMi4xNDZhNy4wMyA3LjAzIDAgMCAxLTMuNjUzIDMuNDcyTTE0LjcxIDEwaC0yLjM0OWMuMDkxLS42NC4xMzktMS4zMTEuMTM5LTJzLS4wNDgtMS4zNi0uMTM5LTJoMi4zNWMuMTg4LjYzNC4yODkgMS4zMDUuMjg5IDJzLS4xMDEgMS4zNjYtLjI5IDJtLS4zODQtNUgxMi4xOGMtLjIxMi0uOTQ5LS41MjItMS44MS0uOTEtMi41MzlhNi43IDYuNyAwIDAgMC0uNTk3LS45MzNBNy4wMyA3LjAzIDAgMCAxIDE0LjMyNiA1bS04LjcxMyA4LjA2OEE5IDkgMCAwIDEgNC44NDcgMTFoNi4zMDZjLS4xOS43OC0uNDUyIDEuNDgtLjc2NiAyLjA2OEM5LjY5NyAxNC4zNjEgOC44MyAxNSA4IDE1cy0xLjY5OC0uNjQtMi4zODctMS45MzJNNC41IDhjMC0uNjk3LjA1Mi0xLjM2OC4xNS0yaDYuN2MuMDk4LjYzMi4xNSAxLjMwMy4xNSAycy0uMDUzIDEuMzY4LS4xNSAyaC02LjdhMTMgMTMgMCAwIDEtLjE1LTIiPjwvcGF0aD48L3N2Zz4=" alt="" />
            Language
          </a>

        </div>
      </div>

      {/* Main navbar */}
      <nav className="navbar navbar-expand-lg bg-white  px-4 py-3 ">
        <div className="container-fluid">

         {/* Zendesk logo image */}
<a className="navbar-brand fw-bold fs-3" href="#">
  <span className="zendesk-logo">
    <img
      src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3OC40IiBoZWlnaHQ9IjU2IiB2aWV3Qm94PSIwIDAgNzguNCA1NiIgZmlsbD0iY3VycmVudENvbG9yIiBhcmlhLWhpZGRlbj0idHJ1ZSIgZm9jdXNhYmxlPSJmYWxzZSIgY2xhc3M9InNjLWZkODQ4MmU5LTAgaENiUHVRIj48cGF0aCBkPSJNMzcuNSA4Ljh2MjQuNEgxNy40em0wLTguOGMwIDUuNi00LjUgMTAuMS0xMC4xIDEwLjFzLTEwLTQuNS0xMC0xMC4xem0zLjMgMzMuMWMwLTUuNiA0LjUtMTAuMSAxMC4xLTEwLjFTNjEgMjcuNSA2MSAzMy4xem0wLTguN1YwSDYxeiI+PC9wYXRoPjxwYXRoIGQ9Ik01NC42IDQ5LjhjLS4yLTEuNC0xLjEtMi40LTIuNy0yLjQtMS41IDAtMi42LjktMi45IDIuNHptLTIuNSA0LjFjMS4zIDAgMi4yLS41IDIuOC0xLjFsMS40IDEuNWMtLjkuOS0yLjIgMS42LTQuMiAxLjYtMy40IDAtNS42LTIuMi01LjYtNS4zIDAtMyAyLjMtNS4zIDUuMi01LjMgMy40IDAgNS4yIDIuNiA1LjEgNi4xSDQ5Yy4zIDEuNiAxLjMgMi41IDMuMSAyLjVNMCA1My44bDYuMS02LjJoLTZ2LTJoOC44djJsLTYuMSA2LjJIOXYySDB6bTE4LjMtNGMtLjItMS40LTEuMS0yLjQtMi43LTIuNC0xLjUgMC0yLjYuOS0yLjkgMi40em0tMi40IDQuMWMxLjMgMCAyLjItLjUgMi44LTEuMWwxLjQgMS41Yy0uOS45LTIuMiAxLjYtNC4yIDEuNi0zLjQgMC01LjYtMi4yLTUuNi01LjMgMC0zIDIuMy01LjMgNS4yLTUuMyAzLjQgMCA1LjIgMi42IDUuMSA2LjFoLTcuOWMuNCAxLjYgMS40IDIuNSAzLjIgMi41bTI2LjYtMy4yYzAtMS44LTEuNC0zLjMtMy4yLTMuM3MtMy4yIDEuNC0zLjIgMy4zIDEuNCAzLjMgMy4yIDMuMyAzLjItMS41IDMuMi0zLjNtLTguNiAwYzAtMy4zIDIuNC01LjMgNS4xLTUuMyAxLjMgMCAyLjYuNiAzLjQgMS41di02aDIuMnYxNC44aC0yLjJ2LTEuNGMtLjggMS0yLjEgMS42LTMuNCAxLjYtMi42LjEtNS4xLTItNS4xLTUuMm0yNC40IDMgMi0xYy42LjkgMS40IDEuNSAyLjYgMS41czEuOS0uNiAxLjktMS4zYzAtLjgtMS4yLTEtMi41LTEuMy0xLjctLjQtMy41LS45LTMuNS0zIDAtMS42IDEuNS0zLjEgMy45LTMuMSAxLjkgMCAzLjMuNyA0LjEgMmwtMS44IDFjLS41LS43LTEuMy0xLjItMi4zLTEuMi0xLjIgMC0xLjguNi0xLjggMS4yIDAgLjcuOS45IDIuNCAxLjMgMS43LjMgMy42LjkgMy42IDMgMCAxLjQtMS4yIDMuMy00LjEgMy4zcS0zLjE1LS4xNS00LjUtMi40bTE0LjUtMi40LTEuNyAxLjl2Mi42aC0yLjJWNDFoMi4ydjkuN2w0LjYtNWgyLjZsLTQgNC4zIDQuMSA1LjhoLTIuNXptLTQ1LjQtNS45Yy0yLjYgMC00LjcgMS43LTQuNyA0LjR2NS45aDIuMnYtNS42YzAtMS43LjktMi43IDIuNi0yLjdzMi40IDEgMi40IDIuN3Y1LjZoMi4ydi01LjljMC0yLjctMi4yLTQuNC00LjctNC40Ij48L3BhdGg+PC9zdmc+"
      alt="Zendesk"
    />
  </span>
</a>

          {/* Mobile toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar links */}
          <div className="collapse navbar-collapse" id="mainNavbar">

            <ul className="navbar-nav mx-auto gap-lg-4">

              {/* Platform */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle fw-semibold"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Platform
                </a>

                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Overview</a></li>
                  <li><a className="dropdown-item" href="#">AI</a></li>
                  <li><a className="dropdown-item" href="#">Workspaces</a></li>
                </ul>
              </li>

              {/* Products */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle fw-semibold"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Products
                </a>
                

                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Customer Service</a></li>
                  <li><a className="dropdown-item" href="#">Employee Service</a></li>
                  <li><a className="dropdown-item" href="#">AI Agents</a></li>
                </ul>
              </li>

              {/* Solutions */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle fw-semibold"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Solutions
                </a>

                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Industries</a></li>
                  <li><a className="dropdown-item" href="#">Businesses</a></li>
                  <li><a className="dropdown-item" href="#">Enterprise</a></li>
                </ul>
              </li>

              {/* Resources */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle fw-semibold"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Resources
                </a>

                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Blog</a></li>
                  <li><a className="dropdown-item" href="#">Customer Stories</a></li>
                  <li><a className="dropdown-item" href="#">Webinars</a></li>
                </ul>
              </li>

              {/* Pricing */}
              <li className="nav-item">
                <Link
                 className="nav-link fw-semibold" to="/pricing">
                  Pricing
                </Link>
              </li>

            </ul>

            {/* Right buttons */}
            <div className="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">

              <a href="#" className="btn try-btn rounded-pill px-4 py-2">
                Try for free
              </a>

              <a href="#" className="btn demo-btn rounded-pill px-4 py-2">
                View demo
              </a>

            </div>

          </div>
        </div>
      </nav>
      <hr />
    </header>
  );
};

export default NavbarUp;
