import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import consultaRoutes from './routes/consulta.routes.js'
import https from 'https';
import axios from 'axios';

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

const agenteSSLMininter = new https.Agent({
    rejectUnauthorized: false,
});

app.get('/api/wms-delitos', async (req, res) => {
    try {
        const urlOficial =
            'https://geomininter.mininter.gob.pe/arcgis/services/ogc/denuncias/MapServer/WMSServer';

        const esConsultaDatos = req.query.request === 'GetFeatureInfo';

        const response = await axios.get(urlOficial, {
            params: req.query,
            responseType: esConsultaDatos ? 'text' : 'arraybuffer',
            httpsAgent: agenteSSLMininter,
            timeout: 20000, // 20 segundos para evitar 502 por lentitud del MININTER
        });
        if (esConsultaDatos) {
            res.set('Content-Type', response.headers['content-type'] || 'application/json');
            return res.send(response.data);
        }
        res.set('Content-Type', response.headers['content-type'] || 'image/png');
        res.set('Cache-Control', 'public, max-age=600');
        res.send(response.data);
    } catch (error) {
        // Si falla un mosaico puntual, devolvemos 204 (vacío) para no llenar la consola de errores 502
        if (req.query.request !== 'GetFeatureInfo') {
            return res.status(204).end();
        }
        res.status(500).json({ error: 'No se pudo consultar el detalle de la denuncia' });
    }
});

export default app