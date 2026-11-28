import type { LucideIcon } from 'lucide-react'
import { CircuitBoard, Cpu, Package } from 'lucide-react'

export const CONTACT_EMAIL = 'electex.contact@gmail.com'
export type Service = { number: string; title: string; description: string; items: string[]; icon: LucideIcon; accent: 'mint' | 'blue' }

export const services: Service[] = [
  {
    number: '01', title: 'Electronics, Equipment & Network Services',
    description: 'Repair, diagnostics and technical support for electronic products, small appliances, office equipment, printers, copiers, audio gear, networks and connected systems.',
    items: ['Micro-soldering, HDMI ports and chip-level components', 'PCB, connector and control-board diagnostics', 'Small-appliance electronic faults and controls', 'Printers, copiers and office electronics', 'Audio equipment, networks and connected systems'], icon: CircuitBoard, accent: 'mint'
  },
  {
    number: '02', title: 'Custom Electronics & Non-Standard Automation',
    description: 'Technical troubleshooting, PLC diagnostics, industrial or residential automation improvements, and custom electronic solutions.',
    items: ['PLC troubleshooting and control-system diagnostics', 'PLC I/O and HMI fault investigation', 'Sensors and low-voltage control integration', 'Microcontroller systems and PCB prototyping', 'Custom electronics and equipment improvements'], icon: Cpu, accent: 'blue'
  },
  {
    number: '03', title: 'Furniture Assembly & Equipment Setup',
    description: 'Practical assembly and setup support for household, office and home-workspace projects, with scope confirmed before booking.',
    items: ['Flat-pack furniture assembly', 'Desks, shelving, cabinets and selected furniture', 'Home-office equipment and workstation setup', 'Basic placement and configuration support', 'Project-based estimates and clear approvals'], icon: Package, accent: 'mint'
  },
]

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
