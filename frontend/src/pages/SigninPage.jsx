import { useState } from "react";
import { Link } from "react-router-dom";
import { authStore } from "../store/authStore";

const SigninPage = () => {
  const [eMail, seteMail] = useState("");
  const [password, setPassword] = useState("");

  const { signIn } = authStore();

  const handleSubmit = (e) => {
    e.preventDefault();

    signIn({ eMail, password });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full p-8 rounded-lg shadow-md border-2 border-amber-200 space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="font-bold">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={eMail}
              className="relative block w-full rounded-md px-2 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm bg-gray-100"
              placeholder="Email address"
              onChange={(e) => seteMail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="font-bold">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              className="relative block w-full rounded-md px-2 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm bg-gray-100"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full relative flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-200"
            >
              Sign In
            </button>
          </div>
          <p className="text-sm text-gray-600 text-center">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SigninPage;
