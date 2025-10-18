import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useRefreshTokeknContex } from "../contex/refreshToken";

function Topbar({ isLogin, setIsLogin }) {
  const navigate = useNavigate();
  const refreshaccesstoken = useRefreshTokeknContex();
  const [topbar, setTopbar] = useState(null);


  function logout() {
    axios
      .patch(`${process.env.REACT_APP_API_URL}logout`, null, { withCredentials: true })
      .then((response) => {
        if (response.status === 200) {
          setIsLogin(false);
          localStorage.clear();
          navigate("/login");
        }
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong. Please try again!");
        if (error.response && error.response.status === 401) {
          refreshaccesstoken.refreshaccesstoken();
        }
      });
  }

  // Dropdown component
  const DropdownMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ marginLeft: "10px" }}>
        <button
          type="button"
          className="btn dropdown-toggle p-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/128/3135/3135715.png"
            alt="profile"
            style={{ width: "35px", height: "35px" }}
          />
        </button>
        {isOpen && (
          <ul className="dropdown-menu show" style={{ minWidth: "180px" }}>
            <li className="dropdown-item">Coin</li>
            <li className="dropdown-item">
              <Link to="/changeprofile">Data Uses</Link>
            </li>
            <li className="dropdown-item">
              <Link to="/changePass">Change Password</Link>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li className="dropdown-item">
              <button
                onClick={logout}
                className="btn btn-primary border-0 w-100"
              >
                <i className="fas fa-sign-out-alt"></i> Log Out
              </button>
            </li>
          </ul>
        )}
      </div>
    );
  };


  const SocialIcons = () => (
    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <a className="btn btn-sm-square bg-white text-primary" href="https://www.facebook.com/">
        <i className="fab fa-facebook-f"></i>
      </a>
      <a className="btn btn-sm-square bg-white text-primary" href="https://x.com/">
        <i className="fab fa-twitter"></i>
      </a>
      <a className="btn btn-sm-square bg-white text-primary" href="https://in.linkedin.com/">
        <i className="fab fa-linkedin-in"></i>
      </a>
      <a className="btn btn-sm-square bg-white text-primary" href="https://www.instagram.com/">
        <i className="fab fa-instagram"></i>
      </a>
    </div>
  );


  useEffect(() => {
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");

    if (!token) {

      setTopbar(
        <div className="container-fluid bg-light" style={{ padding: "5px 0" }}>
          <div className="row gx-0 d-none d-lg-flex">
            <div className="col-lg-7 px-5 text-start">
              <small className="me-3">
                <i className="fa fa-map-marker-alt text-primary me-1"></i>
                Abhay Prashal, Indore, India
              </small>
              <small>
                <i className="far fa-clock text-primary me-1"></i>
                Mon - Fri : 09.00 AM - 09.00 PM
              </small>
            </div>
            <div className="col-lg-5 px-5 text-end d-flex justify-content-end align-items-center">
              <small className="me-3">
                <i className="fa fa-phone-alt text-primary me-1"></i> +91 70707 34326
              </small>
              <SocialIcons />
            </div>
          </div>
        </div>
      );
    } else {

      setTopbar(
        <div className="container-fluid bg-light" style={{ padding: "5px 0" }}>
          <div className="row gx-0 d-none d-lg-flex">
            <div className="col-lg-6 px-5 text-start">
              <small className="me-3">
                <i className="fa fa-map-marker-alt text-primary me-1"></i> 123 Street, New York, USA
              </small>
              <small>
                <i className="far fa-clock text-primary me-1"></i>
                Mon - Fri : 09.00 AM - 09.00 PM
              </small>
            </div>
            <div className="col-lg-6 px-5 text-end d-flex justify-content-end align-items-center">
              <small className="me-3">
                <i className="fa fa-phone-alt text-primary me-1"></i> +012 345 6789
              </small>
              <SocialIcons />
              <DropdownMenu />
            </div>
          </div>
        </div>
      );
    }
  }, [isLogin]);

  return <>{topbar}</>;
}

export default Topbar;
