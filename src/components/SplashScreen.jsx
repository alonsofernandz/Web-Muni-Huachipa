import { useEffect, useState } from 'react'

export default function SplashScreen({ onFinish }) {
    const [progress, setProgress] = useState(0)
    const [fadeOut, setFadeOut] = useState(false)
    useEffect(() => {
        const startTime = performance.now()
        const duration = 1000 // 3 segundos más lento (4.2 segundos en total)
        let frameId
        const updateProgress = (now) => {
            const elapsed = now - startTime
            const pct = Math.min(100, Math.round((elapsed / duration) * 100))
            setProgress(pct)
            if (pct < 100) {
                frameId = requestAnimationFrame(updateProgress)
            } else {
                setFadeOut(true)
                setTimeout(() => {
                    onFinish?.()
                }, 320)
            }
        }
        frameId = requestAnimationFrame(updateProgress)
        return () => cancelAnimationFrame(frameId)
    }, [onFinish])

    return (
        <div
            role="status"
            aria-live="polite"
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 select-none transition-opacity duration-300 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
        >
            <div className="w-full max-w-[240px] sm:max-w-[270px] flex flex-col items-center">
                {/* Logo central de la Municipalidad */}
                <div className="mb-7 flex items-center justify-center">
                    <img
                        src={`${import.meta.env.BASE_URL}logo-muni-huachipa.png`}
                        alt="Municipalidad de Santa María de Huachipa"
                        className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
                    />
                </div>
                {/* Barra de carga horizontal con bordes redondeados */}
                <div className="w-full h-3 sm:h-3.5 rounded-full bg-slate-200 overflow-hidden p-0.5">
                    <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-75 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                {/* Texto inferior CARGANDO con la misma tipografía del título principal */}
                <p className="mt-4 text-sm sm:text-base font-extrabold tracking-tight uppercase text-slate-950">
                    CARGANDO
                </p>
            </div>
        </div>
    )
}