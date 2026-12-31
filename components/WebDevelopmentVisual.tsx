import { ArrowUpRight, CheckCircle2, Globe, LayoutGrid, Menu, MousePointer2, ShieldCheck, Terminal, Zap } from "lucide-react";
import styles from "./WebDevelopmentVisual.module.css";

/** Original, decorative responsive layout illustration. Not a client project or product screenshot. */
export default function WebDevelopmentVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden="true" className={`${styles.scene} ${compact ? styles.compact : ""}`}>
      <div className={styles.grid} />
      <div className={styles.halo} />
      <div className={styles.desktop}>
        <div className={styles.browserBar}>
          <span className={styles.browserDots}><i/><i/><i/></span>
          <span className={styles.address}><Globe size={10}/> Website preview</span>
          <ArrowUpRight size={12}/>
        </div>
        <div className={styles.screen}>
          <div className={styles.screenNav}><div className={styles.brand}><span/><b>Your brand</b></div><div className={styles.navLines}><i/><i/><i/></div><span className={styles.smallCta}/></div>
          <div className={styles.screenHero}>
            <div className={styles.screenText}><span className={styles.heroLine}/><b>Designed<br/>to make<br/>an impact.</b><span className={styles.copyLine}/><span className={styles.copyLineShort}/><span className={styles.screenCta}>Explore <ArrowUpRight size={10}/></span></div>
            <div className={styles.screenGraphic}><div/><div/><div/><div/><div/></div>
          </div>
          <div className={styles.screenCards}>
            <div><LayoutGrid size={12}/><i/><i/></div><div><Zap size={12}/><i/><i/></div><div><ShieldCheck size={12}/><i/><i/></div>
          </div>
        </div>
      </div>
      <div className={styles.phone}>
        <div className={styles.phoneNotch}/>
        <div className={styles.phoneNav}><span/><Menu size={10}/></div>
        <div className={styles.phoneArt}><i/><i/><i/></div>
        <b>Built for every screen.</b><div className={styles.phoneCopy}/><div className={styles.phoneCopyShort}/><span className={styles.phoneCta}/>
      </div>
      <div className={styles.codeBadge}><Terminal size={17}/><span>Custom-built<br/><b>web experiences</b></span></div>
      <div className={styles.readyBadge}><CheckCircle2 size={16}/><span>Responsive design</span></div>
      <MousePointer2 className={styles.cursor} size={20}/>
    </div>
  );
}
