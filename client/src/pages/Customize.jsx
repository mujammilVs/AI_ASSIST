// import React, { useContext, useRef } from "react";
// import Card from "../components/Card";
// import image1 from "../assets/image1.png";
// import image2 from "../assets/image2.jpg";
// import image3 from "../assets/image4.png";
// import image4 from "../assets/image5.png";
// import image5 from "../assets/image6.jpeg";
// import image6 from "../assets/image7.jpeg";
// import image7 from "../assets/authBg.png";
// import { RiArrowGoBackLine, RiImageAddLine } from "react-icons/ri";
// import { userDataContext } from "../context/userContext";
// import { useNavigate } from "react-router-dom";

// function Customize() {
//   const {
//     serverUrl,
//     userData,
//     setUserData,
//     backendImage,
//     setBackendImage,
//     frontendImage,
//     setFrontendImage,
//     selectedImage,
//     setSelectedImage,
//   } = useContext(userDataContext);
//   const navigate = useNavigate();
//   const inputImage = useRef();

//   const handleImage = (e) => {
//     const file = e.target.files[0];
//     setBackendImage(file);
//     setFrontendImage(URL.createObjectURL(file));
//   };
//   return (
//     <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#020247e5] flex justify-center items-center flex-col p-[20px] gap-[20px]">
//        <RiArrowGoBackLine
//         className="absolute cursor-pointer top-5 left-5 text-white w-6 h-6 sm:w-7 sm:h-7"
//         onClick={() => navigate("/")}
//       />
//       <h1 className="text-white text-2xl sm:text-3xl md:text-4xl mb-6 text-center px-4">
//         Select your <span className="text-blue-200">Assistant Image</span>
//       </h1>
//       <div className="w-full max-w-[900px] flex justify-center items-center flex-wrap gap-[15px]">
//         <Card image={image1} />
//         <Card image={image2} />
//         <Card image={image3} />
//         <Card image={image4} />
//         <Card image={image5} />
//         <Card image={image6} />
//         <Card image={image7} />
//         <div
//           className={`w-[70px] h-[140px] lg-w-[150px] lg-h-[250px] bg-[#030326] border-2 border-[#0000ff66] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white flex items-center justify-center  ${
//             selectedImage == "input"
//               ? "border-4 border-white shadow-2xl shadow-blue-950"
//               : null
//           }`}
//           onClick={() => {
//             inputImage.current.click();
//             setSelectedImage("input");
//           }}
//         >
//           {!frontendImage && (
//             <RiImageAddLine className="text-white w-[25px] h-[25px]" />
//           )}
//           {frontendImage && (
//             <img src={frontendImage} className="h-full object-cover" />
//           )}
//         </div>

//         <input
//           type="file"
//           accept="image/*"
//           ref={inputImage}
//           hidden
//           onChange={handleImage}
//         />
//       </div>
//       {selectedImage && (
//         <button
//           className="min-w-[150px]  h-[60px] bg-white rounded-full text-black font-semibold text-[19px] mt-[30px] cursor-pointer"
//           onClick={() => navigate("/customize2")}
//         >
//           Next
//         </button>
//       )}
//     </div>
//   );
// }

// export default Customize;

import React, { useContext, useRef } from "react";
import Card from "../components/Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image4.png";
import image4 from "../assets/image5.png";
import image5 from "../assets/image6.jpeg";
import image6 from "../assets/image7.jpeg";
import image7 from "../assets/authBg.png";
import { RiArrowGoBackLine, RiImageAddLine } from "react-icons/ri";
import { userDataContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";

function Customize() {
  const {
    serverUrl,
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
  } = useContext(userDataContext);
  const navigate = useNavigate();
  const inputImage = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-t from-black to-[#020247e5] flex flex-col items-center justify-center p-4 sm:p-6 md:p-10 gap-5 relative">
      {/* Back Button */}
      <RiArrowGoBackLine
        className="absolute cursor-pointer top-5 left-5 text-white w-6 h-6 sm:w-7 sm:h-7"
        onClick={() => navigate("/")}
      />

      {/* Heading */}
      <h1 className="text-white text-2xl sm:text-3xl md:text-4xl mb-6 text-center px-4">
        Select your <span className="text-blue-200">Assistant Image</span>
      </h1>

      {/* Images Grid */}
      <div className="w-full max-w-6xl flex justify-center items-center flex-wrap gap-4 sm:gap-6 md:gap-8">
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />

        {/* Upload Box */}
        <div
          className={`w-20 h-32 sm:w-28 sm:h-44 md:w-36 md:h-56 lg:w-40 lg:h-64 
          bg-[#030326] border-2 border-[#0000ff66] rounded-2xl overflow-hidden 
          hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white 
          flex items-center justify-center transition-all duration-300
          ${
            selectedImage === "input"
              ? "border-4 border-white shadow-2xl shadow-blue-950"
              : ""
          }`}
          onClick={() => {
            inputImage.current.click();
            setSelectedImage("input");
          }}
        >
          {!frontendImage && (
            <RiImageAddLine className="text-white w-6 h-6 sm:w-8 sm:h-8" />
          )}
          {frontendImage && (
            <img src={frontendImage} className="h-full w-full object-cover" />
          )}
        </div>

        {/* Hidden File Input */}
        <input
          type="file"
          accept="image/*"
          ref={inputImage}
          hidden
          onChange={handleImage}
        />
      </div>

      {/* Next Button */}
      {selectedImage && (
        <button
          className="min-w-[130px] sm:min-w-[150px] px-6 py-3 bg-white rounded-full text-black font-semibold text-base sm:text-lg md:text-xl mt-6 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/customize2")}
        >
          Next
        </button>
      )}
    </div>
  );
}

export default Customize;
