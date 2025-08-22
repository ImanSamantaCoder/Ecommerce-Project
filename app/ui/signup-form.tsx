"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/lib/definitions";

export default function SignupForm() {
  const signupAction = async (
    state: FormState,
    formData: FormData
  ): Promise<FormState> => {
    const { signup } = await import("../actions/auth");
    return signup(state, formData);
  };

  const [state, formAction, pending] = useActionState(signupAction, { errors: {} });

  return (
    <div
      className="container-fluid"
      style={{ backgroundColor: "black", height: "100vh" }}
    >
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ width: "100%", height: "100vh" }}
      >
        <form
          action={formAction}
          className="p-5 rounded-3 login-form"
          style={{ background: "linear-gradient(to right, violet, black)" }}
        >
          <h3 className="text-white text-center mb-4">Sign Up</h3>

          <div className="mb-3">
            <label htmlFor="name" className="form-label text-white">Name</label>
            <input id="name" name="name" className="form-control" />
            {state?.errors?.name && <p className="text-danger">{state.errors.name}</p>}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label text-white">Email</label>
            <input id="email" name="email" className="form-control" type="email" />
            {state?.errors?.email && <p className="text-danger">{state.errors.email}</p>}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label text-white">Password</label>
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
            <label htmlFor="role" className="form-label text-white">Role</label>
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
            {pending ? "Signing up..." : "Sign Up"}
          </button>
        </form>
        <p className="text-white">Existing customer?<a href="/login"  className="text-white">login</a></p>
      </div>
      
    </div>
  );
}
