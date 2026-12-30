"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function LoginSection() {
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState<"employee" | "employer">("employee");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (authMode === "signup") {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      setFeedback(
        `Account details saved for ${fullName} (${userType}). Continue to Services to complete registration.`
      );
      return;
    }

    setFeedback(
      `Welcome back! You can access your full ${userType} dashboard on the Services page.`
    );
  };

  return (
    <section className="py-12 md:py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Left side - Light, clean, professional visual replacing the Skill Assessment Library image */}
          <div className="w-full md:w-1/2 relative bg-[#eef6ff] min-h-[320px] md:min-h-[480px]">
            <Image
              src="/images/homepage/login-side-light.jpg"
              alt="Professional reviewing verified skill assessment analytics"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right side - Sign In & Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              {/* Toggle Tabs */}
              <div className="grid grid-cols-2 bg-[#042578] rounded-lg p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signin");
                    setError(null);
                    setFeedback(null);
                  }}
                  className={`py-2 text-sm font-semibold rounded-md transition-colors ${
                    authMode === "signin"
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signup");
                    setError(null);
                    setFeedback(null);
                  }}
                  className={`py-2 text-sm font-semibold rounded-md transition-colors ${
                    authMode === "signup"
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-5">
                {authMode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {authMode === "signup" && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setUserType("employee")}
                        className={`py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                          userType === "employee"
                            ? "bg-white text-[#00418d] border-white"
                            : "bg-transparent text-white border-white/40 hover:border-white"
                        }`}
                      >
                        Employee
                      </button>
                      <button
                        type="button"
                        onClick={() => setUserType("employer")}
                        className={`py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                          userType === "employer"
                            ? "bg-white text-[#00418d] border-white"
                            : "bg-transparent text-white border-white/40 hover:border-white"
                        }`}
                      >
                        Employer
                      </button>
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                {authMode === "signup" && (
                  <div>
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    />
                  </div>
                )}

                {authMode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <Link
                      href="/services?mode=signin"
                      className="text-white hover:underline"
                    >
                      Forget Password?
                    </Link>
                  </div>
                )}

                {error && (
                  <p className="text-xs bg-red-500/20 border border-red-300 text-red-100 rounded-md px-3 py-2">
                    {error}
                  </p>
                )}

                {feedback && (
                  <div className="text-xs bg-green-500/20 border border-green-300 text-green-50 rounded-md px-3 py-2">
                    <p>{feedback}</p>
                    <Link
                      href={
                        authMode === "signup"
                          ? `/services?mode=signup&type=${userType}`
                          : "/services?mode=signin"
                      }
                      className="underline font-semibold inline-block mt-1"
                    >
                      Open Services Portal →
                    </Link>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-[#e03250] transition-all shadow-sm"
                >
                  {authMode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-center text-sm text-white/90 pt-1">
                  {authMode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signup");
                          setError(null);
                          setFeedback(null);
                        }}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signin");
                          setError(null);
                          setFeedback(null);
                        }}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>

                <div className="text-center text-white pt-1">
                  <p className="mb-2 text-xs text-white/80">— Or Login with —</p>
                  <div className="flex justify-center space-x-4">
                    <Link
                      href="/services?mode=signin"
                      aria-label="Sign in with Google"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                          fill="white"
                        />
                        <path
                          d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z"
                          fill="#DB4437"
                        />
                      </svg>
                    </Link>
                    <Link
                      href="/services?mode=signin"
                      aria-label="Sign in with Apple"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
