import React, { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { signup } from "../lib/api.js";
const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const queryClient = useQueryClient();
  const {mutate:signupMutation,isPending,error}=useMutation({
    mutationKey:["signup"],
    mutationFn:signup,
    onSuccess:()=>queryClient.invalidateQueries({queryKey:["authUser"]})
  })
  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData)
  };
  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
        {/*SignUp form -left side */}
        <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col">
          <div className="mb-4 flex items-center justify-start gap-2 pl-2">
            <ShipWheelIcon className="size-9 text-primary"></ShipWheelIcon>
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              RealSight
            </span>
          </div>

          {/*Error message if any */}
          {error&&
            <div className="alert alert-error mb-4"> 
              <span>
                  {error.response?.data?.message || "Something went wrong"}
              </span>
            </div>
          }
          <div className="w-full">
            <form onSubmit={handleSignup}>
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold">Create an Account</h2>
                  <p className="text-sm opacity-70">
                    Join RealSight and start having safe, private video calls.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text">Full Name :</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Jhon Doe"
                      className="input rounded-xl bg-transparent border border-gray-300 focus:border-gray-300 focus:outline-none focus:ring-0"
                      value={signupData.fullName}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text">Email :</span>
                    </label>
                    <input
                      type="email"
                      placeholder="johdoe@gmail.com"
                      className="input rounded-xl bg-transparent border border-gray-300 focus:border-gray-300 focus:outline-none focus:ring-0"
                      value={signupData.email}
                      onChange={(e) =>
                        setSignupData({ ...signupData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text">Password :</span>
                    </label>
                    <input
                      type="text"
                      placeholder="*********"
                      className="input rounded-xl bg-transparent border border-gray-300 focus:border-gray-300 focus:outline-none focus:ring-0"
                      value={signupData.password}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                    <p className="text-xs opacity-70 mt-1">
                      Password must be at least 6 characters long
                    </p>
                  </div>

                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        required
                      />
                      <span className="text-xs leading-tight">
                        I agree to the{" "}
                        <span className="text-primary hover:underline">
                          terms of service
                        </span>{" "}
                        and{" "}
                        <span className="text-primary hover:underline">
                          privacy policy
                        </span>
                      </span>
                    </label>
                  </div>
                </div>
                <button className="btn btn-primary w-full" type="submit">
                  {isPending?(<>
                    <span className="loading loading-spinner loding-xs"></span>Loading...
                  </>):(<>
                    "Create Account"
                  </>)}
                </button>   
                <div className="text-center mt-4">
                  <p className="text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary hover:underline">
                      Login
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* SignUp -right side */}
        <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
            <div className="max-w-md">
              <div className="relative aspect-square max-w-sm mx-auto">
                <img src="/Video call-pana.png" alt="" />
              </div>

              <div className="text-center  space-y-3 mt-6">
                <h2 className="text-xl font-semibold">Connect with people without fear</h2>
                <p className="opacity-70">
                  No fear of DeepFake
                </p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
