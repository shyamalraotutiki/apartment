
import kcrimg from '../img/KCR-img.png';

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate(); // redirect hook

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // For now accept any login (you can add API later)
    if (email && password) {
      // Save a simple user object to localStorage so dashboard/logout can read it
      const user = { name: email.split("@")[0], email };
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login Successful!");

      // Redirect to dashboard
      navigate("/dashboard");
    }
  }

  return (
    <div className="main">
    <div className="contentwrap">
      <div className="container">
        <div className="row justify-content-center"> 
          <div className="col-md-6 col-lg-12">
            <div className="mt150">
              <div className="frobg">
            <div className="kcrimg">              
          <img src={kcrimg}/>
          </div>
                <div className="webname">
                  <div className="hometitle">
                  <h1>kcr kollur double bedroom</h1>
                </div>
                </div>
                 <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control inputs"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input 
                      type="password" 
                      className="form-control inputs boxshadow-sm"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button className="btn btn-primary w-100">Login</button>

                  <p className="text-center mt-3">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                  </p>
                </form>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
