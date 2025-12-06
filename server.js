const cors = require('cors')
const express = require('express')
const fightersRouter = require('./fighters')
const app = express()

// Using CORS to whitelist domains
app.use(cors({
  origin: [
    // You'd obviously update this to your development URLs
    'http://127.0.0.1:5500',
    'http://localhost:5500' // Live Preview's server
  ]
}))

// Middleware setup
app.use((req, res, next) => {
  // Just logs visiting the different routes
  console.log(req.method, req.path)

  // Important to call next so this doesn't get stuck in the middleware
  next()
})

// Tell Express to parse the JSON data
app.use(express.json())

// New Fighters router
app.use('/fighters', fightersRouter)

app.get('/', (req, res) => {
  // Sets the http request that's visible at localhost:3000
  res.send('This is Express talking now')
})

// Peep the button on the FE
app.get('/fighter-list', (req, res) => {
  res.json({ message: "Fighter list building" })
})

// POST route for Form
app.post('/fighter-list', (req, res) => {
  // Destructing JSON info
  const { name, message } = req.body
  
  console.log('Pilot info: ', name, message)
  res.json({ message: 'Flight request received' })
})

app.get('/test', (req, res) => {
  res.send('This is a just a test. Please turn back now.')
})

// Order is important here
app.listen(3000, () => {
  console.log('Good evening Professor Falken, server is running at 3000')
})