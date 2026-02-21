import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import TodoModel from './Models/Todo.js'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

// const express = require('express')
// const cors = require('cors')
// const mongoose = require('mongoose')
// const TodoModel = require('./Models/Todo.js')

const app = express()
app.use(cors())
app.use(express.json())

const mongoURI = process.env.MONGODB_URI
mongoose.connect(mongoURI)

app.get('/get', async (req,res)=>{
    try {
        const result = await TodoModel.find()
        res.json(result)
    } catch (err) {
        res.json(err)
    }
})

app.post('/add', async (req,res)=>{
    const task = req.body.task
    try {
        const result = await TodoModel.create({
            task: task
        })
        res.json(result)
    } catch (err) {
        res.json(err)
    }
})


app.put('/update/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await TodoModel.findByIdAndUpdate({_id: id}, {done: true})
        res.json(result)
    } catch (err) {
        res.json(err)
    }
});

app.delete('/delete/:id',async (req,res)=>{
     const {id} = req.params;
    try {
        const result = await TodoModel.findByIdAndDelete({_id:id})
        res.json(result)
    } catch (err) {
        res.json(err)
    }})

export default app;
