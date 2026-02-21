
     app.get('/get',(req,res)=>{
     TodoModel.find()
     .then(result => res.json(result))
     .catch(err => res.json(err))
     })

     // Updated
          app.get('/get', async (req,res)=>{
               try {
          const result = await TodoModel.find()
          res.json(result)
     } catch (err) {
          res.json(err)
     }
     })
     
     app.post('/add',(req,res)=>{
          const task = req.body.task
          TodoModel.create({
               task: task
          }).then(result => res.json(result))
          .catch(err => res.json(err))
     })


     // Updated
     app.post('/add', async (req,res)=>{

          try {
          const result = await TodoModel.create({
               task: task
          })
          res.json(result)
     } catch (err) {
          res.json(err)
     }
     })
     
     app.put('/update/:id',  (req, res) => {
          const { id } = req.params;
          TodoModel.findByIdAndUpdate({_id: id}, {done: true})
          .then(result => res.json(result))
          .catch(err => res.json(err))
     })


     // Updated
          app.put('/update/:id', async (req, res) => {
     try {
          const result = await TodoModel.findByIdAndUpdate({_id: id}, {done: true})
          res.json(result)
     } catch (err) {
          res.json(err)
     }
     });

     app.delete('/delete/:id',  (req, res) => {
          
          const {id} = req.params;
          TodoModel.findByIdAndDelete({_id:id})
          .then(result => res.json(result))
          .catch(err => res.json(err))})
     
     // Updated
          app.delete('/delete/:id', async (req, res) => {
     try {
          const result = await TodoModel.findByIdAndDelete({_id:id})
          res.json(result)
     } catch (err) {
          res.json(err)
     }})
     
     export default app;

