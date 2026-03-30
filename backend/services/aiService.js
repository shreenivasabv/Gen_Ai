const ollama = require("ollama");

async function generateSummary(text) {
  try {
    const response = await ollama.chat({
      model: "llama3", 
      messages: [
        {
          role: "user",
          content: `Summarize this research paper: ${text}`,
        },
      ],
    });

    return response.message.content;
  } catch (error) {
    console.error("Ollama Error:", error);
    throw error;
  }
}

module.exports = { generateSummary };