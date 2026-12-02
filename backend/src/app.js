import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import consultaRoutes from './routes/consulta.routes.js'

const app = express()

const allowedOrigins = env.corsOrigin
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean)
const corsOptions = {
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }
        return callback(new Error(`Origen no permitido por CORS: ${origin}`))
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
}
app.use(cors(corsOptions))
app.use(express.json())
app.get('/', (_req, res) => {
    res.json({ ok: true, service: 'API Municipalidad de Santa María de Huachipa' })
})
app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'API Municipalidad de Santa María de Huachipa' })
})
app.use('/api/consulta', consultaRoutes)
if (!process.env.VERCEL) {
    app.listen(env.port, () => {
        console.log(`Servidor backend ejecutándose en http://localhost:${env.port}`)
    })
}
export default app