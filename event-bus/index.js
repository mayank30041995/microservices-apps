const express = require('express')
const bodyParser = require('body-parser')
const axios = require('axios')

const app = express()
app.use(bodyParser.json())

const events = []

app.post('/events', async (req, res) => {
  const event = req.body
  events.push(event)

  try {
    axios.post('http://posts-clusterip-srv:4000/events', event)
  } catch (err) {
    console.log('Posts service down')
  }

  // try {
  //   await axios.post('http://127.0.0.1:4001/events', event)
  // } catch (err) {
  //   console.log('Comments service down')
  // }

  // try {
  //   await axios.post('http://127.0.0.1:4002/events', event)
  // } catch (err) {
  //   console.log('Query service down')
  // }

  // try {
  //   await axios.post('http://127.0.0.1:4003/events', event)
  // } catch (err) {
  //   console.log('Moderation service down')
  // }

  res.send({ status: 'OK' })
})

app.get('/events', (req, res) => {
  try {
    res.send(events)
  } catch (err) {
    console.log(err.message)
  }
})

app.listen(4005, () => {
  console.log('Listening on 4005')
})
