const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Mock response banks — varied so it doesn't feel robotic
const GREETINGS = [
  "Hey there! Glad to have you in the session today. Let's dive in — walk me through your initial thoughts on this problem.",
  "Welcome! I'm excited to see how you approach this one. So, what's your first instinct here?",
  "Hi! Ready when you are. Tell me — how are you thinking about breaking this problem down?"
]

const FOLLOWUPS = [
  "Interesting approach! What would the time complexity of that be?",
  "Okay, I see where you're going. But what happens with an edge case like an empty input or a single element?",
  "That works, but is it the most optimal solution? Can you think of a way to avoid that extra pass?",
  "Good start. Now, can you walk me through how you'd handle duplicates in the input?",
  "I like the direction. What data structure would help you avoid that nested loop?",
  "Solid reasoning. How would your solution scale if the input size were 10x larger?"
]

const HINTS = [
  "Think about what information you'd need to 'remember' as you iterate through the array — what data structure gives you fast lookups?",
  "Consider: do you really need to check every pair, or is there a way to know in one pass?",
  "What if you tracked the best answer so far as you go, instead of recomputing everything each time?",
  "Try thinking about this from the 'two pointers' perspective — what if one pointer starts from each end?"
]

const CODE_REVIEWS = [
  "Nice work! Your logic is correct and handles the main cases well. One thing to consider: what's your space complexity here? Could you optimize it further by avoiding the extra array?",
  "This looks good! The time complexity is solid. I'd just double check — does this handle the case where the input is empty or has only one element?",
  "Good attempt! The core idea is right, but I noticed a potential off-by-one issue in your loop bounds — take another look at your loop condition.",
  "Solid submission. Your approach is correct and reasonably efficient. For a follow-up: how would you modify this if we needed to return all valid pairs instead of just one?"
]

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

app.post('/api/chat', (req, res) => {
  const { messages } = req.body
  const lastUserMsg = messages[messages.length - 1]?.content || ''

  let replyText = ''

  // Decide which "type" of response to mock based on context
  if (messages.length === 1) {
    replyText = pick(GREETINGS)
  } else if (lastUserMsg.includes('hint') || lastUserMsg.includes('Socratic')) {
    replyText = pick(HINTS)
  } else if (lastUserMsg.includes('```')) {
    replyText = pick(CODE_REVIEWS)
  } else {
    replyText = pick(FOLLOWUPS)
  }

  // Simulate network delay like a real API call
  setTimeout(() => {
    res.json({
      content: [{ type: 'text', text: replyText }]
    })
  }, 600 + Math.random() * 800)
})

app.get('/', (req, res) => {
  res.send('DSA Coach backend is running! (Mock AI Mode)')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} — MOCK AI MODE (no API costs)`)
})
