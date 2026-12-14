/**
 * Landing page styles (ported from demo/partner-portal/index.html), scoped under `.zpp`.
 * Kept in a .ts module and injected via <LandingStyles /> so globals.css stays untouched.
 */
export const landingCss = `
.zpp{
  --accent:#FF6B35; --accent-dark:#E85A24; --accent-tint:#FFF1EB; --accent-tint-2:#FFE0D3;
  --ink:#1F2937; --ink-2:#6B7280; --ink-3:#9CA3AF;
  --bg:#FFFFFF; --bg-2:#F9FAFB; --bg-3:#F3F4F6; --line:#E5E7EB;
  --footer:#202020;
  --font:Figtree,-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;
  --shadow-md:0 4px 6px rgba(0,0,0,.1); --shadow-lg:0 10px 40px rgba(0,0,0,.15);
}
@layer base{.zpp *{box-sizing:border-box;margin:0}}
html{scroll-behavior:smooth}
.zpp{font-family:var(--font);color:var(--ink);background:var(--bg);line-height:1.5;-webkit-font-smoothing:antialiased;min-height:100%}
.zpp h1,.zpp h2,.zpp h3,.zpp h4{font-weight:700}
.zpp a{color:inherit;text-decoration:none}
.zpp .wrap{max-width:1200px;margin:0 auto;padding:0 24px}
.zpp .btn{display:inline-flex;align-items:center;gap:8px;font:600 14px var(--font);padding:11px 22px;border-radius:8px;border:1px solid transparent;cursor:pointer;transition:.15s}
.zpp .btn-primary{background:var(--accent);color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.zpp .btn-primary:hover{background:var(--accent-dark)}
.zpp .btn-outline{border-color:var(--line);color:var(--ink);background:#fff}
.zpp .btn-outline:hover{border-color:var(--ink-3)}
.zpp .btn-ghost{color:var(--ink);padding:11px 14px}
.zpp .btn-ghost:hover{color:var(--accent-dark)}
.zpp header{position:sticky;top:0;z-index:10;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.zpp .nav{height:64px;display:flex;align-items:center;justify-content:space-between}
.zpp .brand{display:flex;align-items:center;gap:12px}
.zpp .brand img{height:30px}
.zpp .brand span{font-size:12px;font-weight:600;color:var(--ink-2);border-left:1px solid var(--line);padding-left:12px}
.zpp .links{display:flex;gap:28px;font-size:14px;font-weight:500;color:var(--ink-2)}
.zpp .links a:hover{color:var(--ink)}
.zpp .actions{display:flex;gap:8px}
.zpp .hero{background:linear-gradient(180deg,var(--accent-tint),#fff 90%)}
.zpp .hero .wrap{display:grid;grid-template-columns:1.3fr .7fr;gap:48px;align-items:center;padding-top:56px;padding-bottom:48px}
.zpp h1{font-size:50px;line-height:1.1;letter-spacing:-.02em}
.zpp h1 em{font-style:normal;color:var(--accent)}
.zpp .lead{font-size:18px;color:var(--ink-2);margin-top:18px;max-width:600px}
.zpp .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.zpp .card{background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow-lg);padding:20px}
.zpp .card-h{display:flex;justify-content:space-between;font-size:14px;font-weight:600}
.zpp .card-h small{font-weight:400;color:var(--ink-3);font-size:11px}
.zpp .earn{margin-top:14px;background:var(--accent-tint);border-radius:12px;padding:14px 16px}
.zpp .earn small{font-size:12px;color:var(--ink-2)}
.zpp .earn b{display:block;font-size:30px;color:var(--accent-dark);letter-spacing:-.01em}
.zpp .earn .split{display:flex;gap:16px;font-size:12px;color:var(--ink-2);margin-top:2px}
.zpp .earn .split span b{display:inline;font-size:12px;color:var(--ink)}
.zpp .rm{display:flex;align-items:center;gap:12px;margin-top:12px;border:1px solid var(--line);border-radius:12px;padding:12px}
.zpp .avatar{width:40px;height:40px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700;flex:none}
.zpp .rm div small{display:block;font-size:11px;color:var(--ink-2)}
.zpp .rm div b{font-size:14px}
.zpp .rm .dot{margin-left:auto;font-size:12px;color:#047857;font-weight:600;white-space:nowrap}
.zpp .rm .dot::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#10B981;margin-right:6px}
.zpp .rows{margin-top:12px;display:grid;gap:8px}
.zpp .row{display:flex;justify-content:space-between;align-items:center;border:1px solid var(--bg-3);border-radius:10px;padding:8px 12px;font-size:13px}
.zpp .row small{display:block;color:var(--ink-2);font-size:11px}
.zpp .pill{font-size:11px;font-weight:600;border-radius:999px;padding:3px 9px}
.zpp .p-ok{background:#D1FAE5;color:#047857}
.zpp .p-wait{background:#FEF3C7;color:#B45309}
.zpp .p-act{background:var(--accent-tint-2);color:var(--accent-dark)}
.zpp .trust{background:#fff;padding-bottom:8px}
.zpp .trust .wrap{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);border-radius:14px;background:#fff;box-shadow:var(--shadow-md);max-width:1152px;width:calc(100% - 48px);padding:0}
.zpp .t{padding:20px 24px;border-right:1px solid var(--line)}
.zpp .t:last-child{border-right:0}
.zpp .t b{display:block;font-size:30px;line-height:1.1;color:var(--ink);letter-spacing:-.01em}
.zpp .t b i{font-style:normal;color:var(--accent)}
.zpp .t span{font-size:13px;color:var(--ink-2)}
.zpp section.block{padding:56px 0}
.zpp section.alt{background:var(--bg-2)}
.zpp .eyebrow{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.zpp h2{font-size:34px;letter-spacing:-.01em;margin-top:8px;line-height:1.2}
.zpp .sub{color:var(--ink-2);margin-top:10px;max-width:620px}
.zpp .center{text-align:center}
.zpp .center .sub{margin-left:auto;margin-right:auto}
.zpp .hl2{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:36px;text-align:left}
.zpp .big{border-radius:18px;padding:32px;border:1px solid var(--line);background:#fff;display:flex;gap:20px;align-items:flex-start}
.zpp .big.a{background:linear-gradient(135deg,var(--accent-tint),#fff 70%);border-color:var(--accent-tint-2)}
.zpp .big .bi{width:52px;height:52px;flex:none;border-radius:14px;background:var(--accent);color:#fff;display:grid;place-items:center;font-size:24px;font-weight:700}
.zpp .big.b .bi{background:var(--ink)}
.zpp .big .k{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-dark)}
.zpp .big h3{font-size:24px;line-height:1.25;margin-top:6px;letter-spacing:-.01em;color:var(--ink)}
.zpp .big p{margin-top:8px;font-size:15px;color:var(--ink-2)}
.zpp .big ul{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:8px}
.zpp .big li{font-size:14px;font-weight:500;display:flex;gap:10px;align-items:center}
.zpp .big li::before{content:"✓";width:20px;height:20px;flex:none;border-radius:50%;background:var(--accent-tint-2);color:var(--accent-dark);font-size:12px;font-weight:700;display:grid;place-items:center}
.zpp .grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px;text-align:left}
.zpp .tile{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;transition:.15s}
.zpp .tile:hover{box-shadow:var(--shadow-md);border-color:var(--accent-tint-2)}
.zpp .ico{width:38px;height:38px;border-radius:10px;background:var(--accent-tint);color:var(--accent);display:grid;place-items:center;font-size:18px}
.zpp .tile h3{font-size:15px;margin-top:12px}
.zpp .tile p{font-size:13px;color:var(--ink-2);margin-top:6px}
.zpp .prods{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:32px;text-align:left}
.zpp .prod{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-size:13px;font-weight:600}
.zpp .prod i{font-style:normal;width:32px;height:32px;flex:none;border-radius:8px;background:var(--accent-tint);display:grid;place-items:center}
.zpp .partner{background:linear-gradient(180deg,var(--accent-tint),var(--accent-tint-2));border-top:1px solid var(--accent-tint-2);border-bottom:1px solid var(--accent-tint-2)}
.zpp .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:36px;text-align:left;position:relative}
.zpp .step{background:#fff;border-radius:18px;padding:28px;box-shadow:var(--shadow-md);position:relative}
.zpp .step:not(:last-child)::after{content:"→";position:absolute;right:-20px;top:50%;transform:translateY(-50%);z-index:2;width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font-size:14px}
.zpp .num{width:44px;height:44px;border-radius:12px;background:var(--accent);color:#fff;font-weight:700;font-size:20px;display:grid;place-items:center}
.zpp .step h3{margin-top:16px;font-size:19px}
.zpp .step p{margin-top:6px;font-size:14px;color:var(--ink-2)}
.zpp .step .tag{display:inline-block;margin-top:14px;font-size:12px;font-weight:700;color:var(--accent-dark);background:var(--accent-tint);border-radius:999px;padding:4px 12px}
.zpp .partner .cta{justify-content:center;margin-top:32px}
.zpp .faq{max-width:820px;margin:32px auto 0;text-align:left;display:grid;gap:10px}
.zpp .faq details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:0 20px}
.zpp .faq details[open]{border-color:var(--accent-tint-2);box-shadow:var(--shadow-md)}
.zpp .faq summary{cursor:pointer;list-style:none;font-weight:600;font-size:15px;padding:16px 0;display:flex;justify-content:space-between;gap:16px;align-items:center}
.zpp .faq summary::-webkit-details-marker{display:none}
.zpp .faq summary::after{content:"+";font-size:22px;color:var(--accent);line-height:1}
.zpp .faq details[open] summary::after{content:"–"}
.zpp .faq details p{font-size:14px;color:var(--ink-2);padding:0 0 16px}
.zpp .final{background:var(--ink);color:#fff;border-radius:20px;padding:44px 32px;text-align:center}
.zpp .final h2{margin:0}
.zpp .final p{color:#D1D5DB;margin:10px auto 24px;max-width:520px}
.zpp .final .cta{justify-content:center;margin:0}
.zpp .final .btn-outline{background:transparent;color:#fff;border-color:#4B5563}
.zpp .final .btn-outline:hover{border-color:#fff}
.zpp footer{background:var(--footer);color:#fff;padding:56px 0 28px;margin-top:56px}
.zpp .f-top{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.zpp .f-top img{height:34px;background:#fff;padding:8px 12px;border-radius:8px;box-sizing:content-box}
.zpp .f-cols{display:grid;grid-template-columns:repeat(4,1fr) 1.6fr;gap:32px;margin-top:36px;padding-bottom:32px;border-bottom:1px solid #3a3a3a}
.zpp .f-cols h4{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#fff;font-weight:600}
.zpp .f-cols a,.zpp .f-cols p{display:block;font-size:13px;color:#9CA3AF;margin-top:12px}
.zpp .f-cols a:hover{color:#fff}
.zpp .f-cols .lbl{color:#fff;font-weight:600;margin-top:16px}
.zpp .f-legal{display:flex;gap:20px;flex-wrap:wrap;font-size:13px;color:#9CA3AF;padding:20px 0}
.zpp .f-legal a:hover{color:#fff}
.zpp .f-disc{font-size:11.5px;line-height:1.6;color:#8b8f97;display:grid;gap:10px}
.zpp .f-bot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:24px;padding-top:20px;border-top:1px solid #3a3a3a;font-size:12px;color:#9CA3AF}
.zpp .social{display:flex;gap:14px}
.zpp .social a:hover{color:#fff}
.zpp .logos{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin-top:32px}
.zpp .logo{height:84px;display:grid;place-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px;font-weight:700;font-size:16px;color:var(--ink);letter-spacing:-.01em;text-align:center;transition:.15s}
.zpp .logo:hover{box-shadow:var(--shadow-md);border-color:var(--accent-tint-2)}
.zpp .logo img{max-height:44px;max-width:100%;object-fit:contain}
.zpp .logo.more{background:var(--accent-tint);border-color:var(--accent-tint-2);color:var(--accent-dark)}
@media(max-width:1000px){
  .zpp .hero .wrap{grid-template-columns:1fr}
  .zpp h1{font-size:38px}
  .zpp h1 br{display:none}
  .zpp .links{display:none}
  .zpp .trust .wrap{grid-template-columns:repeat(2,1fr)}
  .zpp .t:nth-child(2){border-right:0}
  .zpp .t:nth-child(-n+2){border-bottom:1px solid var(--line)}
  .zpp .hl2{grid-template-columns:1fr}
  .zpp .steps{grid-template-columns:1fr}
  .zpp .step:not(:last-child)::after{display:none}
  .zpp .grid4{grid-template-columns:repeat(2,1fr)}
  .zpp .prods{grid-template-columns:repeat(2,1fr)}
  .zpp .f-cols{grid-template-columns:repeat(2,1fr)}
  .zpp .logos{grid-template-columns:repeat(3,1fr)}
}
`;
