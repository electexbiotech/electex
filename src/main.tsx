import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { PrivacyPolicy } from './PrivacyPolicy'
import { ServiceTerms } from './ServiceTerms'
import './styles.css'
const path = window.location.pathname
createRoot(document.getElementById('root')!).render(<StrictMode>{path.endsWith('service-terms.html') ? <ServiceTerms /> : path.endsWith('privacy-policy.html') ? <PrivacyPolicy /> : <App />}</StrictMode>)
