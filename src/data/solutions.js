import { Activity, Boxes, CircuitBoard, ClipboardCheck, Code2, Cpu, Gauge, ScanLine } from 'lucide-react'

export const solutions = [
  { number: '01', title: 'Customized Software Solutions', description: 'Custom-built software designed around industrial and customer requirements, from production management to reporting.', includes: 'Production management · Dashboards · Reports', icon: Code2 },
  { number: '02', title: 'Customized Hardware Solutions', description: 'Application-specific electronic and embedded hardware, developed to integrate with your equipment and processes.', includes: 'Electronic circuits · Embedded controllers · Integration', icon: CircuitBoard },
  { number: '03', title: 'Automation & Testing Solutions', description: 'Automation and testing systems for process consistency, equipment monitoring, and operational control.', includes: 'Machine automation · Inspection · Control systems', icon: Gauge },
  { number: '04', title: 'BMS Testing Solutions', description: 'Testing support for Battery Management Systems, including measurement, protection checks, and fault verification.', includes: 'Cell measurement · Protection checks · Fault simulation', icon: Activity },
  { number: '05', title: 'Harness Testing Solutions', description: 'Electrical harness testing for continuity, circuit faults, and multi-point connections with custom test fixtures.', includes: 'Continuity · Open / short detection · Test fixtures', icon: ClipboardCheck },
  { number: '06', title: 'Store & Traceability Software', description: 'Software to manage material movement, inventory visibility, and traceability across stores and manufacturing.', includes: 'Barcode tracking · Inventory · FIFO history', icon: Boxes },
  { number: '07', title: 'Add-on Systems', description: 'Add-on monitoring and reporting for existing factory equipment, stations, and processes.', includes: 'Machine alarms · Andon displays · Fault history', icon: Cpu },
  { number: '08', title: 'Cabinet & Security Cabin Software', description: 'Software for gate-entry and security-cabin workflows, from vehicle records to approvals and reports.', includes: 'Vehicle records · Gate passes · Entry approvals', icon: ScanLine },
]
