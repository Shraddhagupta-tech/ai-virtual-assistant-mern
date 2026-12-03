import { useContext, useEffect, useRef, useState } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import aiImg from "../assets/ai.gif";
import userImg from "../assets/user.gif";
import { FiMenu } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";

function Home() {
  const { userdata, serverUrl, setUserdata, getGroqResponse } =
    useContext(userDataContext);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const isRecognizingRef = useRef(false);
  const [ham, setHam] = useState(false);
  const synth = window.speechSynthesis;
  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserdata(null);
      navigate("/signin");
    } catch (error) {
      setUserdata(null);
      console.log(error);
    }
  };

  const startRecognition = () => {
    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognitionRef.current?.start();
        console.log("recognition requested to start");
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error("Recognition start error: ", error);
        }
      }
    }
  };
  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find((v) => v.lang === "hi-IN");
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }

    isSpeakingRef.current = true;
    utterance.onend = () => {
      setAiText("");
      isSpeakingRef.current = false;
      setTimeout(() => {
        startRecognition();
      }, 800);
    };
    synth.cancel();
    synth.speak(utterance);
  };
  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    speak(response);
    if (type === "google_search") {
      const query = encodeURIComponent(userInput.trim());
      console.log(query);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    } else if (type === "youtube_search") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
    } else if (type === "youtube_play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
    } else if (type === "calculator_open") {
      window.open("https://www.google.com/search?q=calculator", "_blank");
    } else if (type === "instagram_open") {
      window.open("https://www.instagram.com/", "_blank");
    } else if (type === "facebook_open") {
      window.open("https://www.facebook.com/", "_blank");
    } else if (type === "weather-show") {
      console.log("Weather condition executed");
      const query = encodeURIComponent(`weather ${userInput || "today"}`);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    console.error("Speech Recognition is not supported in this browser");
    return;
  }
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognitionRef.current = recognition;
    let isMounted = true;

    const startTimeout = setTimeout(() => {
      if (isMounted && !isSpeakingRef.current && !isRecognizingRef.current) {
        try {
          recognition.start();
          console.log("Recognition requested to start");
        } catch (error) {
          if (error.name !== "InvalidStateError") {
            console.log(error);
          }
        }
      }
    }, 1000);

    recognition.onstart = () => {
      console.log("recognition started");
      isRecognizingRef.current = true;
      setListening(true);
    };
    // recognition.onend = () => {
    //   console.log("recognition ended");
    //   isRecognizingRef.current = false;
    //   setListening(false);
    //   if (isMounted && !isSpeakingRef.current) {
    //     setTimeout(() => {
    //       if (isMounted) {
    //         try {
    //           recognition.start();
    //           console.log("recognition restarted");
    //         } catch (e) {
    //           if (e.name !== "InvalidStateError") {
    //             console.log(e);
    //           }
    //         }
    //       }
    //     }, 1000);
    //   }
    // };
    recognition.onend = () => {
      console.log("Recognition ended");

      isRecognizingRef.current = false;
      setListening(false);

      if (isMounted && !isSpeakingRef.current) {
        setTimeout(() => {
          if (isMounted) {
            startRecognition();
          }
        }, 1000);
      }
    };
    recognition.onerror = (e) => {
      console.warn("recognition warn error: ", e.error);
      isRecognizingRef.current = false;
      setListening(false);
      if (e.error !== "aborted" && isMounted && !isSpeakingRef.current) {
        setTimeout(() => {
          if (isMounted) {
            try {
              recognition.start();
              console.log("recognition started after error ");
            } catch (error) {
              if (e.name !== "InvalidStateError") {
                console.log(error);
              }
            }
          }
        }, 1000);
      }
    };
    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      console.log("heard: ", transcript);

      if (
        transcript.toLowerCase().includes(userdata.assistantName.toLowerCase())
      ) {
        setAiText("");
        setUserText(transcript);
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);
        const data = await getGroqResponse(transcript);
        console.log(data);
        handleCommand(data);
        setAiText(data.response);
        setUserText("");
      }
    };

    window.speechSynthesis.onvoiceschanged = () => {
      const greeting = new SpeechSynthesisUtterance(
        `Hello ${userdata.name}, what can I help you with?`,
      );
      greeting.lang = "hi-IN";
      window.speechSynthesis.speak(greeting);
    };

    return () => {
      isMounted = false;
      clearTimeout(startTimeout);
      recognition.stop();
      setListening(false);
      isRecognizingRef.current = false;
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-linear-to-t from-[black] to-[#030352] flex justify-center items-center flex-col gap-5 overflow-hidden">
      <FiMenu
        className="lg:hidden text-white absolute top-5 right-5 w-6.25 h-6.25 "
        onClick={() => {
          setHam(true);
        }}
      />
      <div
        className={`absolute lg:hidden top-0 w-full h-full bg-[#0000005d] backdrop-blur-lg p-5 flex flex-col-gap-5 items-start ${ham ? "translate-x-0" : "translate-x-full"} transition-transform`}
      >
        <RxCross1
          className="lg:hidden text-white absolute top-5 right-5 w-6.25 h-6.25 items-start"
          onClick={() => {
            setHam(false);
          }}
        />
        <button
          className="min-w-37.5 h-15  text-black font-semibold bg-white rounded-full text-[19px] cursor-pointer "
          onClick={handleLogOut}
        >
          Log Out
        </button>{" "}
        <button
          className="min-w-37.5 h-15  text-black font-semibold bg-white rounded-full text-[19px] cursor-pointer px-5 py-2.5"
          onClick={() => navigate("/customize")}
        >
          Cutomize your Assistant
        </button>
        <div className="w-full h-0.5 bg-gray-400"></div>
        <h1 className="text-white font-semibold text-[19px]">History</h1>
        {/* <div className="w-full h-[60%] overflow-auto flex flex-col">
  {userdata.history?userdata.history.map((his)=>(<span className="text-gray-200 text-[18px] truncate mt-5">{his}</span>))}
</div> */}
        <div className="w-full h-100  gap-5 overflow-auto flex flex-col">
          {userdata?.history?.length > 0 ? (
            userdata.history.map((his, index) => (
              <span
                key={index}
                className="text-gray-200 text-[18px] truncate mt-5"
              >
                {his}
              </span>
            ))
          ) : (
            <span className="text-gray-400 text-center mt-5">
              No history found
            </span>
          )}
        </div>
      </div>
      <button
        className="min-w-37.5 h-15 mt-7.5 text-black font-semibold  absolute hidden lg:block top-5 right-5 bg-white rounded-full text-[19px] cursor-pointer "
        onClick={handleLogOut}
      >
        Log Out
      </button>{" "}
      <button
        className="min-w-37.5 h-15 mt-7.5 text-black font-semibold absolute hidden lg:block top-21 right-5  bg-white rounded-full text-[19px] cursor-pointer px-5 py-2.5"
        onClick={() => navigate("/customize")}
      >
        Cutomize your Assistant
      </button>
      <div className="w-75 h-100 flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img
          src={userdata?.assistantImg}
          alt=""
          className="h-full object-cover"
        />
      </div>
      <h1 className="text-white text-[18px] font-semibold">
        I'm {userdata?.assistantName}
      </h1>
      {!aiText && <img src={userImg} alt="" className="w-50" />}
      {aiText && <img src={aiImg} alt="" className="w-50" />}
      <h1 className="text-white text-[18px] font-semibold text-wrap">
        {userText ? userText : aiText ? aiText : null}
      </h1>
    </div>
  );
}
export default Home;
