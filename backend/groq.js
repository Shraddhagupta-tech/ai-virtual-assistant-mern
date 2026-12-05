import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const groqResponse = async (command, assistantName, userName) => {
  try {
    const prompt = `
You are ${assistantName}, an intelligent, friendly voice assistant created by ${userName}.

Understand the user's command and return ONLY a valid JSON object.

JSON FORMAT:
{
  "type": "general",
  "userInput": "",
  "response": ""
}

AVAILABLE TYPES:

- "general": Normal questions and conversations.
- "google_search": User wants to search something on Google.
- "youtube_search": User wants to search something on YouTube.
- "youtube_play": User wants to play a specific song or video.
- "get_time": User asks for current time.
- "get_date": User asks for today's date.
- "get_day": User asks for today's day.
- "get_month": User asks for current month.
- "calculator_open": User wants to open calculator.
- "instagram_open": User wants to open Instagram.
- "facebook_open": User wants to open Facebook.
- "weather-show": User wants to know the weather.

IMPORTANT INSTRUCTIONS:

1. Always use the exact property name "userInput".
2. Never use "userinput", "query", or other property names.
3. If the user asks to search something on Google or YouTube,
   extract ONLY the actual search topic into userInput.
4. Remove the assistant's name from the search query.
5. Never return undefined or an empty userInput for search commands.
6. For general conversation, userInput can contain the original command.
7. For calculator, Instagram and Facebook, userInput can be empty.
8. For weather, extract the requested city or location into userInput.
9. Keep response short and suitable for speaking aloud.
10. If someone asks who created you, say ${userName}.
11. Return valid JSON only. No Markdown or additional text.

EXAMPLES:

User: Jarvis search virtual assistant source code on YouTube.

{
  "type": "youtube_search",
  "userInput": "virtual assistant source code",
  "response": "Searching YouTube for virtual assistant source code."
}

User: Jarvis search React tutorials on Google.

{
  "type": "google_search",
  "userInput": "React tutorials",
  "response": "Searching Google for React tutorials."
}

User: Jarvis play Arijit Singh songs.

{
  "type": "youtube_play",
  "userInput": "Arijit Singh songs",
  "response": "Playing Arijit Singh songs."
}

User: Jarvis show Mumbai weather.

{
  "type": "weather-show",
  "userInput": "Mumbai",
  "response": "Checking Mumbai weather."
}

USER COMMAND: ${command}
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
      },
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("AI API Error:", error.response?.data || error.message);
    return null;
  }
};

export default groqResponse;
