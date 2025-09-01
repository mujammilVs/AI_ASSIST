import React, { useContext, useState } from "react";
import bgimage from "../assets/authBg.png";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/userContext";
import axios from "axios";

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, userData, setUserData } = useContext(userDataContext);

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      setUserData(result.data);
      setLoading(false);
      navigate("/");
    } catch (error) {
      setUserData(null);
      console.log(error);
      setLoading(false);
      setError(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="w-full h-[100vh] bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      <form
        className="w-[90%] h-[600px] max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] p-[20px]"
        onSubmit={handleLogin}
      >
        <h1 className="text-white text-[30px] font-semibold mb-[30px]">
          Login to <span className="text-blue-400">virtual Assistance</span>
        </h1>

        <input
          type="email"
          placeholder=" Email"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <div className="relative w-full h-[60px] border-2 border-white bg-transparent text-white placeholder-gray-300 rounded-full text-[18px] cursor-pointer">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password"
            className="w-full h-full rounded-full outline-none placeholder-gray-300 px-[20px] py-[10px] "
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          {!showPassword && (
            <IoEye
              className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-white"
              onClick={() => setShowPassword(true)}
            />
          )}
          {showPassword && (
            <IoEyeOff
              className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-white"
              onClick={() => setShowPassword(false)}
            />
          )}
        </div>
        {error.length > 0 && (
          <p className="text-red-600 text-[17px]">*{error}</p>
        )}
        <button
          className="min-w-[150px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] mt-[30px]"
          disabled={loading}
        >
          {loading ? "loading..." : "LOGIN"}
        </button>
        <p
          className="text-white text-[18px] cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          want to create a new account ?
          <span className="text-blue-400">Register</span>
        </p>
      </form>
    </div>
  );
}

export default SignIn;
