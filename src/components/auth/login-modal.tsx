"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function LoginModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleClose() {
    setIsOpen(false);
    setUsername("");
    setPassword("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // authentication logic goes here
  }

  return (
    <>
      <button className="button button-primary" onClick={() => setIsOpen(true)}>
        Sign in
      </button>

      <dialog ref={dialogRef} className="login-dialog" onClose={handleClose}>
        <button
          aria-label="Close"
          className="login-dialog-close"
          onClick={() => setIsOpen(false)}
          type="button"
        >
          ✕
        </button>

        <div className="login-dialog-header">
          <h2 className="login-dialog-title">Welcome back</h2>
          <p className="login-dialog-subtitle">Sign in to your account to continue.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="login-username">
              Username
            </label>
            <input
              autoComplete="username"
              className="input"
              id="login-username"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              type="text"
              value={username}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="login-password">
              Password
            </label>
            <input
              autoComplete="current-password"
              className="input"
              id="login-password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              type="password"
              value={password}
            />
          </div>

          <button className="button button-primary login-submit" type="submit">
            Log in
          </button>

          <p className="login-register-prompt">
            Don&apos;t have an account?{" "}
            <Link className="login-register-link" href="/register">
              Register
            </Link>
          </p>
        </form>
      </dialog>
    </>
  );
}
