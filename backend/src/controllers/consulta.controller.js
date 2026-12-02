import { buscarDniService, buscarRucService } from '../services/identidad.service.js'

export async function consultarDni(req, res) {
    const { dni } = req.params
    if (!/^\d{8}$/.test(dni)) {
        return res.status(400).json({
            ok: false,
            message: 'El DNI debe contener exactamente 8 dígitos numéricos.',
        })
    }
    try {
        const persona = await buscarDniService(dni)
        if (!persona) {
            return res.status(404).json({
                ok: false,
                message: 'No se encontraron registros para el DNI ingresado.',
            })
        }
        return res.status(200).json({ ok: true, data: persona })
    } catch (error) {
        console.error('[consultarDni]', error.message)
        return res.status(500).json({
            ok: false,
            message: 'No se pudo completar la consulta de DNI en este momento.',
        })
    }
}

export async function consultarRuc(req, res) {
    const { ruc } = req.params
    if (!/^\d{11}$/.test(ruc)) {
        return res.status(400).json({
            ok: false,
            message: 'El RUC debe contener exactamente 11 dígitos numéricos.',
        })
    }
    try {
        const empresa = await buscarRucService(ruc)
        if (!empresa) {
            return res.status(404).json({
                ok: false,
                message: 'No se encontraron registros para el RUC ingresado.',
            })
        }
        return res.status(200).json({ ok: true, data: empresa })
    } catch (error) {
        console.error('[consultarRuc]', error.message)
        return res.status(500).json({
            ok: false,
            message: 'No se pudo completar la consulta de RUC en este momento.',
        })
    }
}