import type { LucideIcon } from 'lucide-react'
import { CircuitBoard, Cpu, Package } from 'lucide-react'

export const CONTACT_EMAIL = 'electex.contact@gmail.com'
export type Service = { number: string; title: string; description: string; items: string[]; icon: LucideIcon; accent: 'mint' | 'blue' }

export const coreServices: Service[] = [
  {
    number: '01', title: 'Electronics Repair & Technical Services',
    description: 'Practical repair and diagnostics for electronics, appliances, office equipment, audio systems and connected technology.',
    items: ['PCB, control board and component-level troubleshooting', 'Micro-soldering, connectors and HDMI port repair', 'Small-appliance electronics, printers and office equipment', 'Vintage audio equipment and electronic musical instruments', 'Home Assistant, smart home and IoT troubleshooting', 'Networking, IP cameras and connected systems'], icon: CircuitBoard, accent: 'mint'
  },
  {
    number: '02', title: 'Automation, PLC & Custom Electronics',
    description: 'Technical troubleshooting, PLC diagnostics, automation improvements and custom electronic solutions, subject to project assessment.',
    items: ['PLC troubleshooting and control-system diagnostics', 'PLC I/O and HMI fault investigation', 'Sensors and low-voltage control integration', 'Microcontroller systems and PCB prototyping', 'Custom electronics and equipment improvements'], icon: Cpu, accent: 'blue'
  },
]

export const onsiteServices: Service[] = [
  {
    number: '03', title: 'Furniture Assembly & Equipment Setup',
    description: 'Practical assembly and setup support for household, office and home-workspace projects, with scope and pricing confirmed before booking.',
    items: ['IKEA and other flat-pack furniture assembly', 'Desks, shelves, cabinets and selected furniture', 'Home-office equipment and workstation setup', 'Basic equipment placement and configuration'], icon: Package, accent: 'mint'
  },
]

export const services: Service[] = [...coreServices, ...onsiteServices]

export const faqs: string[][] = [
  ['What kinds of electronic equipment do you service?', 'We review a broad range of electronic products, small appliances and office equipment, including control boards, printers, copiers, audio equipment, digital instruments, power supplies and connected systems. Share the make, model and symptoms so we can assess whether the work is a fit.'],
  ['Do you offer micro-soldering or HDMI port repair?', 'Micro-soldering and board-level work can include HDMI ports, connectors, solder joints and chip-level components where practical. Each device is assessed individually.'],
  ['Do you repair small appliances?', 'Small-appliance electronic faults and control systems can be considered, including power, control-board and user-interface issues. Each appliance is assessed individually, and the work is subject to parts availability, condition and practical scope.'],
  ['Do you work on networks and smart home systems?', 'Yes. Help can include home networking, Home Assistant, Z-Wave, Zigbee, cameras, NVR configuration and other connected systems. Local-first and cloud-independent approaches can be considered where applicable.'],
  ['Do you work on PLCs and automation systems?', 'PLC troubleshooting, control-system fault investigation, HMI troubleshooting and custom automation solutions can be considered as part of a project assessment.'],
  ['Do you offer furniture assembly?', 'Yes. Furniture assembly and non-regulated equipment setup are available as a dedicated ELECTEX service. Quotes are confirmed based on the project details before booking, with any additional work or costs approved in advance.'],
  ['How can I request a repair or quote?', 'Email electex.contact@gmail.com with the equipment, office furniture or project details, symptoms or requirements, your location and the best way to reach you. The request form can also prepare an email for you.'],
  ['Are parts, travel or extensive testing included?', 'Not automatically. Replacement parts, materials, third-party expenses, travel charges and extensive testing are discussed and approved before work begins when they apply.'],
]
