const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const FULL_NAME = "pranjul_bajpai"; // your name (lowercase, underscores)
const DOB = "01012000";             // replace with your dob in ddmmyyyy
const EMAIL = "your_email@xyz.com"; // your email
const ROLL_NO = "VIT1234";          // your roll number

// POST /bfhl route
app.post("/bfhl", (req, res) => {
  try {
    const inputArray = req.body.data;
    if (!Array.isArray(inputArray)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    let evenNumbers = [];
    let oddNumbers = [];
    let alphabets = [];
    let specialChars = [];
    let sum = 0;

    inputArray.forEach(item => {
      if (!isNaN(item)) {
        let num = parseInt(item);
        sum += num;
        if (num % 2 === 0) {
          evenNumbers.push(item.toString());
        } else {
          oddNumbers.push(item.toString());
        }
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        specialChars.push(item);
      }
    });

    let concatString = alphabets.join("").split("").reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    res.json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NO,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(),
      concat_string: concatString
    });

  } catch (error) {
    res.status(500).json({ is_success: false, message: "Server error" });
  }
});

// Start server locally
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
