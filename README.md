<p align="center">
  <a href="https://www.dadiengalfred.com">
    <img src="https://raw.githubusercontent.com/dadiengalfred/dadiengalfred/main/assets/banner.png" width="100%" alt="ALFRED." />
  </a>
</p>

<p align="center">
  <a href="https://readme-typing-svg.demolab.com">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1300&color=FF7A1A&center=true&vCenter=true&random=false&width=760&lines=Full-Stack+%26+Blockchain+Developer;Founder%2C+Xaiden+Labs;Shipping+production+systems+on+Solana;TypeScript+%C2%B7+Rust+%C2%B7+Go+%C2%B7+Node.js" alt="Typing SVG" />
  </a>
</p>

<p align="center">
  <a href="https://www.dadiengalfred.com"><img src="https://img.shields.io/badge/portfolio-dadiengalfred.com-FF7A1A?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:dadiengalfred18@gmail.com"><img src="https://img.shields.io/badge/email-dadiengalfred18%40gmail.com-0c0d0e?style=for-the-badge&logo=gmail&logoColor=FF7A1A" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/dadieng-alfred-5529a926a/"><img src="https://img.shields.io/badge/linkedin-connect-0c0d0e?style=for-the-badge&logo=linkedin&logoColor=FF7A1A" alt="LinkedIn" /></a>
  <a href="https://x.com/dadiengalfred"><img src="https://img.shields.io/badge/x-%40dadiengalfred-0c0d0e?style=for-the-badge&logo=x&logoColor=FF7A1A" alt="X" /></a>
</p>

<p align="center">
  📍 Abuja, Nigeria &nbsp;·&nbsp; 🟢 Available for work &nbsp;·&nbsp; <img src="https://komarev.com/ghpvc/?username=dadiengalfred&style=flat-square&color=ff7a1a&label=profile+views" alt="Profile views" valign="middle" />
</p>

<br />

### About

I'm Alfred, a backend and blockchain engineer, and the founder of **Xaiden Labs**. I build systems designed to hold up under real traffic and real attackers, not just a demo. Proper authentication, audit logging, and error handling are a baseline, not an afterthought.

Most of my current work is on **Solana**: risk engines that read on-chain data and act on it in real time, settlement layers with a public receipt for every outcome, and infrastructure built to stay available when markets move fast. The rest is standard backend engineering, including queues, migrations, rate limiting, and the validation layer that catches the request nobody tested for.

My standard for shipping is simple: I don't release anything I wouldn't trust with my own money or my own server.

<br />

### How I build

- **Defense in depth.** Every input is validated at the boundary, and again at the point of use. A file upload is checked by its actual bytes, not its extension.
- **Audit by default.** Actions that matter are logged with who, when, and from where, before that log is ever needed.
- **Production-ready from day one.** Rate limiting, abuse detection, and automatic lockouts ship with the first release, not a later patch.
- **On-chain data is a source, not an oracle.** Anything built on Solana data is stress-tested against the shock case, not just the happy path.

<br />

### Featured work

<table>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/dadiengalfred/verdict">Verdict</a></h4>
      Resolution layer for Solana prediction markets, with Pyth auto-settlement, bonded optimistic proposals, a staked jury for disputes, and a public receipt for every outcome.
      <br /><br />
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
      <img src="https://img.shields.io/badge/Anchor-512DA8?style=flat-square" />
      <a href="https://verdict-protocol.pro"><img src="https://img.shields.io/badge/live-verdict--protocol.pro-FF7A1A?style=flat-square&logo=vercel&logoColor=white" /></a>
    </td>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/dadiengalfred/Keel">Keel</a></h4>
      Finds hidden risk in a Solana wallet, including shared whales and thin liquidity, stress-tests it against shocks, then paper-trades the exit plan it recommends.
      <br /><br />
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
      <img src="https://img.shields.io/badge/Solana-9945FF?style=flat-square&logo=solana&logoColor=white" />
      <a href="https://keel-dadieng.vercel.app"><img src="https://img.shields.io/badge/live-keel--dadieng.vercel.app-FF7A1A?style=flat-square&logo=vercel&logoColor=white" /></a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/dadiengalfred/WC-2026-HACKATHON">TxODDS World Cup Settlement</a> 🥉</h4>
      <b>3rd place, TxODDS World Cup 2026 Hackathon.</b> Trustless P2P sports bets on Solana: funds lock in a PDA escrow and the program settles by calling TxODDS's on-chain proof verifier. No oracle, no admin, shipped as three apps on one contract.
      <br /><br />
      <img src="https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white" />
      <img src="https://img.shields.io/badge/Anchor-512DA8?style=flat-square" />
      <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
    </td>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/dadiengalfred/solana-intel-agent">SolanaIntelAgent</a> 🥈</h4>
      <b>2nd place, OOBE x Ace Data Cloud Bounty.</b> Autonomous AI agent that discovers, analyses and inscribes Solana intelligence every 10 minutes, paying for each run through an on-chain x402 escrow on mainnet.
      <br /><br />
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
      <img src="https://img.shields.io/badge/Solana-9945FF?style=flat-square&logo=solana&logoColor=white" />
      <a href="https://solana-intel-agent.vercel.app"><img src="https://img.shields.io/badge/live-solana--intel--agent-FF7A1A?style=flat-square&logo=vercel&logoColor=white" /></a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/dadiengalfred/rift-relics">Rift Relics</a></h4>
      Real-time card battler on Solana. Battles run on a MagicBlock Ephemeral Rollup with zero fees and no wallet pop-ups, and MagicBlock VRF reveals each victory card's rarity.
      <br /><br />
      <img src="https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white" />
      <img src="https://img.shields.io/badge/MagicBlock-7F46F0?style=flat-square" />
      <a href="https://rift-relics.vercel.app"><img src="https://img.shields.io/badge/play-rift--relics.vercel.app-FF7A1A?style=flat-square&logo=vercel&logoColor=white" /></a>
    </td>
    <td width="50%" valign="top">
      <h4><a href="https://github.com/dadiengalfred/Bastion">Bastion</a></h4>
      Self-hosted alternative to cPanel/Plesk with 2FA, roles, a full audit log, one-click deploys, and managed databases, all on your own server.
      <br /><br />
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
      <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
      <img src="https://img.shields.io/badge/Caddy-1F88C0?style=flat-square&logo=caddy&logoColor=white" />
    </td>
  </tr>
</table>

<p align="center">Full build logs, write-ups and case studies at <a href="https://www.dadiengalfred.com"><strong>dadiengalfred.com</strong></a></p>

<br />

### Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,js,rust,py,nodejs,express,tailwind,mysql,postgres,redis,docker,linux,git,github,solana,kubernetes,nextjs,react&theme=dark" alt="Tech stack" />
</p>

<br />

### GitHub stats

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=dadiengalfred&show_icons=true&hide_border=true&bg_color=0c0d0e&title_color=ff7a1a&icon_color=ff7a1a&text_color=e4e4e7&ring_color=ff7a1a&count_private=true" alt="GitHub stats" height="165" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=dadiengalfred&layout=compact&hide_border=true&bg_color=0c0d0e&title_color=ff7a1a&text_color=e4e4e7&langs_count=8" alt="Top languages" height="165" />
</p>

<p align="center">
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=dadiengalfred&hide_border=true&background=0c0d0e&ring=ff7a1a&fire=ff7a1a&currStreakLabel=ff7a1a&sideLabels=e4e4e7&dates=e4e4e7&currStreakNum=e4e4e7&sideNums=e4e4e7" alt="GitHub streak" />
</p>

<p align="center">
  <img src="https://github-profile-trophy.vercel.app/?username=dadiengalfred&theme=onedark&no-frame=true&margin-w=8&row=1&column=6" alt="GitHub trophies" />
</p>

<br />

### Let's work together

I'm open to backend, blockchain, and full-stack engineering roles, remote or on-site. If you're building something that needs to hold up under real traffic and real attackers, I'd like to hear about it.

<p align="center">
  <a href="https://www.dadiengalfred.com/#contact"><img src="https://img.shields.io/badge/let's_talk-dadiengalfred.com%2Fcontact-FF7A1A?style=for-the-badge&logo=vercel&logoColor=white" alt="Contact" /></a>
</p>
