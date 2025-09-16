import express from 'express'
import router from './routes/api.js'
const app = new express()

app.use('/api', router)

app.listen(8000, () => {
    console.log('Port: 8000')
})
