import { Link } from "react-router-dom";
import { ArrowUpRight, Users, FolderKanban, Sparkles, Search, ShieldCheck, Code2 } from "lucide-react";

function Home() {
  return (
    <div className="tf-home min-h-screen text-white">
      <header className="tf-header">
        <Link to="/" className="tf-brand"><span className="tf-mark"><Code2 size={19}/></span> Team<span>Forge</span></Link>
        <nav className="tf-nav"><a href="#features">Features</a><a href="#how-it-works">How it works</a></nav>
        <div className="tf-actions"><Link className="tf-login" to="/login">Log in</Link><Link className="tf-cta small" to="/register">Get started <ArrowUpRight size={16}/></Link></div>
      </header>

      <main className="tf-hero">
        <div className="tf-copy">
          <div className="tf-eyebrow"><Sparkles size={14}/> BUILT FOR STUDENT COLLABORATION</div>
          <h1>Great projects start with <span>the right team.</span></h1>
          <p className="tf-lead">Find people who complement your skills, discover exciting projects, and turn your ideas into something real — together.</p>
          <div className="tf-hero-actions"><Link to="/register" className="tf-cta">Find your team <ArrowUpRight size={18}/></Link><Link to="/login" className="tf-secondary">I already have an account</Link></div>
          <div className="tf-proof"><span><ShieldCheck size={16}/> Student-focused</span><span><Users size={16}/> Skill-based discovery</span></div>
        </div>
        <div className="tf-visual" aria-label="TeamForge collaboration preview">
          <div className="tf-orbit orbit-one"></div><div className="tf-orbit orbit-two"></div>
          <div className="tf-preview">
            <div className="tf-preview-top"><div><span className="tf-dot"></span><span className="tf-dot"></span><span className="tf-dot"></span></div><span>TEAM WORKSPACE</span></div>
            <div className="tf-preview-title">Build something<br/><b>remarkable.</b></div>
            <div className="tf-project">
              <div className="tf-project-icon"><FolderKanban size={20}/></div>
              <div><b>Campus Connect</b><small>Web application · Open team</small></div><span className="tf-open">Open</span>
            </div>
            <div className="tf-team-label">YOUR SKILL MIX</div>
            <div className="tf-skill-list"><span>React</span><span>UI/UX</span><span>Python</span><span>Cloud</span></div>
            <div className="tf-member-row"><div className="tf-avatars"><i>AK</i><i>SR</i><i>MJ</i><i>+2</i></div><small>Collaborate with your next team</small></div>
          </div>
          <div className="tf-float"><Search size={16}/><span>Discover your people</span></div>
          <div className="tf-float second"><Users size={16}/><span>Build together</span></div>
        </div>
      </main>

      <section className="tf-features" id="features">
        <div className="tf-section-heading"><span>ONE PLACE. MANY POSSIBILITIES.</span><h2>Everything you need to find your <em>people.</em></h2></div>
        <div className="tf-feature-grid">
          <article><div className="tf-feature-icon"><Users/></div><h3>Meet skilled students</h3><p>Discover collaborators by skills, interests, and academic background.</p></article>
          <article><div className="tf-feature-icon"><FolderKanban/></div><h3>Explore real projects</h3><p>Browse ideas, understand team requirements, and find projects worth building.</p></article>
          <article><div className="tf-feature-icon"><Sparkles/></div><h3>Make collaboration easy</h3><p>Send join requests and manage your project team in one organized space.</p></article>
        </div>
      </section>
      <section className="tf-bottom" id="how-it-works"><div><span>YOUR NEXT COLLABORATION STARTS HERE</span><h2>Bring your skills.<br/><em>Build what’s next.</em></h2></div><Link to="/register" className="tf-cta">Create your account <ArrowUpRight size={18}/></Link></section>
      <footer className="tf-footer"><span className="tf-brand">Team<span>Forge</span></span><small>Build Together. Achieve Together.</small><small>© {new Date().getFullYear()} TeamForge</small></footer>
      <style>{`
        .tf-home{background:radial-gradient(ellipse at 76% 18%,rgba(106,75,206,.22),transparent 32%),radial-gradient(ellipse at 8% 55%,rgba(37,105,148,.12),transparent 30%),#090c18;font-family:'DM Sans',sans-serif}
        .tf-header{height:82px;max-width:1160px;margin:auto;padding:0 28px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.07)}
        .tf-brand{font:800 21px Manrope,sans-serif;letter-spacing:-1px;display:flex;align-items:center;gap:9px}.tf-brand>span:last-child{color:#aa95ff;margin-left:-9px}
        .tf-mark{width:32px;height:32px;border-radius:10px;background:linear-gradient(140deg,#9274f5,#5941b7);display:grid;place-items:center;color:white}
        .tf-nav,.tf-actions{display:flex;align-items:center;gap:30px}.tf-nav a,.tf-login{font-size:13px;color:#aab1c5}.tf-nav a:hover,.tf-login:hover{color:white}
        .tf-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 20px;border-radius:11px;background:linear-gradient(135deg,#8766ed,#6045c4);font-weight:700;font-size:14px;box-shadow:0 12px 30px #6344bd35}.tf-cta:hover{filter:brightness(1.12);transform:translateY(-2px)}.tf-cta.small{padding:11px 15px;font-size:13px}
        .tf-hero{max-width:1160px;margin:auto;padding:100px 28px 112px;display:grid;grid-template-columns:1.05fr .95fr;gap:65px;align-items:center;min-height:610px}
        .tf-eyebrow,.tf-section-heading>span,.tf-bottom>div>span{font-size:10px;letter-spacing:2px;font-weight:800;color:#b8a7ff;display:flex;align-items:center;gap:9px}
        .tf-copy h1{font:800 clamp(42px,5.4vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-3px;margin:22px 0;color:#f8f8ff;max-width:640px}.tf-copy h1 span,.tf-section-heading em,.tf-bottom em{font-style:normal;color:#a991ff}
        .tf-lead{font-size:16px;line-height:1.85;color:#a3acc1;max-width:520px;margin:0}
        .tf-hero-actions{display:flex;align-items:center;gap:24px;margin-top:32px;flex-wrap:wrap}.tf-secondary{font-size:13px;color:#c2c7d5}.tf-secondary:hover{color:#b5a0ff}
        .tf-proof{display:flex;gap:23px;margin-top:43px;flex-wrap:wrap}.tf-proof span{display:flex;gap:8px;align-items:center;color:#8993aa;font-size:12px}.tf-proof svg{color:#a991ff}
        .tf-visual{min-height:420px;position:relative;display:grid;place-items:center}.tf-orbit{position:absolute;border:1px solid rgba(166,143,255,.13);border-radius:50%;width:410px;height:410px}.orbit-two{width:330px;height:330px;border-style:dashed}
        .tf-preview{position:relative;width:min(390px,100%);padding:23px;border-radius:20px;border:1px solid rgba(185,171,255,.2);background:linear-gradient(145deg,rgba(30,34,61,.96),rgba(16,21,40,.97));box-shadow:0 35px 90px #0008,0 0 65px #7756d51c;transform:rotate(-2deg)}
        .tf-preview-top{display:flex;justify-content:space-between;align-items:center;padding-bottom:20px;border-bottom:1px solid #ffffff12}.tf-preview-top>div{display:flex;gap:5px}.tf-dot{width:6px;height:6px;border-radius:50%;background:#7d6abf}.tf-preview-top>span{font-size:8px;letter-spacing:1.8px;color:#7f8aa5}
        .tf-preview-title{font:700 27px/1.2 Manrope,sans-serif;margin:23px 0 20px}.tf-preview-title b{color:#b39fff}
        .tf-project{display:flex;align-items:center;gap:12px;padding:13px;background:#ffffff08;border:1px solid #ffffff0c;border-radius:12px}.tf-project-icon,.tf-feature-icon{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:#8b6af52a;color:#b8a5ff}.tf-project b{font-size:12px;display:block}.tf-project small{font-size:10px;color:#8994aa;display:block;margin-top:4px}.tf-open{margin-left:auto;color:#b9a5ff;font-size:10px;background:#8b6af522;padding:6px 9px;border-radius:6px}
        .tf-team-label{font-size:9px;letter-spacing:1.7px;color:#8792aa;margin:22px 0 11px}.tf-skill-list{display:flex;gap:7px;flex-wrap:wrap}.tf-skill-list span{font-size:10px;color:#cfc4ff;padding:7px 10px;background:#8d72e522;border:1px solid #a58cf52a;border-radius:7px}
        .tf-member-row{display:flex;align-items:center;gap:12px;margin-top:23px;padding-top:17px;border-top:1px solid #ffffff12}.tf-avatars{display:flex;padding-left:4px}.tf-avatars i{font-style:normal;width:27px;height:27px;border-radius:50%;display:grid;place-items:center;background:#53467d;border:2px solid #1b2037;margin-left:-4px;font-size:8px}.tf-avatars i:nth-child(2){background:#37677b}.tf-avatars i:nth-child(3){background:#875d70}.tf-avatars i:nth-child(4){background:#343c58}.tf-member-row small{font-size:9px;color:#8994aa}
        .tf-float{position:absolute;top:70px;right:-8px;display:flex;align-items:center;gap:9px;padding:12px 15px;border-radius:11px;background:#202641;border:1px solid #ffffff19;box-shadow:0 15px 30px #0005;font-size:11px;color:#d8d9eb}.tf-float svg{color:#b39fff}.tf-float.second{top:auto;right:auto;bottom:53px;left:-17px}
        .tf-features{border-top:1px solid #ffffff0c;border-bottom:1px solid #ffffff0c;background:#ffffff03;padding:82px 28px 88px}.tf-section-heading{text-align:center;max-width:600px;margin:0 auto 40px}.tf-section-heading>span{justify-content:center}.tf-section-heading h2,.tf-bottom h2{font:750 clamp(28px,3.5vw,40px)/1.2 Manrope,sans-serif;letter-spacing:-1.6px;margin:15px 0 0}
        .tf-feature-grid{max-width:1100px;margin:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.tf-feature-grid article{padding:27px;border-radius:16px;border:1px solid #ffffff12;background:linear-gradient(145deg,#171c31aa,#111729aa)}.tf-feature-icon{margin-bottom:20px}.tf-feature-grid h3{font:700 17px Manrope;margin:0 0 9px}.tf-feature-grid p{font-size:13px;line-height:1.75;color:#929cb2;margin:0}
        .tf-bottom{max-width:1100px;margin:auto;padding:78px 28px;display:flex;justify-content:space-between;align-items:center;gap:30px}.tf-bottom h2{font-size:36px}.tf-footer{max-width:1160px;margin:auto;border-top:1px solid #ffffff10;padding:25px 28px;display:flex;align-items:center;justify-content:space-between}.tf-footer .tf-brand{font-size:16px}.tf-footer small{font-size:11px;color:#78839b}
        @media(max-width:800px){.tf-hero{grid-template-columns:1fr;padding-top:72px;gap:40px}.tf-copy{text-align:center}.tf-eyebrow,.tf-hero-actions,.tf-proof{justify-content:center}.tf-lead{margin:auto}.tf-visual{min-height:400px}.tf-feature-grid{grid-template-columns:1fr}.tf-bottom{flex-direction:column;text-align:center}.tf-nav{display:none}}
        @media(max-width:480px){.tf-header{height:70px;padding:0 17px}.tf-actions{gap:14px}.tf-login{display:none}.tf-hero{padding:58px 20px 75px}.tf-copy h1{letter-spacing:-2px}.tf-hero-actions{flex-direction:column}.tf-visual{min-height:340px}.tf-orbit{width:320px;height:320px}.orbit-two{width:270px;height:270px}.tf-preview{padding:17px}.tf-float{right:-2px;top:15px}.tf-float.second{left:-3px;bottom:8px}.tf-footer{flex-wrap:wrap;gap:14px}.tf-footer small:last-child{width:100%}}
      `}</style>
    </div>
  );
}

export default Home;
