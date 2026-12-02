// backend/src/routes/consulta.routes.js
import { Router } from 'express'
import { consultarDni, consultarRuc } from '../controllers/consulta.controller.js'

const router = Router()

router.get('/dni/:dni', consultarDni)
router.get('/ruc/:ruc', consultarRuc)

export default router