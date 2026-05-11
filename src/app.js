const express = require("express")
const noteModel = require("./Models/note.model.js")

const app = express();
app.use(express.json())

/*
POST /notes => Create a note
GET /notes => Get all notes
DELETE /notes/:id => Delete a note
Patch /notes/:id => Update a note
*/



app.post("/notes",async(req, res)=>{
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  })

  res.status(201).json({
    message: "note created"
  })
})

app.get("/notes", async (req, res)=>{
  const notes = await noteModel.find() //=> [{}, {}] or null    findOne=> {} or null

  res.status(200).json({
    Message: "Notes fetched successfully",
    Notes: notes
  })
})

app.delete("/notes/:id", async (req, res)=>{
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  })

  res.status(200).json({
    message: "note deleted succesfully",
  })
})


app.patch("/notes/:id", async(req, res)=>{
  const id = req.params.id;
  const description = req.body.description;
  await noteModel.findOneAndUpdate({
      _id: id
  }, {description: description})

  res.status(200).json({
    message: "description edited successfully",
  })
})















module.exports= app

