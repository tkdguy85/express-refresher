const express = require('express')
const router = express.Router()

// Parsing some simple JSON stuff
router.get('/', (req, res) => {
  res.json([
    { id: 14, name: 'F-14 Tomcat', role: 'Carrier Fighter', status: 'retired' },
    { id: 15, name: 'F-15 Strike Eagle', role: 'Missile Truck', status: 'active' },
    { id: 16, name: 'F-16 Fighting Falcon/Viper', role: 'Multi-role Air Fighter', status: 'active' },
    { id: 18, name: 'F/A-18 Tomcat', role: 'Multi-role Carrier Fighter', status: 'active' },
  ])
})

// Edge case route
router.get('/european', (req, res) => {
  const europeanFighter = {
    name: 'Eurofighter Typhoon',
    role: 'Multi-role Fighter',
    status: 'active'
  }
  res.json(europeanFighter)
})

// Accesses individual routes via id
router.get('/:id', (req, res) => {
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

// Add ability to add Fighters
router.post('/', (req, res) => {
  const { name, role, status } = req.body
  const newFighter = {
    name,
    role,
    status
  }
  console.log(newFighter)
  res.json({ message: 'New Fighter added:', fighter: newFighter })
})

// Exposing this file to other files
module.exports = router