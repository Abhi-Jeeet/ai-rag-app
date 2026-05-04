const express = require("express");
const axios = require("axios");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());

app.post("/chat", async(req, res)=>{
    try{
        const {message} = req.body;
        const response = await axios.post(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            model: "llama-3.1-8b-instant",
            messages: [{ role: "user", content: message }],
          },
          {
            headers: {
              Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
              "Content-Type": "application/json",
            },
          },
        );
        const reply = response.data.choices[0].message.content;
        res.json({reply});

    }
    catch (error){
        console.error('Upstream error:', error.response ? {status: error.response.status, data: error.response.data} : error.message);
        const status = error.response?.status || 500;
        const details = error.response?.data || error.message;
        res.status(status).json({error:"Something went wrong", details});
    }
})

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`);
})
