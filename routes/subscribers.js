const express = require('express')
const router = express.Router()
const Subscriber = require('../models/subscribers')

// Get all
router.get('/', async (req, res) => {
    try{
        const subscribers = await Subscriber.find()
        res.json(subscribers)
    }catch(err){
        res.status(500).json({ message: err.message }) // Code 500 means error comes from the server & not from the user
    }
})
// Get One
router.get('/:id', getSubscriber, (req, res) => {
    // res.send(res.subscriber.name)
    res.json(res.subscriber)
})
// Create One
router.post('/', getSubscriber, async (req, res) => {
    const subscriber = await new Subscriber({
        name: req.body.name,
        subscribedToChannel: req.body.subscribedToChannel
    })
    try{
        const newSubscriber = await subscriber.save()
        res.status(201).json(newSubscriber) // 201 is success (and also been specific) 200 is always sent on default success
    }catch(err){
        res.status(400).json({ message: err.message })
    }
})
// Update One
router.patch('/:id', getSubscriber, async (req, res) => { // patch is used to update only the fields that are provided as opposed to put which updates all fields
    if(req.body.name != null){
        res.subscriber.name = req.body.name
    }
    if(req.body.subscribedToChannel != null){
        res.subscriber.subscribedToChannel = req.body.subscribedToChannel
    }
    try{
        const updatedSubscriber = await res.subscriber.save()
        res.json(updatedSubscriber)
    }catch(err){
        res.status(400).json({message: err.message})
    }
})
// Deletee One
router.delete('/:id', getSubscriber, async (req, res) => {
    try{
        await res.subscriber.deleteOne().exec()
        res.json({message: 'Deleted Subscriber'})
    }catch(err){
        res.status(500).json({message: err.message})
    }
})

async function getSubscriber(req, res, next){
    let subscriber
    try{
        subscriber = await Subscriber.findById(req.params.id)
        if(subscriber == null) return res.status(404).json({ message: 'Cannot find subscriber' })
    }catch(err){
        return res.status(500).json({ message: 'Sorry, '+err.message})
    }
    
    res.subscriber = subscriber
    // console.log(res.subscriber.name)
    next()
}

module.exports = router