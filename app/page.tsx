"use client"

import { useFormState } from "react-dom"
import { register } from "./actions/form"

const initialState = {
  success: false,
  message: "",
  errors: {},
}

export default function LoginCard() {
  const [state, action] = useFormState(register, initialState)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <form action={action} className="space-y-4">

        
          <div>
            <input
              name="name"
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors?.name && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors.name}
              </p>
            )}
          </div>
          <div>
            <input
              name="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors?.email && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors.email}
              </p>
            )}
          </div>

       
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors?.password && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

          {state.success && (
            <p className="text-center text-green-600 text-sm mt-3">
              {state.message}
            </p>
          )}
        </form>
        {
          !state.success && state.message && (
            <p className="text-center text-red-600 text-sm mt-3">
            {
              state.name === undefined &&
              state.email === undefined &&
              state.password === undefined &&
              state.message
            }
            <p>{state.message}</p>
            </p>
          )
        }

        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span className="text-blue-600 cursor-pointer">
            Sign up
          </span>
        </p>
      </div>
    </div>
  )
}
