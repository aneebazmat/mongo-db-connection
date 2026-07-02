const fs = require('fs')
const mongoose = require('mongoose')


const express = require('express')
const { type } = require('os')
const app = express()

// Connect Mongo-DB with Node.js
mongoose.connect('mongodb://127.0.0.1:27017/youtube-app-1')
    .then(() => { console.log('MongoDB Connected') })
    .catch((error) => { console.log('Error', error) })

// Schema creation
const userSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    jobTitle: {
        type: String
    },
    gender: {
        type: String
    }
})

// Model creation
const User = mongoose.model("User", userSchema)   // "User" => Model Name






app.get('/users', async (req, res) => {
    const allDbUsers = await User.find({})
    return res.status(200).json(allDbUsers)
})


app.route('/api/users/:id')
    .get(async (req, res) => {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ error: 'User not found' })
        }
        return res.json(user)
    })
    .patch(async (req, res) => {
        await User.findByIdAndUpdate(req.params.id, { lastName: "Changed" })
        return res.status(202).json({ msg: "Success" })
    })
    .delete(async (req, res) => {
        await User.findByIdAndDelete(req.params.id)
        return res.status(203).json({ msg: "Success" })
    })

// Middle-Ware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.post('/api/users', async (req, res) => {
    const body = req.body

    if (!body || Object.keys(body).length === 0) {
        return res.status(400).json({ error: 'Request body is required' })
    }

    const result = await user.create({
        id: body.id,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        jobTitle: body.jobTitle,
        gender: body.gender
    })
    console.log('User ', result)
    return res.status(201).json({ msg: "User successfully created" })

})

const port = 3000
app.listen(port, () => console.log(`Server started at port ${port}`))