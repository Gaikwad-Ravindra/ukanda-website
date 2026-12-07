import { ArrowUpRight, BatteryCharging, Boxes, Factory, ScanSearch, Settings2, Workflow } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const applications=[
 {title:'Manufacturing & production',description:'Production software, machine automation, and process visibility tailored to manufacturing workflows.',icon:Factory,image:'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=950&q=85'},
 {title:'Product & equipment testing',description:'Application-specific testing equipment and inspection support for products and connected systems.',icon:ScanSearch,image:'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=950&q=85'},
 {title:'Stores & material movement',description:'Inventory management, material identification, FIFO, and traceability across stores and manufacturing.',icon:Boxes,image:'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=950&q=85'},
 {title:'Machine & process monitoring',description:'Add-on alerts, equipment status, and fault history to improve operational visibility.',icon:Settings2,image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=950&q=85'},
 {title:'Battery systems testing',description:'BMS cell measurement, protection-function test support, and fault simulation.',icon:BatteryCharging,image:'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=950&q=85'},
 {title:'Electrical harness testing',description:'Continuity and open- or short-circuit detection for wiring harnesses and connections.',icon:Workflow,image:'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=950&q=85'},
]

export default function Industries(){
 return <section className="section industries-section" id="industries"><div className="container"><div className="industries-heading-row"><SectionHeading eyebrow="Industries & applications" title="Engineering for demanding applications" description="A selection of the manufacturing, testing, and operational needs our solutions are designed to support."/><a className="text-link" href="#contact">Talk to our team <ArrowUpRight size={16}/></a></div>
 <div className="industry-grid">{applications.map(({title,description,icon:Icon,image},index)=><article className="industry-card" key={title}><img src={image} alt="" loading="lazy"/><div className="industry-card-shade"/><div className="industry-card-content"><span className="industry-icon"><Icon size={20}/></span><div><span className="industry-index">APPLICATION 0{index+1}</span><h3>{title}</h3><p>{description}</p></div><a href="#contact" className="industry-link" aria-label={`Discuss ${title}`}><ArrowUpRight size={17}/></a></div></article>)}</div></div></section>
}
