import React, { useContext, useEffect, useRef, useState } from "react";
import { userDataContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import aiImg from "../assets/ai.gif";
import userImg from "../assets/user.gif";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(userDataContext);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setUAiText] = useState("");
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;

  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  };

  const startRecognition = () => {
    try {
      recognitionRef.current?.start();
      setListening(true);
    } catch (error) {
      if (!error.message.includes("start")) {
        console.log("Recognition error:", error);
      }
    }
  };

  const speak = (text) => {
    const utterence = new SpeechSynthesisUtterance(text);
    utterence.lang = "hi-IN";
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find((v) => v.lang === "hi-IN");
    if (hindiVoice) {
      utterence.voice = hindiVoice;
    }

    isSpeakingRef.current = true;
    utterence.onend = () => {
      isSpeakingRef.current = false;
      // recognitionRef.current?.start();
      startRecognition();
    };
    synth.speak(utterence);
  };

  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    speak(response);

    if (type === "google-search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    if (type === "calculator-open") {
      window.open(`https://www.google.com/search?q=calculator`, "_blank");
    }

    if (type === "instagram-open") {
      window.open(`https://www.instagram.com/`, "_blank");
    }
    if (type === "facebook-open") {
      window.open(`https://www.facebook.com/`, "_blank");
    }
    if (type === "weather-show") {
      window.open(`https://www.google.com/search?q=weather`, "_blank");
    }

    if (type === "youtube-search" || type === "youtube-play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search-query=${query}`,
        "_blank"
      );
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognitionRef.current = recognition;
    const isRecognizingRef = { current: false };

    const safeRecognition = () => {
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        try {
          recognition.start();
          console.log("Recognition requested to start");
        } catch (err) {
          if (err.name !== "InvalidStateError") {
            console.error("Start error:", err);
          }
        }
      }
    };

    recognition.onstart = () => {
      // console.log("Recognition started");
      isRecognizingRef.current = true;
      setListening(true);
    };
    recognition.onend = () => {
      // console.log("Recognition ended");
      isRecognizingRef.current = false;
      setListening(false);
    };

    if (!isSpeakingRef.current) {
      setTimeout(() => {
        safeRecognition();
      }, 1000);
    }

    recognition.onerror = (event) => {
      console.warn("Recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);

      if (event.error !== "aborted" && !isSpeakingRef.current) {
        setTimeout(() => {
          safeRecognition();
        }, 1000);
      }
    };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      // console.log("Transcript:", transcript);

      if (
        transcript.toLowerCase().includes(userData.assistantName.toLowerCase())
      ) {
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);
        const data = await getGeminiResponse(transcript);
        handleCommand(data);
      }
    };

    const fallback = setInterval(() => {
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        safeRecognition();
      }
    }, 10000);
    safeRecognition();
    return () => {
      recognition.stop();
      setListening(false);
      isRecognizingRef.current = false;
      clearInterval(fallback);
    };
  }, []);

  if (!userData) {
    return (
      <div className="w-full h-screen flex justify-center items-center bg-gradient-to-t from-black to-[#02023d]">
        <p className="text-white text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-gradient-to-t from-black to-[#02023d] flex flex-col justify-center items-center p-5 gap-[15px]">
      <button
        className="min-w-[150px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] mt-[30px] absolute top-[20px] right-[20px] cursor-pointer"
        onClick={handleLogOut}
      >
        LogOut
      </button>
      <button
        className="min-w-[150px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] mt-[30px] absolute top-[100px] right-[20px] px-[20px] py-[10px] cursor-pointer"
        onClick={() => navigate("/customize")}
      >
        Customize your Assistant
      </button>
      <div className="w-72 h-96 flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img
          src={userData.assistantImage}
          alt={userData.assistantName || "Assistant"}
          className="h-full w-full object-cover"
        />
      </div>
      <h1 className="text-white text-[18px] font-semibold">
        I'm {userData.assistantName}
      </h1>

      {!aiText && <img src={userImg} alt="ai" className="w-[200px]" />}
      {aiText && <img src={aiImg} alt="ai" className="w-[200px]" />}
    </div>
  );
}

export default Home;

// import React, { useContext, useEffect } from "react";
// import { userDataContext } from "../context/userContext";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// function Home() {
//   const { userData, serverUrl, setUserData, getGeminiResponse } =
//     useContext(userDataContext);
//   const navigate = useNavigate();

//   const handleLogOut = async () => {
//     try {
//       await axios.get(`${serverUrl}/api/auth/logout`, {
//         withCredentials: true,
//       });
//       setUserData(null);
//       navigate("/signin");
//     } catch (error) {
//       console.error(error);
//       setUserData(null);
//     }
//   };

//   // Speak out loud
//   const speak = (text) => {
//     if (!text) return;
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.lang = "en-US";
//     window.speechSynthesis.speak(utterance);
//   };

//   // Handle AI response
//   const handleCommand = (data) => {
//     const { type, userInput, response } = data;
//     speak(response);

//     switch (type) {
//       case "google-search":
//         window.open(
//           `https://www.google.com/search?q=${encodeURIComponent(userInput)}`,
//           "_blank"
//         );
//         break;

//       case "youtube-search":
//       case "youtube-play":
//         window.open(
//           `https://www.youtube.com/results?search_query=${encodeURIComponent(
//             userInput
//           )}`,
//           "_blank"
//         );
//         break;

//       case "calculator-open":
//         window.open(`https://www.google.com/search?q=calculator`, "_blank");
//         break;

//       case "instagram-open":
//         window.open("https://www.instagram.com/", "_blank");
//         break;

//       case "facebook-open":
//         window.open("https://www.facebook.com/", "_blank");
//         break;

//       case "weather-show":
//         window.open("https://www.google.com/search?q=weather", "_blank");
//         break;

//       case "get-time":
//         speak(`The time is ${new Date().toLocaleTimeString()}`);
//         break;

//       case "get-date":
//         speak(`Today's date is ${new Date().toLocaleDateString()}`);
//         break;

//       case "get-day":
//         speak(
//           `Today is ${new Date().toLocaleDateString("en-US", {
//             weekday: "long",
//           })}`
//         );
//         break;

//       case "get-month":
//         speak(
//           `The month is ${new Date().toLocaleDateString("en-US", {
//             month: "long",
//           })}`
//         );
//         break;

//       case "year":
//         speak(`The year is ${new Date().getFullYear()}`);
//         break;

//       default:
//         console.log("General or unknown type:", data);
//         break;
//     }
//   };

//   useEffect(() => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       alert("Speech recognition not supported in this browser.");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.continuous = true;
//     recognition.lang = "en-US";

//     recognition.onresult = async (event) => {
//       const transcript =
//         event.results[event.results.length - 1][0].transcript.trim();
//       console.log("Transcript:", transcript);

//       // Trigger only if assistant name is mentioned
//       if (
//         userData &&
//         transcript.toLowerCase().includes(userData.assistantName.toLowerCase())
//       ) {
//         try {
//           const data = await getGeminiResponse(transcript);
//           if (data) handleCommand(data);
//           else speak("Sorry, I am not responding.");
//         } catch (err) {
//           console.error(err);
//           speak("Something went wrong.");
//         }
//       }
//     };

//     recognition.start();
//     return () => recognition.stop();
//   }, [userData, getGeminiResponse]);

//   if (!userData) {
//     return (
//       <div className="w-full h-screen flex justify-center items-center bg-gradient-to-t from-black to-[#02023d]">
//         <p className="text-white text-lg">Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-screen bg-gradient-to-t from-black to-[#02023d] flex flex-col justify-center items-center p-5 gap-[15px]">
//       <button
//         className="min-w-[150px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] absolute top-[20px] right-[20px] cursor-pointer"
//         onClick={handleLogOut}
//       >
//         LogOut
//       </button>

//       <button
//         className="min-w-[150px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] absolute top-[100px] right-[20px] px-[20px] py-[10px] cursor-pointer"
//         onClick={() => navigate("/customize")}
//       >
//         Customize your Assistant
//       </button>

//       <div className="w-72 h-96 flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
//         <img
//           src={userData.assistantImage}
//           alt={userData.assistantName || "Assistant"}
//           className="h-full w-full object-cover"
//         />
//       </div>

//       <h1 className="text-white text-[18px] font-semibold">
//         I'm {userData.assistantName}
//       </h1>
//     </div>
//   );
// }

// export default Home;
