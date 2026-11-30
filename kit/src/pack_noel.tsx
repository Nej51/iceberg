import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useT, sp, lin, Scene, fontCss, ELEC, YEL, TS, Background, Glass, Icon, Phone, ZoomPhone, HiBox, CoverTitle, Finish, Caption, CapData, HookPunch, Pill, Stamp, Glow} from './lib';
import cap from './st_pack.json';
// Pub du pack « Noël rose pain d'épices » (30/11/2026), voix féminine de Nej, format complice, lien en bio (demandé par Nej)
export const PK_TOTAL = 55.62;
const PINK = '#FF8FB1';

const Head: React.FC<{t0: number; t1: number; tag: string; a: string; b?: string; c?: string; size?: number}> = ({t0, t1, tag, a, b, c, size = 62}) => {
  const t = useT(); if (t < t0 || t > t1) return null; const k = sp(t, t0, 15); const o = lin(t, t1 - 0.25, t1);
  return <div style={{position: 'absolute', top: 250, left: 60, width: 860, textAlign: 'center', opacity: Math.min(1, k * 1.6) * (1 - o), transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{fontFamily: 'Int', fontWeight: 600, fontSize: 32, letterSpacing: 9, color: ELEC}}>{tag}</div>
    <div style={{fontFamily: 'Pop', fontWeight: 700, fontSize: size, lineHeight: 1.12, color: '#fff', marginTop: 14, textShadow: TS}}>{a}{b && <span style={{color: PINK}}>{b}</span>}{c}</div>
  </div>;
};
const Big: React.FC<{t0: number; t1: number; top?: number; children: React.ReactNode; size?: number}> = ({t0, t1, top = 640, children, size = 86}) => {
  const t = useT(); if (t < t0 || t > t1) return null; const k = sp(t, t0, 13); const o = lin(t, t1 - 0.25, t1);
  return <div style={{position: 'absolute', top, left: 60, width: 900, textAlign: 'center', fontFamily: 'Pop', fontWeight: 700, fontSize: size, lineHeight: 1.15, color: '#fff', textShadow: TS,
    transform: `scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 1.5) * (1 - o)}}>{children}</div>;
};
// image qui arrive avec un ressort, coins arrondis, flotte doucement
const Card: React.FC<{src: string; t0: number; x: number; y: number; w: number; r?: number; rot?: number; ph?: number}> = ({src, t0, x, y, w, r = 44, rot = 0, ph = 0}) => {
  const t = useT(); if (t < t0) return null; const k = sp(t, t0, 12);
  return <Img src={staticFile(src)} style={{position: 'absolute', left: x - w / 2, top: y + 8 * Math.sin(t * 1.8 + ph), width: w, borderRadius: r,
    transform: `scale(${0.6 + 0.4 * k}) rotate(${rot * k + (1 - k) * -12}deg)`, opacity: Math.min(1, k * 1.8), boxShadow: '0 40px 90px rgba(0,0,0,0.55), 0 0 0 2px rgba(255,255,255,0.12)'}} />;
};
// compteur qui grimpe jusqu'à une vraie valeur
const Count: React.FC<{t0: number; t1: number; to: number; top: number}> = ({t0, t1, to, top}) => {
  const t = useT(); if (t < t0) return null; const k = sp(t, t0, 13); const v = Math.round(to * (1 - Math.pow(1 - lin(t, t0, t1), 3)));
  return <div style={{position: 'absolute', top, left: 0, width: 1080, textAlign: 'center', transform: `scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 2)}}>
    <div style={{fontFamily: 'Pop', fontWeight: 700, fontSize: 260, lineHeight: 1, color: '#fff', textShadow: `0 0 60px ${ELEC}, ${TS}`}}>{v}</div>
    <div style={{fontFamily: 'Pop', fontWeight: 700, fontSize: 80, color: PINK, textShadow: TS, marginTop: 6}}>icônes</div>
  </div>;
};
// mur d'icônes qui défile lentement derrière
const Mosaic: React.FC<{t0: number}> = ({t0}) => {
  const t = useT(); const y = -120 - (t - t0) * 60;
  return <AbsoluteFill style={{overflow: 'hidden', opacity: 0.55}}>
    <Img src={staticFile('pk_mosaic.png')} style={{position: 'absolute', left: (1080 - 1140) / 2, top: y, width: 1140, transform: 'rotate(-8deg) scale(1.15)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 40% at 50% 45%, rgba(5,6,20,0.85), rgba(5,6,20,0.35) 70%, rgba(5,6,20,0.7))'}} />
  </AbsoluteFill>;
};
// cases cochées (vraies infos du pack)
const Checks: React.FC<{items: [number, string][]; top: number}> = ({items, top}) => {
  const t = useT();
  return <>{items.map(([a, s], i) => { if (t < a) return null; const k = sp(t, a, 12);
    return <Glass key={i} style={{left: 130, top: top + i * 150, width: 820, height: 118, borderRadius: 60, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', boxSizing: 'border-box',
      transform: `translateX(${(1 - k) * -120}px)`, opacity: Math.min(1, k * 1.6)}}>
      <Img src={staticFile('check_mark_button_3d.png')} style={{width: 74, height: 74}} />
      <div style={{fontFamily: 'Pop', fontWeight: 700, fontSize: 46, color: '#fff', whiteSpace: 'nowrap'}}>{s}</div></Glass>; })}</>;
};

export const Video: React.FC = () => {
  const t = useT();
  const apps: [number, string][] = [[11.2, 'pki/C01-Instagram.jpg'], [11.94, 'pki/C02-TikTok.jpg'], [12.4, 'pki/C09-Spotify.jpg'], [12.98, 'pki/C08-Netflix.jpg']];
  return <AbsoluteFill style={{background: '#05060f'}}>
    <style>{fontCss}</style>
    <Background />

    {/* COUVERTURE + ACCROCHE (0 -> 5) */}
    <Scene t0={0} t1={5.3}>
      <Glow x={540} y={1150} r={380} color="#ff5c9a" />
      <Phone src="pk_home_rose.jpg" x={540} top={720} w={470} />
      <HookPunch t1={5.2} top={250} size={92} words={[[2.1, 'Ton iPhone'], [2.7, 'en biscuit'], [3.44, 'de Noël', PINK]]} />
      <CoverTitle line="TON IPHONE EN MODE" keyword="NOËL" size={84} />
    </Scene>

    {/* L'ÉCRAN D'ACCUEIL : zoom sur une icône, nœud, roses en sucre (5.4 -> 11.0) */}
    <Scene t0={5.35} t1={10.95}>
      <Head t0={5.4} t1={10.95} tag="REGARDE" a="Chaque icône est " b="un biscuit" />
      <ZoomPhone t0={5.45} src="pk_home_rose.jpg" keys={[[6.8, 1.9, 155, 545], [9.3, 2.6, 83, 520], [10.3, 2.6, 83, 570]]}>
        <HiBox sx={83} sy={544} w={136} h={136} t0={7.0} t1={9.2} />
        <HiBox sx={83} sy={496} w={70} h={36} t0={9.45} t1={10.2} />
        <HiBox sx={83} sy={590} w={124} h={40} t0={10.35} />
      </ZoomPhone>
    </Scene>

    {/* TES APPLIS (11.0 -> 15.5) */}
    <Scene t0={11.0} t1={15.5}>
      <Head t0={11.05} t1={15.5} tag="TOUTES TES APPLIS" a="En version " b="de Noël" />
      {apps.map(([a, src], i) => <Card key={src} src={src} t0={a} x={i % 2 ? 750 : 330} y={i < 2 ? 560 : 1000} w={380} r={86} rot={i % 2 ? 4 : -4} ph={i} />)}
    </Scene>

    {/* 3 COULEURS (15.55 -> 20.3) */}
    <Scene t0={15.55} t1={20.3}>
      <Head t0={15.6} t1={20.3} tag="POUR TOUS LES GOÛTS" a="Choisis " b="ta couleur" />
      <Phone src="pk_home_sauge.jpg" x={250} top={640} w={330} t0={17.44} tilt={4} ph={1} />
      <Phone src="pk_home_gb.jpg" x={830} top={640} w={330} t0={18.42} tilt={4} ph={2} />
      <Phone src="pk_home_rose.jpg" x={540} top={560} w={380} t0={16.8} ph={0} />
    </Scene>

    {/* 435 ICÔNES (20.35 -> 22.8) */}
    <Scene t0={20.35} t1={22.8}>
      <Mosaic t0={20.35} />
      <Count t0={20.9} t1={21.9} to={435} top={620} />
    </Scene>

    {/* WIDGETS (22.85 -> 30.9) */}
    <Scene t0={22.85} t1={30.9}>
      <Head t0={22.9} t1={30.9} tag="ENSUITE" a="Les " b="widgets" c=" assortis" />
      <Card src="pk_w_cal.png" t0={24.4} x={330} y={470} w={480} r={56} rot={-3} ph={0} />
      <Card src="pk_w_merry.png" t0={26.76} x={790} y={500} w={340} r={56} rot={4} ph={1} />
      <Card src="pk_w_joyeux.png" t0={27.3} x={810} y={860} w={280} r={50} rot={-2} ph={2} />
      <Card src="pk_w_photo.jpg" t0={28.46} x={440} y={1090} w={640} r={56} rot={2} ph={3} />
    </Scene>

    {/* FONDS D'ÉCRAN (30.95 -> 35.5) */}
    <Scene t0={30.95} t1={35.5}>
      <Head t0={31.0} t1={35.5} tag="ET BIEN SÛR" a="Les " b="fonds d’écran" />
      <Phone src="pk_lock_village.jpg" x={250} top={620} w={320} t0={33.56} tilt={4} ph={1} />
      <Phone src="pk_lock_biscuits.jpg" x={830} top={620} w={320} t0={33.9} tilt={4} ph={2} />
      <Phone src="pk_home_rose.jpg" x={540} top={560} w={370} t0={31.8} ph={0} />
    </Scene>

    {/* COMPLIQUÉ ? PAS DU TOUT (35.55 -> 37.8) */}
    <Scene t0={35.55} t1={37.8}>
      <Big t0={35.6} t1={37.8} top={560} size={104}>Compliqué ?</Big>
      <Stamp t0={36.9} text="PAS DU TOUT" color={ELEC} x={540} y={900} rot={-6} size={80} />
    </Scene>

    {/* RACCOURCIS (37.85 -> 42.5) */}
    <Scene t0={37.85} t1={42.5}>
      <Head t0={37.9} t1={42.5} tag="TOUT S’INSTALLE AVEC" a="L’app " b="Raccourcis" />
      <Checks top={600} items={[[38.8, 'Déjà sur ton iPhone'], [40.0, 'Rien à télécharger'], [41.2, 'Une icône par appli']]} />
    </Scene>

    {/* GUIDE + 5 MINUTES (42.55 -> 47.1) */}
    <Scene t0={42.55} t1={47.1}>
      <Head t0={42.6} t1={47.1} tag="UN GUIDE PAS À PAS" a="Prêt en " b="5 minutes" />
      <Card src="pk_guide1-01.png" t0={42.75} x={330} y={560} w={420} r={28} rot={-5} ph={0} />
      <Card src="pk_guide5-05.png" t0={43.7} x={740} y={640} w={420} r={28} rot={4} ph={1} />
      <Icon src="stopwatch_3d.png" t0={45.0} size={230} x={540} y={1110} />
    </Scene>

    {/* PRIX + LIEN EN BIO (47.15 -> 50.95) */}
    <Scene t0={47.15} t1={50.95}>
      <Glow x={540} y={900} r={360} color="#ff5c9a" />
      <Head t0={47.2} t1={50.95} tag="LE PACK COMPLET" a="Noël rose " b="pain d’épices" size={58} />
      {(() => { const k = sp(t, 48.1, 10); return t >= 48.1 && <div style={{position: 'absolute', top: 560, left: 0, width: 1080, textAlign: 'center', fontFamily: 'Pop', fontWeight: 700, fontSize: 230, color: '#fff',
        transform: `scale(${1.5 - 0.5 * k})`, opacity: Math.min(1, k * 2), textShadow: `0 0 60px ${PINK}, ${TS}`}}>3,99 €</div>; })()}
      <Icon src="wrapped_gift_3d.png" t0={48.4} size={240} x={540} y={1050} />
      <Pill t0={49.8} x={540} y={1330} size={56} border={YEL}>Lien dans ma bio</Pill>
    </Scene>

    {/* QUESTION FIN (51.0 -> 54.4) */}
    <Scene t0={51.0} t1={54.45}>
      <Big t0={51.05} t1={54.45} top={250} size={88}>Tu préfères en <span style={{color: PINK}}>rose</span> ou en <span style={{color: '#7fd6a4'}}>vert</span> ?</Big>
      <Phone src="pk_home_rose.jpg" x={320} top={620} w={350} t0={52.42} tilt={3} ph={0} />
      <Phone src="pk_home_sauge.jpg" x={760} top={620} w={350} t0={52.98} tilt={3} ph={2} />
    </Scene>

    {/* LOGO (54.5 -> fin) */}
    <Scene t0={54.5} t1={PK_TOTAL}>
      <Glow x={540} y={760} r={340} color="#7a2cff" />
      {(() => { const k = sp(t, 54.55, 9); return <Img src={staticFile('logo.png')} style={{position: 'absolute', left: 290, top: 470, width: 500, height: 500, transform: `scale(${k}) rotate(${(1 - k) * -20}deg)`, filter: 'drop-shadow(0 0 40px rgba(110,80,255,0.7))'}} />; })()}
      <Pill t0={54.7} x={540} y={1100} size={46} border="#4fd7ff">@iphoneiceberg</Pill>
    </Scene>

    <Caption data={cap as CapData} from={5.4} until={49.7} top={1330} />
    <Caption data={cap as CapData} from={51.0} until={54.45} top={1330} />
    <Finish total={PK_TOTAL} />
  </AbsoluteFill>;
};
