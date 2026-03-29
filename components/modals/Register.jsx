"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useContextElement } from "@/context/Context";

export default function Register() {
  const { registerStrapi } = useContextElement();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isWholesale, setIsWholesale] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // We use email as username for Strapi local auth usually
    const username = email;
    const fullName = `${firstName} ${lastName}`;

    const result = await registerStrapi(email, password, username, fullName);
    setLoading(false);

    if (result.success) {
      // Success feedback or redirect
      const closeBtn = document.querySelector("#register .icon-close-popup");
      if (closeBtn) closeBtn.click();
      
      // If wholesale was requested, maybe show a message
      if (isWholesale) {
        alert("Votre demande de compte professionnel a été envoyée. Un administrateur l'activera prochainement.");
      }
    } else {
      setError(result.error);
    }
  };

  return (
    <div
      className="modal modalCentered fade form-sign-in modal-part-content"
      id="register"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="header">
            <div className="demo-title">Register</div>
            <span
              className="icon-close icon-close-popup"
              data-bs-dismiss="modal"
            />
          </div>
          <div className="tf-login-form">
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="alert alert-danger p-2 mb-3" style={{ fontSize: '14px' }}>
                  {error}
                </div>
              )}
              <div className="tf-field style-1">
                <input
                  className="tf-field-input tf-input"
                  placeholder=" "
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <label className="tf-field-label">First name</label>
              </div>
              <div className="tf-field style-1">
                <input
                  className="tf-field-input tf-input"
                  placeholder=" "
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                <label className="tf-field-label">Last name</label>
              </div>
              <div className="tf-field style-1">
                <input
                  className="tf-field-input tf-input"
                  placeholder=" "
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <label className="tf-field-label">Email *</label>
              </div>
              <div className="tf-field style-1">
                <input
                  className="tf-field-input tf-input"
                  placeholder=" "
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <label className="tf-field-label">Password *</label>
              </div>

              <div className="form-group mb-4">
                <div className="form-check">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id="wholesaleCheck"
                    checked={isWholesale}
                    onChange={(e) => setIsWholesale(e.target.checked)}
                  />
                  <label className="form-check-label ms-2" htmlFor="wholesaleCheck">
                    Demander un compte Professionnel (Grossiste)
                  </label>
                </div>
                <small className="text-muted d-block mt-1">
                  Les comptes professionnels nécessitent une validation manuelle par l'administrateur.
                </small>
              </div>

              <div className="bottom">
                <div className="w-100">
                  <button
                    type="submit"
                    disabled={loading}
                    className="tf-btn btn-fill animate-hover-btn radius-3 w-100 justify-content-center"
                  >
                    <span>{loading ? "Chargement..." : "Register"}</span>
                  </button>
                </div>
                <div className="w-100">
                  <a
                    href="#login"
                    data-bs-toggle="modal"
                    className="btn-link fw-6 w-100 link"
                  >
                    Already have an account? Log in here
                    <i className="icon icon-arrow1-top-left" />
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
