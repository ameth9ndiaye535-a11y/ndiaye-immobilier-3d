import React, { Suspense, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, ContactShadows } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, BedDouble, Bath, Maximize2, MapPin, Menu, X, Heart, SlidersHorizontal, Calculator, ChevronDown, Sparkles, Globe2, Building2, Check } from 'lucide-react';
import * as THREE from 'three';

const properties = [
  { id: 1, title: 'Résidence Almadies', city: 'Dakar, Sénégal', country: 'Sénégal', type: 'Villa contemporaine', price: 285000000, beds: 5, baths: 4, area: 420, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', tag: 'Sélection' },
  { id: 2, title: 'Les Terrasses de Ngor', city: 'Ngor, Dakar', country: 'Sénégal', type: 'Appartement', price: 98000000, beds: 3, baths: 2, area: 148, image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', tag: 'Vue mer' },
  { id: 3, title: 'Villa Horizon', city: 'Saly, Sénégal', country: 'Sénégal', type: 'Villa avec piscine', price: 175000000, beds: 4, baths: 3, area: 310, image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85', tag: 'Prestige' },
  { id: 4, title: 'The Grand Residence', city: 'Lisbonne, Portugal', country: 'International', type: 'Penthouse', price: 420000000, beds: 3, baths: 3, area: 205, image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85', tag: 'International' },
  { id: 5, title: 'Maison des Jardins', city: 'Somone, Sénégal', country: 'Sénégal', type: 'Maison familiale', price: 125000000, beds: 4, baths: 2, area: 260, image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85', tag: 'Nouveau' },
  { id: 6, title: 'Skyline Penthouse', city: 'Abidjan, Côte d’Ivoire', country: 'International', type: 'Penthouse', price: 310000000, beds: 4, baths: 3, area: 230, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85', tag: 'International' }
];

const money = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';

function BuildingModel() {
  const group = React.useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.12;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
    }
  });
  const floorMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d8d4cb', roughness: 0.72 }), []);
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f2eee5', roughness: 0.62 }), []);
  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6f9eae', roughness: 0.12, metalness: 0.18, transmission: 0.12, transparent: true, opacity: 0.78 }), []);
  const goldMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c8a76a', metalness: 0.72, roughness: 0.26 }), []);
  return (
    <group ref={group} rotation={[0.16, -0.55, 0]} scale={1.08}>
      <mesh position={[0, -0.12, 0]} castShadow receiveShadow material={floorMat}><boxGeometry args={[4.5, 0.22, 3.4]} /></mesh>
      <mesh position={[0, 1.12, -1.45]} castShadow material={wallMat}><boxGeometry args={[4.25, 2.35, 0.18]} /></mesh>
      <mesh position={[-2.05, 1.12, 0]} castShadow material={wallMat}><boxGeometry args={[0.18, 2.35, 3.0]} /></mesh>
      <mesh position={[2.05, 1.12, 0]} castShadow material={wallMat}><boxGeometry args={[0.18, 2.35, 3.0]} /></mesh>
      <mesh position={[0, 2.28, 0]} castShadow material={floorMat}><boxGeometry args={[4.4, 0.14, 3.35]} /></mesh>
      <mesh position={[0, 1.2, 1.43]} material={glassMat}><boxGeometry args={[3.95, 1.95, 0.045]} /></mesh>
      <mesh position={[0, 1.2, 1.47]} material={goldMat}><boxGeometry args={[0.055, 2.02, 0.06]} /></mesh>
      <mesh position={[-0.9, 1.2, 1.47]} material={goldMat}><boxGeometry args={[0.035, 1.95, 0.06]} /></mesh>
      <mesh position={[0.9, 1.2, 1.47]} material={goldMat}><boxGeometry args={[0.035, 1.95, 0.06]} /></mesh>
      <mesh position={[0, 0.1, 0.2]} castShadow material={wallMat}><boxGeometry args={[1.1, 0.12, 1.1]} /></mesh>
      <mesh position={[-1.1, 0.22, -0.4]} castShadow material={goldMat}><boxGeometry args={[0.55, 0.12, 0.45]} /></mesh>
      <mesh position={[1.05, 0.28, -0.35]} castShadow material={wallMat}><boxGeometry args={[0.7, 0.35, 0.5]} /></mesh>
      <mesh position={[0.1, 0.18, -1.1]} castShadow material={goldMat}><boxGeometry args={[0.9, 0.12, 0.35]} /></mesh>
      <mesh position={[-1.55, 2.0, -0.3]} material={goldMat}><boxGeometry args={[0.05, 0.3, 0.05]} /></mesh>
      <mesh position={[1.55, 2.0, -0.3]} material={goldMat}><boxGeometry args={[0.05, 0.3, 0.05]} /></mesh>
    </group>
  );
}

function Scene() {
  const { scrollYProgress } = useScroll();
  const cameraZ = useTransform(scrollYProgress, [0, 0.45, 1], [8.2, 6.8, 8.8]);
  return (
    <Canvas shadows dpr={[1, 1.7]} camera={{ position: [5.7, 4.4, 8.2], fov: 34 }}>
      <CameraMotion cameraZ={cameraZ} />
      <ambientLight intensity={1.25} />
      <directionalLight position={[5, 8, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 2, -3]} intensity={1.1} color="#d7b879" />
      <Suspense fallback={null}>
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.18}>
          <BuildingModel />
        </Float>
        <Environment preset="city" />
        <ContactShadows position={[0, -0.27, 0]} opacity={0.36} scale={10} blur={2.6} far={4} />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.8} maxPolarAngle={1.45} />
    </Canvas>
  );
}

function CameraMotion({ cameraZ }) {
  useFrame(({ camera }) => {
    const z = cameraZ.get();
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, z, 0.035);
    camera.lookAt(0, 0.85, 0);
  });
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <a className="brand" href="#accueil"><span className="brand-mark">N</span><span>NDIAYE <small>IMMOBILIER</small></span></a>
      <nav className={open ? 'nav nav-open' : 'nav'}>
        <a href="#selection" onClick={() => setOpen(false)}>Propriétés</a>
        <a href="#experience" onClick={() => setOpen(false)}>Notre approche</a>
        <a href="#simulateur" onClick={() => setOpen(false)}>Financement</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <a className="nav-cta" href="#selection">Explorer <ArrowUpRight /></a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X /> : <Menu />}</button>
    </header>
  );
}
function ArrowUpRight(){ return <ArrowRight size={15} />; }

function PropertyCard({ item, saved, onSave }) {
  return (
    <motion.article className="property-card" layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.55 }}>
      <div className="property-image">
        <img src={item.image} alt={item.title} loading="lazy" />
        <span className="property-tag">{item.tag}</span>
        <button className={saved ? 'save saved' : 'save'} onClick={() => onSave(item.id)} aria-label="Ajouter aux favoris"><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
      </div>
      <div className="property-body">
        <div className="property-type">{item.type}</div>
        <h3>{item.title}</h3>
        <p className="property-location"><MapPin size={14} /> {item.city}</p>
        <div className="property-specs"><span><BedDouble size={15} /> {item.beds} ch.</span><span><Bath size={15} /> {item.baths} sdb</span><span><Maximize2 size={14} /> {item.area} m²</span></div>
        <div className="property-bottom"><strong>{money(item.price)}</strong><span className="demo-note">Exemple</span></div>
      </div>
    </motion.article>
  );
}

function App() {
  const [filter, setFilter] = useState('Tous');
  const [saved, setSaved] = useState([]);
  const [price, setPrice] = useState(120000000);
  const [deposit, setDeposit] = useState(24000000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(7.5);
  const [showAll, setShowAll] = useState(false);
  const filtered = properties.filter(p => filter === 'Tous' || p.country === filter);
  const visible = showAll ? filtered : filtered.slice(0, 3);
  const principal = Math.max(0, price - deposit);
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const monthly = monthlyRate === 0 ? principal / months : principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  const toggleSaved = id => setSaved(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);

  return (
    <div className="site-shell">
      <Header />
      <main>
        <section className="hero" id="accueil">
          <div className="hero-grid"></div>
          <div className="hero-copy">
            <div className="eyebrow"><span></span> IMMOBILIER • SÉNÉGAL & INTERNATIONAL</div>
            <h1>Un lieu à vivre.<br /><em>Un patrimoine</em><br />à construire.</h1>
            <p>Découvrez une nouvelle manière d'explorer l'immobilier. Des lieux inspirants, une vision claire et un accompagnement pensé autour de vos projets.</p>
            <div className="hero-actions"><a className="button-gold" href="#selection">Découvrir les propriétés <ArrowRight size={17} /></a><a className="text-link" href="#experience">Notre univers <span>↗</span></a></div>
            <div className="hero-stats"><div><strong>01</strong><span>Une expérience<br />nouvelle</span></div><div><strong>02</strong><span>Sénégal &<br />international</span></div><div><strong>360°</strong><span>Une vision<br />globale</span></div></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="scene-label"><span className="live-dot"></span> ESPACE EN 3D <small>APERÇU INTERACTIF</small></div>
            <div className="scene-canvas"><Scene /></div>
            <div className="scene-caption"><span>ARCHITECTURE / 001</span><strong>La perspective change tout.</strong></div>
            <div className="vertical-index">NDIAYE IMMOBILIER — 2026</div>
          </div>
          <a className="scroll-cue" href="#selection"><span>FAITES DÉFILER</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-band" id="experience">
          <div className="section-kicker">01 / NOTRE VISION</div>
          <div className="intro-content"><h2>L'immobilier mérite<br />une <em>autre perspective.</em></h2><div><p>Un projet immobilier est plus qu'une adresse. C'est un choix de vie, une ambition, un investissement. NDIAYE IMMOBILIER vous propose un espace clair pour explorer les possibilités au Sénégal et au-delà.</p><a className="under-link" href="#selection">Explorer la sélection <ArrowRight size={15} /></a></div></div>
        </section>

        <section className="listings section-pad" id="selection">
          <div className="section-heading"><div><div className="section-kicker">02 / SÉLECTION</div><h2>Des espaces qui<br /><em>vous ressemblent.</em></h2></div><p>Une sélection de démonstration pour présenter l'expérience. Les biens et prix affichés ne constituent pas des offres réelles.</p></div>
          <div className="filter-row"><div className="filter-title"><SlidersHorizontal size={15} /> Explorer par destination</div><div className="filters">{['Tous', 'Sénégal', 'International'].map(f => <button key={f} onClick={() => {setFilter(f);setShowAll(false);}} className={filter === f ? 'filter active' : 'filter'}>{f}</button>)}</div></div>
          <motion.div layout className="property-grid">{visible.map(item => <PropertyCard key={item.id} item={item} saved={saved.includes(item.id)} onSave={toggleSaved} />)}</motion.div>
          <div className="listing-foot"><span>{visible.length} propriétés de démonstration</span><button className="outline-button" onClick={() => setShowAll(!showAll)}>{showAll ? 'Réduire' : 'Voir toute la sélection'} <ArrowRight size={15} /></button></div>
        </section>

        <section className="manifesto">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85" alt="Architecture contemporaine" loading="lazy" /><div className="image-stamp">N / I</div></div>
          <div className="manifesto-copy"><div className="section-kicker">03 / L'EXPÉRIENCE NDIAYE</div><h2>Plus qu'une visite.<br /><em>Une projection.</em></h2><p>Explorez les volumes, imaginez votre quotidien et comparez les opportunités. Notre ambition : rendre votre recherche plus fluide, plus visuelle et plus éclairée.</p><div className="manifesto-points"><div><Sparkles /><span><b>Une expérience soignée</b><small>Une présentation claire et immersive.</small></span></div><div><Globe2 /><span><b>Une vision ouverte</b><small>Des inspirations au Sénégal et ailleurs.</small></span></div><div><Building2 /><span><b>Un projet à votre mesure</b><small>Résidentiel, investissement ou patrimoine.</small></span></div></div></div>
        </section>

        <section className="calculator-section section-pad" id="simulateur">
          <div className="section-heading"><div><div className="section-kicker">04 / SIMULATEUR</div><h2>Donnez forme à<br /><em>votre projet.</em></h2></div><p>Estimez une mensualité indicative selon le montant, votre apport et la durée envisagée.</p></div>
          <div className="calculator-card">
            <div className="calculator-controls">
              <div className="calc-head"><Calculator size={19} /><span>SIMULATEUR DE FINANCEMENT</span></div>
              <label>Prix du bien <strong>{money(price)}</strong><input type="range" min="20000000" max="500000000" step="5000000" value={price} onChange={e => setPrice(+e.target.value)} /></label>
              <label>Apport personnel <strong>{money(deposit)}</strong><input type="range" min="0" max={Math.max(10000000, price * .8)} step="1000000" value={Math.min(deposit, price * .8)} onChange={e => setDeposit(+e.target.value)} /></label>
              <div className="calc-two"><label>Durée<select value={years} onChange={e => setYears(+e.target.value)}><option value="10">10 ans</option><option value="15">15 ans</option><option value="20">20 ans</option><option value="25">25 ans</option></select></label><label>Taux annuel estimé<input className="rate-input" type="number" min="0" max="25" step=".1" value={rate} onChange={e => setRate(Math.max(0, Math.min(25, +e.target.value)))} /></label></div>
              <p className="calc-disclaimer">Simulation indicative uniquement. Le taux, les frais et les conditions doivent être confirmés auprès d'un établissement financier.</p>
            </div>
            <div className="calculator-result"><span className="result-label">MENSUALITÉ ESTIMÉE</span><div className="monthly">{money(Math.round(monthly))}</div><div className="result-line"><span>Montant à financer</span><b>{money(principal)}</b></div><div className="result-line"><span>Apport personnel</span><b>{money(deposit)}</b></div><div className="result-line"><span>Durée</span><b>{years} ans</b></div><div className="result-divider"></div><p>Cette estimation ne vaut ni accord de crédit ni offre bancaire.</p><a href="#contact" className="button-gold">Parler de mon projet <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="closing" id="contact"><div className="closing-glow"></div><div className="section-kicker">05 / PROCHAINE ÉTAPE</div><h2>Le prochain chapitre<br />commence par <em>un lieu.</em></h2><p>Vous avez un projet immobilier au Sénégal ou à l'international ? Préparons ensemble la suite.</p><a href="mailto:" className="button-gold" onClick={e => e.preventDefault()}>Coordonnées à configurer <ArrowRight size={16} /></a><small>Les coordonnées officielles seront ajoutées après validation.</small></section>
      </main>
      <footer className="footer"><a className="brand" href="#accueil"><span className="brand-mark">N</span><span>NDIAYE <small>IMMOBILIER</small></span></a><span>© 2026 NDIAYE IMMOBILIER. Tous droits réservés.</span><a href="#accueil">Retour en haut ↑</a></footer>
    </div>
  );
}
export default App;