const express = require('express');
const app = express();
app.use(express.json());

const FULL_NAME = process.env.FULL_NAME || 'john doe';
const DOB = process.env.DOB || '17091999';
const EMAIL = process.env.EMAIL || 'john@xyz.com';
const ROLL_NUMBER = process.env.ROLL_NUMBER || 'ABCD123';

const user_id = `${FULL_NAME.toLowerCase().replace(/\s+/g, '_')}_${DOB}`;

app.post('/bfhl', (req, res) => {
  const data = Array.isArray(req.body.data) ? req.body.data : [];
  let odd = [], even = [], alpha = [], special = [], sum = 0, alphaChars = [];

  data.forEach(item => {
    item = String(item);

    // Collect letters for concat_string
    const letters = item.match(/[A-Za-z]/g);
    if (letters) alphaChars.push(...letters);

    // Numbers
    if (/^-?\d+$/.test(item)) {
      const num = parseInt(item);
      sum += num;
      if (num % 2 === 0) even.push(item);
      else odd.push(item);
    }
    // Alphabets
    else if (/^[A-Za-z]+$/.test(item)) {
      alpha.push(item.toUpperCase());
    }
    // Specials
    else {
      const specials = item.match(/[^A-Za-z0-9]/g);
      if (specials) special.push(...specials);
    }
  });

  // Build concat string (reverse + alternating caps)
  const concat = alphaChars.reverse().map((ch, i) =>
    i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()
  ).join('');

  res.json({
    is_success: true,
    user_id,
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers: odd,
    even_numbers: even,
    alphabets: alpha,
    special_characters: special,
    sum: String(sum),
    concat_string: concat
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
