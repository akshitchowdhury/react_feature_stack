import React from 'react'
import Table from './Table'
    import { GoogleGenAI } from "@google/genai";
import { useEffect } from 'react'
const MasterComponent = () => {
  

  useEffect(() => {


const ai = new GoogleGenAI({apiKey: api_key});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "Explain how AI works in a few words",
  });

  console.log(response.text);
}

main();
    // Any initialization logic can go here
  }, []);
  return (
    <div>
        <Table/>
    </div>
  )
}

export default MasterComponent
