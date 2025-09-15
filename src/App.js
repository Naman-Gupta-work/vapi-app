import React from "react";
import Vapi from "@vapi-ai/web";
import { VAPI_KEY, VAPI_ASSISTANT_ID } from "./config.js"; 
// ^ Better to export them as named exports from config.js

// Initialize with your API key
const vapi = new Vapi(VAPI_KEY);

function App() {
  const startCall = async () => {
    try {
      await vapi.start(VAPI_ASSISTANT_ID); // ✅ correct method
      console.log("Call started");
    } catch (error) {
      console.error("Failed to start call:", error);
    }
  };

  const endCall = () => {
    try {
      vapi.stop(); // ✅ correct method
      console.log("Call ended");
    } catch (error) {
      console.error("Failed to end call:", error);
    }
  };

  return (
    <div>
      <h1>Voice AI Call Example</h1>
      <button onClick={startCall}>Start AI Call</button>
      <button onClick={endCall}>End Call</button>
    </div>
  );
}

export default App;
