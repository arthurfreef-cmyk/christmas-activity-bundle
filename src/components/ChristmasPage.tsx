import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Check, Download, Printer, ShieldCheck, TreePine, Gift, Sparkles, Smartphone, Heart, Lightbulb, Palette, FileText, Plus, LockKeyhole, MonitorOff, Users, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CategoryArt } from '@/components/CategoryArt';
import { offer, categories, formatPrice, orderTotal, verifiedSaving } from '@/lib/offer';
import scene from '@/assets/festive-scene.webp.asset.json';
export function Brand() { return <div className="brand"><TreePine strokeWidth={1.7}/><div>Christmas Kids<small>Activity Bundle</small></div></div>; }
export function Header() { return <><div className="special-strip">CHRISTMAS SPECIAL OFFER 🎄 &nbsp; A LITTLE FESTIVE MAGIC FOR YOUR LITTLE ONES</div><header className="brand-header page-width"><Brand/><div className="header-note"><Gift/><span>Big Christmas fun. Little price.</span></div></header></>; }
export function Footer() { return <footer className="footer"><div className="page-width footer-inner"><div><Brand/><p>© 2026 Christmas Kids Activity Bundle · Digital products only.</p></div><div className="footer-links"><Link to="/delivery">Delivery & support</Link><Link to="/terms">Terms & refunds</Link><Link to="/privacy">Privacy & cookies</Link></div></div></footer>; }
function CtaNote() { return <div className="cta-note"><LockKeyhole size={11}/> Instant digital access <span>•</span> Secure checkout <span>•</span> Printable PDFs</div>; }
function Price() { const saving=verifiedSaving(); return <div className="price-line">{saving !== null && <s className="text-muted-foreground text-xl">{formatPrice(offer.referencePricePence ?? 0)}</s>}<span className="price">{formatPrice(offer.pricePence)}</span>{saving !== null && <span className="bg-gold text-foreground rounded-sm px-3 py-1 text-xs font-bold">SAVE {formatPrice(saving).replace('.00','')}!</span>}</div>; }
function Mockup({className=''}:{className?:string}) { return offer.mockupUrl ? <img className={`mockup ${className}`} src={offer.mockupUrl} alt="Christmas Kids Activity Bundle and printable Christmas activity pages"/> : null; }
const faqs = [
  ['Is this a physical product?', 'No. This is a digital product delivered as downloadable PDF files. No physical item will be posted to you.'],
  ['What age group is this bundle suitable for?', `The activities are designed primarily for children aged ${offer.minAge}–${offer.maxAge}. Younger children may enjoy taking part with help from a grown-up.`],
  ['How do I receive my activities?', 'You will receive access to your digital files after successful payment.'],
  ['Can I print the activities at home?', 'Yes. The PDF files are designed for home printing and are compatible with standard home printers.'],
  ['Do I need special software?', 'No special software is needed. A standard PDF reader is sufficient.'],
  ['Can I print the activities more than once?', offer.licence ?? 'The personal-use licence and permitted number of prints will be confirmed in the purchase terms before checkout becomes available.'],
];
export function ChristmasPage() {
  const [checkoutOpen,setCheckoutOpen]=useState(false);
  const [bump,setBump]=useState(false);
  function openCheckout() { setBump(false); setCheckoutOpen(true); }
  function Buy({final=false}:{final?:boolean}) { return <Button variant="festive" className="purchase-button" onClick={openCheckout}>{final ? 'GET INSTANT ACCESS NOW!' : 'GET MY CHRISTMAS ACTIVITY BUNDLE'}<ArrowRight size={18}/></Button>; }
  return <>
    <Header/>
    <main>
      <section className="hero">
        <img className="hero-scene" src={scene.url} alt="" width="1792" height="1008" fetchPriority="high"/>
        <div className="page-width hero-inner">
          <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> A CHRISTMAS FULL OF LITTLE HAPPY MOMENTS</div>
            <h1><span>{offer.activityCount} CHRISTMAS ACTIVITIES & STORIES</span> TO KEEP YOUR KIDS HAPPY, CREATIVE & ENTERTAINED!</h1>
            <p className="hero-description">Give your little ones hours of festive fun with {offer.activityCount} printable Christmas activities and stories for for children aged 4–10.</p>
            <div className="benefit-list">{[`${offer.activityCount} Christmas Activities & Stories`,'Instant Digital Download','Easy to Print at Home','Perfect for Ages 4–10'].map(text=><span key={text}><Check/>{text}</span>)}</div>
            <Price/>
            <div className="hero-purchase"><Buy/><CtaNote/></div>
          </div>
          <Mockup className="hero-mockup"/>
          <div className="hero-seal"><span>PRINT. PLAY. SMILE.</span><b>{offer.activityCount}</b><span>ACTIVITIES & STORIES</span></div>
        </div>
      </section>
      <div className="trust-band"><div className="page-width trust-inner"><span><Download/>Instant digital download</span><span><Printer/>Print at home</span><span><Palette/>Made for ages 4–10</span><span><Heart/>Made for family moments</span></div></div>
      <section className="section section-white"><div className="page-width"><div className="section-heading"><div className="eyebrow eyebrow-centre"><TreePine size={15}/> LESS “I’M BORED”. MORE CHRISTMAS MAGIC.</div><h2>KEEP THE LITTLE ONES BUSY THIS CHRISTMAS!</h2><p>Christmas holidays are exciting, but keeping children entertained every day can be challenging. Give them something fun, creative and educational to enjoy at home.</p></div><div className="problem-grid">
        {[{Icon:Lightbulb,title:'Running out of ideas?',text:'Keep curious little minds busy during the Christmas holidays.'},{Icon:Smartphone,title:'A break from screens',text:'Swap another afternoon on a tablet for a little festive creativity.'},{Icon:Users,title:'More fun, less planning',text:'Have something lovely ready for cosy days together at home.'}].map(({Icon,title,text})=><article key={title}><div className="problem-icon"><Icon/></div><h3>{title}</h3><p>{text}</p></article>)}
      </div><p className="happy-note">Make this Christmas more creative, memorable and fun! ✦</p></div></section>
      <section className="section"><div className="page-width"><div className="section-heading"><div className="eyebrow eyebrow-centre"><Gift size={15}/> A WHOLE BUNDLE OF FESTIVE FUN</div><h2>TAKE A LOOK INSIDE YOUR<br/>{offer.activityCount}-ACTIVITY BUNDLE!</h2><p>From colouring and clever puzzles to cosy Christmas stories — a little something for every kind of Christmas day.</p></div>
        <div className="category-grid">{categories.map((category,i)=><article className="category-card" key={category.name}><CategoryArt kind={category.icon}/><div className="category-content"><span className="category-number">{String(i+1).padStart(2,'0')} / WHAT’S INCLUDED</span><h3>{category.name}</h3><p>{category.note}</p><span className="count-badge"><FileText size={11}/>{category.count} {category.unit}</span></div></article>)}</div>
        <p className="category-disclaimer">Category illustrations shown above. These are not previews of the printable PDF pages.</p>
        <div className="section-cta"><Buy/><CtaNote/></div>
      </div></section>
      <section className="section section-white"><div className="page-width"><div className="section-heading"><div className="eyebrow eyebrow-centre">LITTLE ACTIVITIES. LOVELY MEMORIES.</div><h2>WHY PARENTS LOVE<br/>CHRISTMAS ACTIVITY BUNDLES</h2></div><div className="benefits-grid">
        {[{Icon:MonitorOff,title:'Screen-Free Fun',text:'Encourage children to enjoy creative activities away from screens.'},{Icon:Lightbulb,title:'Learning Through Play',text:'Make learning enjoyable with festive puzzles and maths.'},{Icon:Printer,title:'Easy to Print',text:'Simply download, print and start playing.'},{Icon:Heart,title:'Family Bonding',text:'Enjoy fun Christmas activities together.'}].map(({Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}
      </div></div></section>
      <section className="section value-section"><div className="page-width"><div className="section-heading"><div className="eyebrow eyebrow-centre"><Sparkles size={15}/> YOUR CHRISTMAS FUN, ALL WRAPPED UP</div><h2>EVERYTHING YOU NEED FOR<br/>A FUN-FILLED CHRISTMAS!</h2><p>One lovely bundle. Five festive books. Ready when you need a little festive inspiration.</p></div><div className="value-layout"><div className="included-list">{categories.map(c=><div key={c.name}><span><Check/>{c.name}</span><b>{c.count}</b></div>)}<div className="included-total"><span>Total activities & stories</span><b>{offer.activityCount}</b></div></div><div className="value-offer"><Gift className="mx-auto text-gold" size={38}/><h3>ONE DOWNLOAD.<br/>{offer.activityCount} ACTIVITIES & STORIES.<br/>HOURS OF FUN!</h3><p>Normal price <s>{formatPrice(offer.referencePricePence ?? 0)}</s> · Save £20</p><div className="price">{formatPrice(offer.pricePence)}</div><p>One-off payment. No subscription.</p><Buy/><CtaNote/></div></div></div></section>
      <section className="section section-white"><div className="page-width delivery-grid"><div className="delivery-heading"><div className="eyebrow"><BadgeCheck size={15}/> SIMPLE FROM THE START</div><h2>FROM DOWNLOAD<br/>TO CHRISTMAS FUN.</h2><p>No waiting for the post. No complicated set-up. Just printable festive fun for your family, ready after your payment is confirmed.</p><Link className="text-secondary text-xs underline underline-offset-4" to="/delivery">Delivery & support information <ArrowRight className="inline ml-1" size={13}/></Link></div><div className="delivery-list">{[{Icon:Download,title:'Digital delivery',text:'Access your files after successful payment. Nothing is shipped.'},{Icon:FileText,title:'Easy-to-use PDF files',text:'Open your activities in any standard PDF reader.'},{Icon:Printer,title:'Your everyday home printer',text:'Print the pages you need with a standard home printer.'},{Icon:ShieldCheck,title:'Clear purchase terms',text:'Read the licence and refund terms before purchasing.'}].map(({Icon,title,text})=><div key={title}><Icon/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
      <section className="section"><div className="page-width"><div className="section-heading"><div className="eyebrow eyebrow-centre">A FEW THINGS YOU MIGHT BE WONDERING</div><h2>YOUR QUESTIONS, ANSWERED.</h2></div><div className="faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<Plus/></summary><p>{answer}</p></details>)}</div></div></section>
      <section className="section final-section"><div className="page-width"><div className="eyebrow eyebrow-centre"><TreePine size={16}/> LET’S MAKE SOME CHRISTMAS MEMORIES</div><h2>MAKE THIS CHRISTMAS EXTRA SPECIAL FOR YOUR LITTLE ONES!</h2><p>Give your children {offer.activityCount} festive activities and stories to enjoy throughout the Christmas holidays.</p><Mockup/><Price/><div className="final-purchase"><Buy final/><CtaNote/></div></div></section>
    </main><Footer/>
    <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}><DialogContent className="max-h-[90dvh] overflow-y-auto w-[calc(100%-32px)] rounded-lg"><DialogTitle className="font-display text-2xl">Your Christmas bundle</DialogTitle><DialogDescription>Review your digital bundle and optional extra.</DialogDescription><div className="checkout-row"><span>{offer.name}<br/><small className="text-muted-foreground">{offer.activityCount} activities & stories · 5 PDF books</small></span><b>{formatPrice(offer.pricePence)}</b></div><div className="order-bump"><Checkbox id="colouring-extra" checked={bump} onCheckedChange={v=>setBump(v===true)} className="mt-1"/><label htmlFor="colouring-extra"><strong>Add {offer.bump.name} · {formatPrice(offer.bump.pricePence)}</strong><p>50 Christmas Colouring Pages<br/>Festive Drawing Activities<br/>Christmas Printable Posters</p><span className="text-xs text-secondary">Optional extra. Selected only by you.</span></label></div><div className="total-row"><span>Total (GBP)</span><span data-testid="order-total">{formatPrice(orderTotal(bump))}</span></div><div className="checkout-pending" role="status">Checkout is not available yet. No payment will be taken. Delivery, licence and refund terms must be finalised before orders open.</div><Link to="/terms" className="text-xs text-secondary underline" onClick={()=>setCheckoutOpen(false)}>Read purchase terms</Link><Button variant="secondary" onClick={()=>setCheckoutOpen(false)}>Continue browsing</Button></DialogContent></Dialog>
  </>;
}
