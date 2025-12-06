const cors = require('cors')
const express = require('express')
const app = express()

// Using CORS to whitelist domains
app.use(cors({
  origin: [
    // You'd obviously update this to your development URLs
    'http://127.0.0.1:5500',
    'http://localhost:5500' // Live Preview's server
  ]
}))

// Tell Express to parse the JSON data
app.use(express.json())

app.get('/', (req, res) => {
  // Sets the http request that's visible at localhost:3000
  res.send('This is Express talking now')
})

// Parsing some simple JSON stuff
app.get('/fighters', (req, res) => {
  res.json([
    { id: 14, name: 'F-14 Tomcat', role: 'Carrier Fighter', status: 'retired' },
    { id: 15, name: 'F-15 Strike Eagle', role: 'Missile Truck', status: 'active' },
    { id: 16, name: 'F-16 Fighting Falcon/Viper', role: 'Multi-role Air Fighter', status: 'active' },
    { id: 18, name: 'F/A-18 Tomcat', role: 'Multi-role Carrier Fighter', status: 'active' },
  ])
})

// Accesses individual routes via id
app.get('/fighters/:id', (req, res) => {
  // Covert the param into a Number
  const id = Number(req.params.id)

  const fighters = [
    { id: 14, name: 'F-14 Tomcat', role: 'Carrier Fighter', status: 'retired' },
    { id: 15, name: 'F-15 Strike Eagle', role: 'Missile Truck', status: 'active' },
    { id: 16, name: 'F-16 Fighting Falcon/Viper', role: 'Multi-role Air Fighter', status: 'active' },
    { id: 18, name: 'F/A-18 Tomcat', role: 'Multi-role Carrier Fighter', status: 'active' },
  ]

  const listedFighter = fighters.find((fighter) => fighter.id === id)
  res.json(listedFighter)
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

app.listen(3000, () => {
  console.log('Good evening Professor Falken, server is running at 3000')
})
