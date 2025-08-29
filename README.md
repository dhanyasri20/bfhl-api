# 🚀 BFHL API

This is a REST API built for the **BFHL Assignment**. It accepts an array of strings (numbers, alphabets, special characters) and returns processed results such as separated arrays, sum, and concatenated string logic.

---

## 📌 Features
- Accepts input array via `POST /bfhl`
- Returns:
  - ✅ Status (`is_success`)
  - 👤 User ID (`full_name_ddmmyyyy`)
  - 📧 Email ID
  - 🎓 College Roll Number
  - 🔢 Even numbers
  - 🔢 Odd numbers
  - 🔠 Alphabets (converted to **uppercase**)
  - 🔣 Special characters
  - ➕ Sum of all numbers (as **string**)
  - 🔗 Concatenated alphabets in **reverse order, alternating caps**

---

## 🛠️ Tech Stack
- **Node.js**
- **Express.js**
- Hosted on **Railway**

---

## 📍 API Endpoint
**POST**  
`https://bfhl-api-production-5947.up.railway.app/bfhl`

---

## 📩 Request Format
```json
{
  "data": ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]
}
