// Desempenho (dez 2): o build grava o HTML da página principal no index.html, então o título do hero
// aparece antes do JavaScript (o LCP deixa de esperar o bundle). O React monta por cima no navegador.
import { renderToString } from 'react-dom/server'
import { BookingProvider } from '@/nd'
import { LandingPage } from './App'

export const render = () => renderToString(<BookingProvider><LandingPage /></BookingProvider>)
