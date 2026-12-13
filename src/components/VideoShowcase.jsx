import { useState } from 'react'
import { ArrowRight, Play, X } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const videos=[
  {title:'Automation & testing solutions',category:'Engineering showcase',image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1500&q=85',src:null},
  {title:'Electronics & control systems',category:'Electrical engineering',image:'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85',src:null},
  {title:'Manufacturing applications',category:'Process visibility',image:'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85',src:null},
]

export default function VideoShowcase() {
  const [activeVideo,setActiveVideo]=useState(null)
  return (
    <section className="section video-section" id="videos">
      <div className="container">
        <SectionHeading eyebrow="Take a closer look" title="See our engineering solutions in action" description="An introduction to our areas of work. Company video footage will be added when available."/>
        <div className="video-showcase">
          <button className="featured-video" type="button" onClick={()=>setActiveVideo(videos[0])}>
            <img src={videos[0].image} alt="" loading="lazy"/><span className="featured-video-shade"/><span className="large-play-button"><Play size={22} fill="currentColor"/></span>
            <span className="featured-video-copy"><span className="video-category">ENGINEERING SHOWCASE</span><strong>{videos[0].title}</strong><span>Illustrative preview · UKANDA company video to be added</span></span>
          </button>
          <div className="video-side-list">{videos.slice(1).map(video=><button className="video-mini-card" key={video.title} type="button" onClick={()=>setActiveVideo(video)}><span className="video-mini-image"><img src={video.image} alt="" loading="lazy"/><span className="mini-play-button"><Play size={14} fill="currentColor"/></span></span><span className="video-mini-copy"><span>{video.category}</span><strong>{video.title}</strong><small>Illustrative preview</small></span></button>)}
          <button className="video-more-link" type="button" onClick={()=>setActiveVideo(videos[0])}>Watch more videos <ArrowRight size={16}/></button></div>
        </div>
      </div>
      {activeVideo && <div className="dialog-backdrop" onMouseDown={()=>setActiveVideo(null)}><div className="media-dialog video-dialog" role="dialog" aria-modal="true" onMouseDown={e=>e.stopPropagation()}><button className="dialog-close" type="button" onClick={()=>setActiveVideo(null)} aria-label="Close video"><X size={21}/></button><div className="video-dialog-frame"><img src={activeVideo.image} alt=""/><div className="video-placeholder-message"><span className="placeholder-play"><Play size={22} fill="currentColor"/></span><strong>UKANDA video coming soon</strong><p>This preview uses a replaceable stock image. An approved company video will appear here when available.</p></div></div><div className="video-dialog-copy"><span className="eyebrow">{activeVideo.category}</span><h3>{activeVideo.title}</h3></div></div></div>}
    </section>
  )
}
