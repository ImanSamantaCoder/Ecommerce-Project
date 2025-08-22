"use client";
import React from "react";
import { useActionState } from "react";
import type { FormState } from "@/app/lib/definitions";

const Login = () => {
  const loginAction = async (
    state: FormState,
    formData: FormData
  ): Promise<FormState> => {
    const { login } = await import("../actions/auth");
    return login(state, formData);
  };

  const [state, formAction, pending] = useActionState(loginAction, { errors: {} });

  return (
    <div
      className="container-fluid"
      style={{ backgroundColor: "black", height: "100vh" }}
    >
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ width: "100%", height: "100vh" }}
      >
        <form
          action={formAction}
          className="p-5 rounded-3 login-form"
          style={{ background: "linear-gradient(to right, violet, black)" }}
        >
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input id="email" name="email" className="form-control" type="email" />
            {state?.errors?.email && <p className="text-danger">{state.errors.email}</p>}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input id="password" name="password" type="password" className="form-control" />
            {state?.errors?.password && (
              <ul className="text-danger">
                {state.errors.password.map((err: string) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="role" className="form-label">
              Role
            </label>
            <input id="role" name="role" type="text" className="form-control" />
            {state?.errors?.role && (
              <ul className="text-danger">
                {state.errors.role.map((err: string) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}
          </div>

          <button disabled={pending} type="submit" className="btn btn-light w-100">
            {pending ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
