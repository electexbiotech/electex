import type { LucideIcon } from 'lucide-react'
import { AudioLines, CircuitBoard, Cpu, Home } from 'lucide-react'

export const CONTACT_EMAIL = 'electex.contact@gmail.com'
export type Service = { number: string; title: string; description: string; items: string[]; icon: LucideIcon; accent: 'mint' | 'blue' }

export const services: Service[] = [
  { number: '01', title: 'Electronics Repair & Diagnostics', description: 'Component-level troubleshooting, repair and assessment for electronic equipment, circuit boards and control systems.', items: ['PCB and component-level diagnostics', 'Electronic control boards', 'Power supplies and chargers', 'Electronic test equipment', 'Refurbishment and functional testing'], icon: CircuitBoard, accent: 'mint' },
  { number: '02', title: 'Vintage Audio & Electronic Musical Instruments', description: 'Specialized electronic troubleshooting for vintage audio, classic instruments and suitable modern music electronics.', items: ['Vintage stereo amplifiers and receivers', 'Classic audio equipment', 'Synthesizers and electronic keyboards', 'Digital pianos and MIDI equipment', 'Guitar amplifiers and effects pedals'], icon: AudioLines, accent: 'blue' },
  { number: '03', title: 'Smart Home, Security & Networking', description: 'Practical solutions for connected homes, smart devices, video systems and home networking.', items: ['Home Assistant setup and troubleshooting', 'Z-Wave and Zigbee integration', 'Smart sensors and automation', 'IP cameras, PoE and NVR configuration', 'Home networking and remote access'], icon: Home, accent: 'mint' },
  { number: '04', title: 'Industrial Automation, PLC & Custom Electronics', description: 'Technical troubleshooting, PLC diagnostics, industrial control electronics, automation improvements, and custom electronic solutions.', items: ['PLC troubleshooting and diagnostics', 'PLC I/O and control-system fault investigation', 'HMI troubleshooting', 'Sensors and low-voltage control integration', 'Industrial control boards, microcontroller systems and PCB prototyping'], icon: Cpu, accent: 'blue' },
]

export const faqs: string[][] = [
  ['What kinds of electronic equipment do you service?', 'We review a broad range of electronic equipment, including control boards, audio equipment, digital instruments, power supplies and connected systems. Share the make, model and symptoms so we can assess whether the work is a fit.'],
  ['Do you repair electronic circuit boards?', 'Component-level troubleshooting and board repair are considered where practical. The condition, construction and availability of parts affect feasibility.'],
  ['Do you work on vintage audio equipment?', 'Vintage audio and classic electronic instruments are a distinctive area of interest. Each inquiry is assessed individually; we do not imply expertise in every vintage product, tube amplifier or high-voltage device.'],
  ['Do you work on PLCs and industrial automation systems?', 'PLC troubleshooting, PLC I/O and control-system fault investigation, HMI troubleshooting and industrial control electronics can be considered subject to project assessment. ELECTEX does not imply licensed electrical contracting or certified industrial installation.'],
  ['Can you help with Home Assistant and smart home systems?', 'Yes. Help can include setup, integration, dashboards and troubleshooting for Home Assistant, Z-Wave, Zigbee and other local-first smart home components.'],
  ['Do you offer furniture assembly?', 'Yes. Furniture assembly and non-regulated equipment setup are available as additional on-site services. Quotes are confirmed based on the project details before booking.'],
  ['Do you offer on-site technical services?', 'Availability and scope for on-site work are confirmed during the inquiry process. Some diagnostics or configuration work may be better suited to a workshop or remote session.'],
  ['How can I request a repair or quote?', 'Email electex.contact@gmail.com with the equipment or furniture details, symptoms or requirements, your location in HRM and the best way to reach you. The request form can also prepare an email for you.'],
  ['Are parts, travel or extensive testing included?', 'Not automatically. Replacement parts, materials, third-party expenses, travel charges and extensive testing are discussed and approved before work begins when they apply.'],
]
