import { useState } from 'react'
import AppRouter from './routes/AppRouter'
import SplashScreen from './components/SplashScreen'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      {isLoading && <SplashScreen onFinish={() => setIsLoading(false)} />}
      <AppRouter />
    </>
  )
}