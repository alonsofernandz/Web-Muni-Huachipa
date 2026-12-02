import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import consultaRoutes from './routes/consulta.routes.js'

const app = express()

app.use(
    cors({ origin: env.corsOrigin.split(',').map((origin) => origin.trim()), }),
)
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