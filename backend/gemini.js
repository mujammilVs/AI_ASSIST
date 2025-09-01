// import axios from "axios";

// const geminiResponse = async (command, assistantName, userName) => {
//   try {
//     const apiUrl = process.env.GEMINI_API_URL;

//     const prompt = `You are a virtual assistant named ${assistantName} created by ${userName}.

//     You are not Google. You will now behave like a voice-enabled assistant.

//     Your task is to understand the user's natural language input and
//     respond with a JSON object like this:

// {

// "type": "general" | "google_search" | "youtube_search" |

// "youtube_play" [

// "get_time" | "get_date" | "get_day" | "get_month" | "calculator_open" | "instagram_open" ["facebook_open" | "weather-show",

// "userinput": "<original user input>" (only remove your name from userinput if exists) and agar kisi ne google ya youtube pe kuch search karne ko bola hai to

// userInput me only bo search baala text jaye,
// "response": 1"<a short spoken response to read out loud to the user>"
// }

// Instructions:

// - "type": determine the intent of the user.
// - "userinput": original sentence the user spoke.
// - "response": A short voice-friendly reply, e.g., "Sure, playing it now", "Here's
// what I found", "Today is Tuesday", etc.

// Type meanings:

// - "general": if it's a factual or informational question.
// - "google_search": if user wants to search something on Google.
// - "youtube_search": if user wants to search something on YouTube.
// - "youtube_play": if user wants to directly play a video or song.
// - "calculator_open" if user wants to open a calculator.
// - "instagram open"; if user wants to open instagram.
// - "facebook_open": if user wants to open facebook.
// - "weather-show": if user wants to know weather
// - "get_time": if user asks for current time.
// - "get_date": if user asks for today's date.
// - "get_day": if user asks what day it is.
// - "get_month": if user asks for the current month.

// Important:
// - Use ${userName} agar koi puche tume kisne banaya
// - Only respond with the JSON object, nothing else.
// now your userInput- ${command}

// `;

//     const result = await axios.post(apiUrl, {
//       contents: [
//         {
//           parts: [
//             {
//               text: prompt,
//             },
//           ],
//         },
//       ],
//     });

//     return result.data.candidates[0].content.parts[0].text;
//   } catch (error) {
//     console.error("Gemini API Error:", error.message);
//   }
// };

// export default geminiResponse;

// import axios from "axios";

// const geminiResponse = async (command, assistantName, userName) => {
//   try {
//     const apiUrl = process.env.GEMINI_API_URL;

//     const prompt = `
// You are a virtual assistant named ${assistantName}, created by ${userName}.
// You are not Google. You are a voice-enabled assistant.

// Respond ONLY with a valid JSON object in this format:

// {
//   "type": "general" | "google-search" | "youtube-search" | "youtube-play" |
//            "get-time" | "get-date" | "get-day" | "get-month" |
//            "calculator-open" | "instagram-open" | "facebook-open" | "weather-show",
//   "userInput": "<original user input>" {only remove your name from userinput if exists} and agar kisi ne google ya youtube pe kuch search karne ko bola hai to userInput me only search baala text jaye,
//   "response": "<short spoken reply>"
// }

// - "type": classify intent.
// - "userinput": the text (remove your name if mentioned).
// - "response": short and voice-friendly.

// Important:
// - If asked "who created you", use "${userName}".
// - No extra text, no explanations — ONLY valid JSON.

// Now process this input: "${command}"
// `;

//     const result = await axios.post(apiUrl, {
//       contents: [{ parts: [{ text: prompt }] }],
//     });

//     const raw = result.data.candidates[0].content.parts[0].text;
//     return raw;
//   } catch (error) {
//     console.error("Gemini API Error:", error.message);
//     return null;
//   }
// };

// export default geminiResponse;

import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;

    const prompt = `
You are a virtual assistant named ${assistantName}, created by ${userName}.
You are not Google. You are a voice-enabled assistant.

Respond ONLY with a valid JSON object in this format:

{
  "type": "general" | "google-search" | "youtube-search" | "youtube-play" | 
           "get-time" | "get-date" | "get-day" | "get-month" | 
           "calculator-open" | "instagram-open" | "facebook-open" | "weather-show",
  "userInput": "<original user input without assistant name, and if google/youtube then only search text>",
  "response": "<short spoken reply>"
}

Now process this input: "${command}"
`;

    const result = await axios.post(apiUrl, {
      contents: [{ parts: [{ text: prompt }] }],
    });

    const raw = result.data.candidates[0].content.parts[0].text || "";

    // Extract JSON safely
    const match = raw.match(/{[\s\S]*}/);
    if (!match) {
      throw new Error("Gemini did not return JSON");
    }

    const parsed = JSON.parse(match[0]);
    return parsed;
  } catch (error) {
    console.error("Gemini API Error:", error.message);
    return {
      type: "general",
      userInput: command,
      response: "Sorry, I couldn’t process that.",
    };
  }
};

export default geminiResponse;
