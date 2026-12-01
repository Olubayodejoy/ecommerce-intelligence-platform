import { useState } from 'react'
import './App.css'
import hero from './hero.png'
import Analysis from './Analysis'
import Report from './Report'
import { sampleReport } from './sampleReport'

const categories = ['Fashion / Clothing','Electronics & Gadgets','Beauty & Personal Care','Food & Groceries','Home & Furniture','Health & Wellness','Sports & Fitness','Books & Stationery','General / Multi-category Store','Other']
const reports = [['search','Website Findings','What the system detects about the submitted website.'],['users','Customer-informed Insights','How findings relate to buying factors identified in our survey.'],['link','Reference Websites','Relevant examples and specific features the business could learn from.'],['star','Prioritized Recommendations','What to investigate first, why it matters and what evidence supports it.']]
const checks = [['shield','Customer Trust & Safety','Policies, contact info, trust signals.'],['tag','Pricing & Value','Prices, discounts and offers.'],['box','Product Discoverability','Categories, search and variety.'],['truck','Delivery Information','Shipping details and delivery estimates.'],['phone','Website Usability','Mobile experience and ease of use.'],['gauge','Technical Performance','Speed and responsiveness.']]
const faqs = [['How does the platform work?','Submit your store URL and category. The planned engine will inspect accessible pages and relate findings to customer research.'],['What exactly does it analyse?','The planned checks cover trust, pricing, product discoverability, delivery, usability and technical performance. The first version focuses on the homepage.'],['Can it detect scams or fake stores?','No. It can highlight visible trust signals or missing information, but cannot establish whether a store is legitimate.'],['How are recommendations generated?','The planned engine combines website evidence, survey findings and relevant reference websites to prioritize improvements.']]
const paths = {search:<><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></>,users:<><circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v3"/></>,link:<><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 12a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-1 1" transform="translate(1 0) scale(.9)"/></>,star:<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>,shield:<><path d="m12 2 9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6z"/><path d="m8 12 3 3 5-6"/></>,tag:<><path d="M3 12 13 2h9v9L12 21z"/><circle cx="17" cy="7" r="1"/></>,box:<><path d="m12 2 10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10M7 4l10 5"/></>,truck:<><path d="M2 4h13v13H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,phone:<><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></>,gauge:<><path d="M3 19a10 10 0 1 1 18 0M12 12l5-5"/><circle cx="12" cy="12" r="1"/></>,bolt:<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>,chart:<><path d="M4 20V12h3v8zM10 20V7h3v13zM16 20V2h3v18z" fill="currentColor" stroke="none"/></>,check:<><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></>}
function Icon({name}) { return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg> }
function Logo(){return <a className="logo" href="#top"><Icon name="chart"/>StoreInsight</a>}
function Cards({items,kind}){return <div className={'cards '+kind}>{items.map(([icon,title,description])=><article className="tile" key={title}><span className="icon-wrap"><Icon name={icon}/></span><h3>{title}</h3><p>{description}</p></article>)}</div>}
function App(){
 const [audit, setAudit] = useState(null)
 const [report, setReport] = useState(null)
 const [url,setUrl]=useState(''); const [category,setCategory]=useState(categories[0]); const [message,setMessage]=useState(''); const [error,setError]=useState(false);
function startAudit(payload) {
  setError(false)
  setMessage('')
  setAudit(payload)
  window.scrollTo(0, 0)
}
function submit(e){e.preventDefault(); try {const raw=url.trim(); const parsed=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw); if(!/\.[a-z]{2,}$/i.test(parsed.hostname)||!['http:','https:'].includes(parsed.protocol)||parsed.username||parsed.password)throw Error(); startAudit({url:parsed.href,niche:category,focus:'full'});} catch {setError(true);setMessage('Enter a valid website URL, like https://yourstore.com.');}}
if (report && audit) {
  return (
    <Report
      website={audit.url}
      category={audit.niche}
      data={report}
      onRestart={() => {
        setReport(null)
        setAudit(null)
        window.scrollTo(0, 0)
      }}
    />
  )
}

if (audit) {
  return (
    <Analysis
      website={audit.url}
      category={audit.niche}
      onCancel={() => {
        setAudit(null)
        window.scrollTo(0, 0)
      }}
      onPreview={() => {
        setReport(sampleReport)
        window.scrollTo(0, 0)
      }}
    />
  )
}
 return <div className="site" id="top"><header className="nav shell"><Logo/><nav aria-label="Main navigation"><a href="#features">Features</a><a href="#how">How It Works</a><a href="#faq">FAQ</a></nav><a className="btn" href="#audit-input">Get Started →</a></header>
 <main className="shell"><section className="hero"><div className="hero-copy"><span className="eyebrow">✦ Smart E-commerce Analysis</span><h1>E-commerce<br/><span>Intelligence</span> Platform</h1><p className="tagline">Understand your store. Learn from others.<br/>Make better decisions.</p><form className="audit-form" onSubmit={submit} noValidate><label className="field"><Icon name="link"/><input id="audit-input" aria-label="Your website URL" placeholder="https://yourstore.com" value={url} onChange={e=>{setUrl(e.target.value);setMessage('');}}/></label><label className="field"><Icon name="box"/><select aria-label="Business category" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><button className="btn" type="submit">Analyse my website →</button></form><p className={'hint '+(error?'error':'')} role="status">{message||'ⓘ Frontend preview — live website analysis is not connected yet.'}</p></div><div className="hero-art"><img src={hero} alt="Illustrative e-commerce dashboard with a handbag and blue analytics chart"/></div></section>
 <section className="benefits" aria-label="Platform principles">{[['shield','Evidence-based Analysis','Grounded in website findings.'],['users','Customer-Focused','Built with real shopper insights.'],['bolt','Actionable Tips','Turn insights into improvements.']].map(([i,t,d])=><div key={t}><Icon name={i}/><div><h3>{t}</h3><p>{d}</p></div></div>)}</section>
 <section className="section" id="features"><div className="section-heading"><span className="eyebrow">What You'll Get</span><h2>Your analysis report would include</h2></div><Cards items={reports} kind="reports"/></section>
 <section className="process" id="how"><div className="process-copy"><span className="eyebrow">Simple Process</span><h2>Three steps to smarter e-commerce decisions</h2><p>Enter your website, let our intelligence engine analyse it, and receive a practical improvement plan.</p><a className="btn" href="#audit-input">Get Started →</a></div><div className="steps">{[['link','Submit your e-commerce website'],['chart','Our intelligence engine analyses the website'],['check','Receive an evidence-based improvement plan']].map(([i,t],n)=><div className="step" key={t}><span className="number">{n+1}</span><span className="step-icon"><Icon name={i}/></span><h3>{t}</h3></div>)}</div></section>
 <section className="section" id="checks"><div className="section-heading"><span className="eyebrow">What We Evaluate</span><h2>What the platform checks</h2><p>Our planned checks cover key elements that influence trust, sales and customer satisfaction.</p></div><Cards items={checks} kind="checks"/></section>
 <div className="bottom"><section className="faq" id="faq"><div><span className="eyebrow">FAQs</span><h2>Frequently Asked Questions</h2><p>Find quick answers to common questions about our platform.</p></div><div className="questions">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section><footer><div className="footer-top"><div><Logo/><p>Smarter Insights. Better Decisions.</p></div><div><h3>Product</h3><a href="#features">Features</a><a href="#how">How It Works</a><a href="#faq">FAQ</a></div><div><h3>About</h3><a href="#checks">Our Approach</a><a href="#top">Back to top</a></div></div><p className="copyright">© 2026 StoreInsight. All rights reserved.</p></footer></div></main></div>
}
export default App
