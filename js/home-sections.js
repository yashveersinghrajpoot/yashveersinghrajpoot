(() => {
      const books = {
        codex: {
          volumeLabel: "Volume · I",
          title: "Yashveer Labs",
          year: "01 FEB 2028",
          reviewLabel: "Mandate",
          description:
            "Founded by Yashveer Singh Rajpoot, Yashveer Labs (yashveerlabs.com) is the software and AI engineering division being built independently ahead of its official February 1, 2028 registration - shipping high-leverage code, autonomous systems, and tactile digital products.",
          steps: [
            {
              title: "Software Engineering",
              body: "Writing clean, uncompromising full-stack architectures and backend systems engineered for speed, control, and zero bloat."
            },
            {
              title: "Autonomous AI Systems",
              body: "Building multi-agent workflows, LLM orchestration pipelines, and deterministic intelligence that execute real work instead of parlor tricks."
            },
            {
              title: "Architectural Interfaces",
              body: "Designing frontend experiences with 3D spatial depth, physics-driven motion, and dark editorial precision that make standard web templates look asleep."
            },
            {
              title: "Independent Execution",
              body: "Constructing the codebase, infrastructure, and IP solo at 16 - so when February 1, 2028 arrives, Yashveer Labs launches at full velocity."
            }
          ],
          prompt:
            "Code is leverage. Ship what others only talk about, own the stack end to end, and never ask for a seat at a table you can build yourself.",
          review:
            "Official domain: yashveerlabs.com - Scheduled formal registration: February 1, 2028. Built independently; engineered to dominate in the open."
        },
        claude: {
          volumeLabel: "Volume · II",
          title: "Coming Soon",
          year: "CLASSIFIED",
          reviewLabel: "Clearance",
          description:
            "An undisclosed venture by Yashveer Singh Rajpoot. Even a strategist likes keeping himself surprised - the next play stays locked until the appetite and timing align.",
          steps: [
            {
              title: "Unscripted Territory",
              body: "Whether it's software, fashion, or an industry I haven't bothered disrupting yet, the next vertical stays off the public ledger."
            },
            {
              title: "Zero Premature Noise",
              body: "Most people announce plans for applause and never build them. Here, the work happens first and the announcement comes last."
            },
            {
              title: "Selective Appetite",
              body: "Removed from public roadmaps until the concept earns the right to carry the Yashveer name."
            },
            {
              title: "Unveiled on My Clock",
              body: "When Volume II is ready to exist in daylight, you won't need a press release to notice it."
            }
          ],
          prompt:
            "Curiosity is flattering. Patience is required.",
          review:
            "A little mystery keeps things interesting. Check back when the lock turns."
        },
        cursor: {
          volumeLabel: "Volume · III",
          title: "Rajpoot Industries",
          year: "01 FEB 2028",
          reviewLabel: "Long-Term Horizon",
          description:
            "Founded by Yashveer Singh Rajpoot and scheduled for official registration on February 1, 2028, Rajpoot Industries (rajpootindustries.com) is the long-horizon holding and industrial thesis designed to expand from software capital into physical engineering, hardware, and scale.",
          steps: [
            {
              title: "Foundational Architecture",
              body: "Establishing the parent enterprise framework ahead of February 1, 2028 to unite digital systems with future physical engineering under the Rajpoot name."
            },
            {
              title: "Hardware & Production Thesis",
              body: "Charting the multi-decade transition from high-margin software and AI into precision hardware, automated tooling, and physical product lines."
            },
            {
              title: "Embodied Intelligence",
              body: "Preparing the bridge where autonomous AI models leave the screen and command physical machines, kinetics, and industrial automation."
            },
            {
              title: "Multi-Decade Scale",
              body: "Structured as the flagship holding company for ventures designed to compound across decades, not hype cycles."
            }
          ],
          prompt:
            "Software builds the war chest. Hardware and industry build the dynasty.",
          review:
            "Official domain: rajpootindustries.com - Scheduled formal registration: February 1, 2028. Built to outlive its founder."
        }
      };

      
      const archivesSection = document.getElementById("archives");
      if (!archivesSection) return;

      const stage = archivesSection.querySelector(".archives-stage");
      const cards = [...archivesSection.querySelectorAll(".book-card")];
      const detailPanel = archivesSection.querySelector("#detailPanel");
      const detailTitle = archivesSection.querySelector("#detailTitle");
      const detailVolumeLabel = archivesSection.querySelector("#detailVolumeLabel");
      const detailYear = archivesSection.querySelector("#detailYear");
      const detailScroll = archivesSection.querySelector("#detailScroll");
      const detailDescription = archivesSection.querySelector("#detailDescription");
      const detailSteps = archivesSection.querySelector("#detailSteps");
      const detailPrompt = archivesSection.querySelector("#detailPrompt");
      const detailReview = archivesSection.querySelector("#detailReview");
      const reviewLabel = archivesSection.querySelector("#reviewLabel");
      const closeButton = archivesSection.querySelector("#closeButton");
      const shelfTabs = [...archivesSection.querySelectorAll(".shelf-tab")];
      const toast = archivesSection.querySelector("#toast");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const coverVideos = [...archivesSection.querySelectorAll(".cover-motion")];

      let selectedCard = null;
      let toastTimer = 0;
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;
      let pointerClientX = -10000;
      let pointerClientY = -10000;

      function showToast(message) {
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.dataset.show = "true";
        toastTimer = window.setTimeout(() => {
          toast.dataset.show = "false";
        }, 1800);
      }

      function syncCoverMotion() {
        coverVideos.forEach((video) => {
          const card = video.closest(".book-card");
          const isVisibleBook =
            archivesSection.dataset.mode === "gallery" ||
            (archivesSection.dataset.mode === "detail" && card === selectedCard);
          const shouldPlay =
            !reducedMotion.matches &&
            !document.hidden &&
            isVisibleBook;

          if (!shouldPlay) {
            video.pause();
            return;
          }

          const playRequest = video.play();
          if (playRequest) playRequest.catch(() => {});
        });
      }

      function updateParallax() {
        frame = 0;
        if (reducedMotion.matches) return;

        // Guard parallax mousemove to only update when archivesSection is in view
        const sectionRect = archivesSection.getBoundingClientRect();
        if (sectionRect.bottom < 0 || sectionRect.top > window.innerHeight) return;

        if (archivesSection.dataset.mode === "detail" && selectedCard) {
          const bounds = selectedCard.getBoundingClientRect();
          const bookCenterX = bounds.left + bounds.width / 2;
          const bookCenterY = bounds.top + bounds.height / 2;
          const isPointerInViewport =
            pointerClientX >= 0 &&
            pointerClientX <= window.innerWidth &&
            pointerClientY >= 0 &&
            pointerClientY <= window.innerHeight;
          const horizontalReach = pointerClientX < bookCenterX
            ? Math.max(bookCenterX, 1)
            : Math.max(window.innerWidth - bookCenterX, 1);
          const verticalReach = pointerClientY < bookCenterY
            ? Math.max(bookCenterY, 1)
            : Math.max(window.innerHeight - bookCenterY, 1);
          const viewportX = isPointerInViewport
            ? Math.max(-1, Math.min(1, (pointerClientX - bookCenterX) / horizontalReach))
            : -5 / 16;
          const viewportY = isPointerInViewport
            ? Math.max(-1, Math.min(1, (pointerClientY - bookCenterY) / verticalReach))
            : 0;
          selectedCard.style.setProperty("--detail-yaw", `${viewportX * 16}deg`);
          selectedCard.style.setProperty("--detail-pitch", `${viewportY * -10}deg`);
          selectedCard.dataset.orbiting = String(isPointerInViewport);
          return;
        }

        if (archivesSection.dataset.mode !== "gallery") return;

        archivesSection.style.setProperty("--mx", `${pointerX * 11}px`);
        archivesSection.style.setProperty("--my", `${pointerY * 8}px`);

        cards.forEach((card, index) => {
          const depth = index === 1 ? 1 : .58;
          card.style.setProperty("--local-x", `${pointerX * 15 * depth}px`);
          card.style.setProperty("--local-y", `${pointerY * 9 * depth}px`);
        });
      }

      function populateDetail(data) {
        detailTitle.textContent = data.title;
        detailVolumeLabel.textContent = data.volumeLabel;
        detailYear.textContent = data.year;
        detailDescription.textContent = data.description;
        reviewLabel.textContent = data.reviewLabel;

        detailSteps.replaceChildren(...data.steps.map((step) => {
          const item = document.createElement("li");
          const copy = document.createElement("span");
          const title = document.createElement("strong");
          const bodyCopy = document.createElement("span");

          title.textContent = `${step.title}. `;
          bodyCopy.textContent = step.body;
          copy.append(title, bodyCopy);
          item.append(copy);
          return item;
        }));

        detailPrompt.textContent = data.prompt;
        detailReview.textContent = data.review;
        detailScroll.scrollTop = 0;
      }

      function updateShelfTabs(activeBookKey) {
        shelfTabs.forEach((tab) => {
          const isActive = tab.dataset.volume === activeBookKey;
          tab.classList.toggle("active", isActive);
          tab.setAttribute("aria-selected", String(isActive));
        });
      }

      function selectBook(card) {
        const data = books[card.dataset.book];
        if (!data) return;

        if (archivesSection.dataset.mode === "detail") {
          if (selectedCard === card) return;

          // Direct volume switching in detail mode without close/reopen
          if (selectedCard) {
            selectedCard.classList.remove("selected");
            selectedCard.tabIndex = -1;
            selectedCard.style.setProperty("--detail-yaw", "-5deg");
            selectedCard.style.setProperty("--detail-pitch", "0deg");
            selectedCard.dataset.orbiting = "false";
          }

          selectedCard = card;
          selectedCard.classList.add("selected");
          selectedCard.tabIndex = -1;
          selectedCard.style.setProperty("--detail-yaw", "-5deg");
          selectedCard.style.setProperty("--detail-pitch", "0deg");
          selectedCard.dataset.orbiting = "false";

          populateDetail(data);
          updateShelfTabs(card.dataset.book);
          syncCoverMotion();

          if (window.innerWidth <= 900) {
            detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          return;
        }

        // Gallery to Detail transition
        selectedCard = card;
        selectedCard.style.setProperty("--detail-yaw", "-5deg");
        selectedCard.style.setProperty("--detail-pitch", "0deg");
        selectedCard.dataset.orbiting = "false";

        populateDetail(data);
        updateShelfTabs(card.dataset.book);

        cards.forEach((item) => item.classList.toggle("selected", item === card));
        cards.forEach((item) => { item.tabIndex = -1; });
        archivesSection.dataset.mode = "detail";
        syncCoverMotion();
        detailPanel.setAttribute("aria-hidden", "false");
        detailPanel.inert = false;
        closeButton.tabIndex = 0;

        window.setTimeout(() => {
          closeButton.focus({ preventScroll: true });
          if (window.innerWidth > 900) {
            if (stage) stage.scrollTop = 0;
          } else {
            detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, reducedMotion.matches ? 0 : 700);
      }

      function closeDetail() {
        if (archivesSection.dataset.mode !== "detail") return;
        archivesSection.dataset.mode = "gallery";
        syncCoverMotion();
        detailPanel.setAttribute("aria-hidden", "true");
        detailPanel.inert = true;
        closeButton.tabIndex = -1;
        const lastCard = selectedCard;
        lastCard?.style.setProperty("--detail-yaw", "-5deg");
        lastCard?.style.setProperty("--detail-pitch", "0deg");
        if (lastCard) lastCard.dataset.orbiting = "false";

        updateShelfTabs(null);

        window.setTimeout(() => {
          cards.forEach((card) => card.classList.remove("selected"));
          cards.forEach((card) => { card.tabIndex = 0; });
          selectedCard = null;
          lastCard?.focus({ preventScroll: true });
          if (window.innerWidth > 900) {
            if (stage) stage.scrollTop = 0;
          } else {
            archivesSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, reducedMotion.matches ? 0 : 700);
      }

      // Card event listeners
      cards.forEach((card) => {
        card.addEventListener("click", () => selectBook(card));
        card.addEventListener("pointerenter", () => card.dataset.hovered = "true");
        card.addEventListener("pointerleave", () => card.dataset.hovered = "false");
      });

      // Volume shelf navigation tabs
      shelfTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const targetCard = cards.find((c) => c.dataset.book === tab.dataset.volume);
          if (targetCard) selectBook(targetCard);
        });
        tab.addEventListener("pointerenter", () => {
          if (archivesSection.dataset.mode === "gallery") {
            const targetCard = cards.find((c) => c.dataset.book === tab.dataset.volume);
            if (targetCard) targetCard.dataset.hovered = "true";
          }
        });
        tab.addEventListener("pointerleave", () => {
          if (archivesSection.dataset.mode === "gallery") {
            const targetCard = cards.find((c) => c.dataset.book === tab.dataset.volume);
            if (targetCard) targetCard.dataset.hovered = "false";
          }
        });
      });

      // Cover videos lifecycle
      coverVideos.forEach((video) => {
        const revealVideo = () => { video.dataset.ready = "true"; };
        if (video.readyState >= 2) {
          revealVideo();
        } else {
          video.addEventListener("loadeddata", revealVideo, { once: true });
        }
      });

      document.addEventListener("visibilitychange", syncCoverMotion);
      if (reducedMotion.addEventListener) {
        reducedMotion.addEventListener("change", syncCoverMotion);
      } else {
        reducedMotion.addListener(syncCoverMotion);
      }
      syncCoverMotion();

      // Parallax pointers (scoped to window but guarded by bounding rect)
      window.addEventListener("pointermove", (event) => {
        pointerX = event.clientX / window.innerWidth - .5;
        pointerY = event.clientY / window.innerHeight - .5;
        pointerClientX = event.clientX;
        pointerClientY = event.clientY;
        if (!frame) frame = window.requestAnimationFrame(updateParallax);
      }, { passive: true });

      window.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
        pointerClientX = -10000;
        pointerClientY = -10000;
        if (!frame) frame = window.requestAnimationFrame(updateParallax);
      });

      closeButton.addEventListener("click", closeDetail);

      // Horizontal touch swipe navigation for mobile restricted to archivesSection
      let touchStartX = 0;
      let touchStartY = 0;
      let touchStartTime = 0;

      archivesSection.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
      }, { passive: true });

      archivesSection.addEventListener("touchend", (e) => {
        if (e.changedTouches.length !== 1) return;
        if (e.target && typeof e.target.closest === "function" && e.target.closest("#detailScroll")) return;

        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const diffX = touchEndX - touchStartX;
        const diffY = touchEndY - touchStartY;
        const diffTime = Date.now() - touchStartTime;

        if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.35 && diffTime < 500) {
          const volumeKeys = ["codex", "claude", "cursor"];
          const currentKey = selectedCard ? selectedCard.dataset.book : "claude";
          const currentIndex = volumeKeys.indexOf(currentKey);

          if (diffX < 0) {
            // Swipe left -> advance to next volume
            const nextIndex = Math.min(currentIndex + 1, volumeKeys.length - 1);
            if (nextIndex !== currentIndex) {
              const nextCard = cards.find((c) => c.dataset.book === volumeKeys[nextIndex]);
              if (nextCard) selectBook(nextCard);
            }
          } else {
            // Swipe right -> return to previous volume
            const prevIndex = Math.max(currentIndex - 1, 0);
            if (prevIndex !== currentIndex) {
              const prevCard = cards.find((c) => c.dataset.book === volumeKeys[prevIndex]);
              if (prevCard) selectBook(prevCard);
            }
          }
        }
      }, { passive: true });

      // Toast delegation
      archivesSection.addEventListener("click", (event) => {
        const toastTarget = event.target && typeof event.target.closest === "function" ? event.target.closest("[data-toast]") : null;
        if (toastTarget) {
          event.preventDefault();
          showToast(toastTarget.dataset.toast);
        }
      });

      // Keyboard navigation: Escape closes detail if detail mode is active; Arrow keys navigate detail
      document.addEventListener("keydown", (event) => {
        if (archivesSection.dataset.mode !== "detail") return;

        if (event.key === "Escape") {
          closeDetail();
        } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          const volumeKeys = ["codex", "claude", "cursor"];
          const currentKey = selectedCard ? selectedCard.dataset.book : "codex";
          const currentIndex = volumeKeys.indexOf(currentKey);
          if (event.key === "ArrowRight") {
            const nextIndex = (currentIndex + 1) % volumeKeys.length;
            const nextCard = cards.find((c) => c.dataset.book === volumeKeys[nextIndex]);
            if (nextCard) selectBook(nextCard);
          } else if (event.key === "ArrowLeft") {
            const prevIndex = (currentIndex - 1 + volumeKeys.length) % volumeKeys.length;
            const prevCard = cards.find((c) => c.dataset.book === volumeKeys[prevIndex]);
            if (prevCard) selectBook(prevCard);
          }
        }
      });
    })();

(() => {
/* =====================================================================
   Yashveer Singh Rajpoot - sketchbook hero.
   Spreads are transparent PNGs of an open sketchbook generated with
   Higgsfield.  The leaf that turns is a real curved surface: a chain of
   nested strips whose tangent sweeps through an arc, so the page bends
   the way paper bends instead of pivoting like a flat door.
   ===================================================================== */
const Q=new URLSearchParams(location.search);
const PAGES=[
  {file:'marina-bay-sands.png',   title:'Marina Bay Sands',          place:'Bayfront'},
  {file:'gardens-by-the-bay.png', title:'Gardens by the Bay',        place:'Supertree Grove'},
  {file:'merlion.png',            title:'The Merlion',               place:'Merlion Park'},
  {file:'buddha-tooth.png',       title:'Buddha Tooth Relic Temple', place:'Chinatown'},
  {file:'joo-chiat.png',          title:'Joo Chiat Shophouses',      place:'Katong'},
  {file:'lau-pa-sat.png',         title:'Lau Pa Sat',                place:'Raffles Quay'},
  {file:'marina-bay-skyline.png', title:'Marina Bay Skyline',        place:'The Bay'},
  {file:'singapore-river.png',    title:'Singapore River',           place:'Boat Quay'},
  {file:'botanic-gardens.png',    title:'Botanic Gardens',           place:'Tanglin'}
];
PAGES.forEach(p=>p.url='img/sketchbook/'+p.file.replace('.png','.webp'));
const M=PAGES.length, LAND=6;

const wrap=document.getElementById('sbWrap');
const stage=document.getElementById('sbStage');
const sb3d=document.getElementById('sb3d');
const book=document.getElementById('sbBook');
const plateList=document.getElementById('plateList');
if (!wrap || !stage || !sb3d || !book || !plateList) return;
const capBox=document.getElementById('sbCaptions');
const hint=document.getElementById('sbHint');
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------ the turning leaf */
const N=18;            /* strips - enough for a smooth curve          */
const SPAN=0.449;      /* gutter → outer page edge, as a fraction     */
const BETA=0.60;       /* peak curl of the arc, radians              */
let idx=0, turn=null;  /* turn = {dir, from, to, t}                   */
let strips=[];         /* the chain, kept for per-frame lighting       */

function el(t,c){const e=document.createElement(t);if(c)e.className=c;return e}
function imgEl(i,side){
  const im=new Image();im.className='sb-half-img '+side;
  im.width=1280;im.height=902;im.decoding='async';
  im.draggable=false;im.alt='';im.src=PAGES[i].url;return im;
}

function halfEl(pos,i){
  const d=el('div','sb-half '+pos);
  d.appendChild(imgEl(i,pos));
  d.appendChild(el('div','gutter-shade '+pos));
  return d;
}
/* build the strip chain once per turn; background offsets are pure
   geometry, so they never need touching again while it animates */
function buildCurl(dir,from,to){
  strips=[];
  const c=el('div','curl '+dir);
  c.style.setProperty('--n',N);
  c.style.setProperty('--span',SPAN);
  let host=c;
  for(let i=0;i<N;i++){
    const s=el('div','strip');
    s.style.setProperty('--i',i);
    const gut='calc(var(--bw) * 0.5)';
    const sw='calc(var(--bw) * '+SPAN+' / '+N+')';
    const A='calc(-1 * ('+gut+' + '+i+' * '+sw+'))';         /* faces the from-page  */
    const B='calc('+(i+1)+' * '+sw+' - '+gut+')';            /* faces the to-page    */
    const f=el('div','face front'), b=el('div','face back');
    const dress=(e,url,px)=>{
      e.style.backgroundImage='url('+url+')';
      e.style.backgroundPositionX=px;
    };
    dress(f,PAGES[from].url, dir==='next'?A:B);
    dress(b,PAGES[to].url,   dir==='next'?B:A);
    f.appendChild(el('div','sh'));f.appendChild(el('div','gl'));
    b.appendChild(el('div','sh'));b.appendChild(el('div','gl'));
    s.appendChild(f);s.appendChild(b);
    if(i===N-1)s.classList.add('edge');
    host.appendChild(s);host=s;
    strips.push(s);
  }
  return c;
}
function applyTurn(t){
  const th=Math.PI*t;                       /* how far the leaf has swung */
  const beta=BETA*Math.sin(Math.PI*t);      /* it is flat at both ends    */
  const D=180/Math.PI;
  const tt=th+beta, td=2*beta/N;
  sb3d.style.setProperty('--tt',(tt*D).toFixed(2)+'deg');
  sb3d.style.setProperty('--td',(td*D).toFixed(3)+'deg');
  sb3d.style.setProperty('--shade',Math.sin(Math.PI*t).toFixed(3));
  fadeCaption(t);
  for(let i=0;i<strips.length;i++){
    const l1=Math.abs(Math.cos(tt-i*td));        /* facing at this strip's near edge */
    const l2=Math.abs(Math.cos(tt-(i+1)*td));    /* ...and at its far edge           */
    const st=strips[i].style;
    st.setProperty('--lit',l1.toFixed(3));
    st.setProperty('--a1',((1-l1)*.62).toFixed(3));
    st.setProperty('--a2',((1-l2)*.62).toFixed(3));
  }
}
function paint(){
  book.textContent='';
  if(!turn){
    const f=el('div','sb-full');
    const im=new Image();im.src=PAGES[idx].url;im.alt=PAGES[idx].title;
    im.width=1280;im.height=902;im.decoding='async';im.loading='lazy';
    im.draggable=false;
    f.appendChild(im);book.appendChild(f);
    sb3d.style.setProperty('--shade','0');
  }else{
    const next=turn.dir==='next';
    book.appendChild(halfEl('left', next?turn.from:turn.to));
    book.appendChild(halfEl('right',next?turn.to:turn.from));
    book.appendChild(buildCurl(turn.dir,turn.from,turn.to));
    applyTurn(turn.t);
  }
  const a=el('button','sb-zone sb-prev'),b=el('button','sb-zone sb-next');
  a.setAttribute('aria-label','previous page');b.setAttribute('aria-label','next page');
  book.appendChild(a);book.appendChild(b);
  layout();
  caption();
  marks();
  if(typeof syncZoomLayer==='function')syncZoomLayer();
  if(typeof placeLoupe==='function')placeLoupe();
}
function caption(){
  if(!capBox) return;
  capBox.textContent='';
  capOut=capIn=null;
  if(turn){
    capOut=el('p','sb-caption live');capOut.textContent=PAGES[turn.from].title;capBox.appendChild(capOut);
    capIn=el('p','sb-caption live');capIn.textContent=PAGES[turn.to].title;capBox.appendChild(capIn);
    fadeCaption(turn.t);
  }else{
    const p=el('p','sb-caption');p.textContent=PAGES[idx].title;capBox.appendChild(p);
  }
}
let capOut=null,capIn=null;
function fadeCaption(t){
  if(!capOut||!capIn)return;
  /* the old title is gone before the new one arrives, so they never
     sit on top of each other mid-drag */
  const out=1-Math.max(0,Math.min(1,(t-0.10)/0.28));
  const inn=Math.max(0,Math.min(1,(t-0.56)/0.30));
  capOut.style.opacity=out.toFixed(3);
  capIn.style.opacity=inn.toFixed(3);
}
function layout(){
  sb3d.style.setProperty('--bw',book.clientWidth+'px');
}
addEventListener('resize',layout);

/* ------------------------------------------------------ spring loop */
let spring=null;
function animateTo(target,onDone,stiff,damp){
  spring={kind:'spring',v:0,target:target,done:onDone,k:stiff||150,c:damp||22};
  kick();
}
/* the riffle wants a fixed tempo, not a spring settling time */
function tweenTo(target,dur,onDone){
  spring={kind:'tween',from:turn?turn.t:0,target:target,dur:dur,e:0,done:onDone};
  kick();
}
let raf=null,last=0;
function tick(now){
  raf=null;
  const dt=Math.min(0.032,(now-last)/1000||0.016);last=now;
  if(spring&&turn){
    const s=spring;
    if(s.kind==='tween'){
      s.e+=dt;
      const k=Math.min(1,s.e/s.dur);
      turn.t=s.from+(s.target-s.from)*k;
      applyTurn(turn.t);
      if(k>=1){spring=null;const d=s.done;d&&d();}
    }else{
      const x=turn.t-s.target;
      s.v+= (-s.k*x - s.c*s.v)*dt;
      turn.t+=s.v*dt;
      if(Math.abs(turn.t-s.target)<0.002&&Math.abs(s.v)<0.02){
        turn.t=s.target;spring=null;
        applyTurn(turn.t);
        const d=s.done;d&&d();
      }else applyTurn(turn.t);
    }
  }
  viewSpring();
  const lmoved=loupeEase();
  /* kick() may already have queued the next frame from a done-callback */
  if((spring||viewActive||lmoved)&&raf===null) raf=requestAnimationFrame(tick);
}
function kick(){ if(raf===null){last=performance.now();raf=requestAnimationFrame(tick);} }

/* ------------------------------------------- tilt + zoom of the book */
const TILT_X=4.5, TILT_Y=7;      /* degrees - deliberately restrained   */
const ZOOM_MIN=0.7, ZOOM_MAX=1.5;
const view={rx:0,ry:0,z:0.8, trx:0,try_:0,tz:0.8};
let viewActive=false;
let lastZ=0.8;
function applyView(){
  sb3d.style.setProperty('--rx',view.rx.toFixed(2)+'deg');
  sb3d.style.setProperty('--ry',view.ry.toFixed(2)+'deg');
  sb3d.style.setProperty('--zoom',view.z.toFixed(3));
  /* the glass stays put, but the page under it has moved */
  if(view.z!==lastZ){lastZ=view.z;if(typeof placeLoupe==='function')placeLoupe();}
}
function viewSpring(){
  const e=0.14;
  let moved=false;
  for(const [k,t] of [['rx','trx'],['ry','try_'],['z','tz']]){
    const d=view[t]-view[k];
    if(Math.abs(d)>0.0006){view[k]+=d*e;moved=true;}
    else view[k]=view[t];
  }
  if(moved)applyView();
  viewActive=moved;
  return moved;
}
function setView(rx,ry,z){
  view.trx=Math.max(-TILT_X,Math.min(TILT_X,rx));
  view.try_=Math.max(-TILT_Y,Math.min(TILT_Y,ry));
  view.tz=Math.max(ZOOM_MIN,Math.min(ZOOM_MAX,z));
  viewActive=true;kick();
  if(typeof syncZoom==='function')syncZoom();
}
/* the book leans toward the cursor - no dragging, and never far */
function tiltTo(cx,cy){
  if(drag)return;                       /* hold still while a page is being turned */
  const r=book.getBoundingClientRect();
  if(!r.width)return;
  const nx=Math.max(-1,Math.min(1,(cx-(r.left+r.width/2))/(r.width*0.62)));
  const ny=Math.max(-1,Math.min(1,(cy-(r.top+r.height/2))/(r.height*0.9)));
  setView(-ny*TILT_X, nx*TILT_Y, view.tz);
}
addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  if(!isSbInView())return;
  tiltTo(e.clientX,e.clientY);
},{passive:true});
addEventListener('pointerout',e=>{if(!e.relatedTarget)setView(0,0,view.tz)});
addEventListener('blur',()=>setView(0,0,view.tz));
/* the wheel belongs to the page - zoom is on the toolbar, or a double click
   to come back to 100% */
stage.addEventListener('dblclick',()=>setView(view.trx,view.try_,0.8));

/* ------------------------------------------------------- pointer work */
let drag=null;
function bookRect(){return book.getBoundingClientRect()}
function hideHint(){hint.classList.add('gone')}

stage.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  if(introOn){endIntro();}
  hideHint();
  const onBook=e.target.closest('.sb-zone');
  if(!onBook)return;
  if(e.pointerType!=='touch'){
    e.preventDefault();                     /* prevent selection/drag on mouse; allow touch pan-y */
  }
  try{stage.setPointerCapture(e.pointerId);}catch(_){}
  const r=bookRect();
  const dir=(e.clientX-r.left)/r.width>0.5?'next':'prev';
  startTurn(dir,0);
  drag={dir:dir,x0:e.clientX,y0:e.clientY,w:r.width,moved:0,vel:0,tPrev:performance.now()};
});
stage.addEventListener('pointermove',e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x0;
  const dy=Math.abs(e.clientY-drag.y0);
  drag.moved=Math.max(drag.moved,Math.abs(dx));
  if(Math.abs(dx)>dy&&e.cancelable){
    e.preventDefault();
  }
  const raw=(drag.dir==='next'? -dx : dx)/(drag.w*0.62);
  const t=Math.max(0,Math.min(1,raw));
  const now=performance.now();
  drag.vel=(t-(turn?turn.t:0))/Math.max(0.001,(now-drag.tPrev)/1000);
  drag.tPrev=now;
  if(turn){turn.t=t;applyTurn(t);}
});
function endDrag(e){
  if(e&&stage.hasPointerCapture&&stage.hasPointerCapture(e.pointerId)){
    try{stage.releasePointerCapture(e.pointerId);}catch(_){}
  }
  if(!drag)return;
  const d=drag;drag=null;
  if(!turn)return;
  if(e&&e.type==='pointercancel'){
    cancel();return;
  }
  if(d.moved<6){                              /* a tap, not a drag */
    commit();return;
  }
  const go = turn.t>0.42 || d.vel>1.1;
  if(go)commit(); else cancel();
}
stage.addEventListener('dragstart',e=>e.preventDefault());
stage.addEventListener('selectstart',e=>e.preventDefault());
stage.addEventListener('pointerup',endDrag);
stage.addEventListener('pointercancel',endDrag);

/* ------------------------------------------------------ turn control */
function startTurn(dir,t){
  spring=null;
  if(turn){idx=turn.to;turn=null;}      /* settle anything still in flight */
  if(typeof shoveLoupe==='function')shoveLoupe(dir);
  const from=idx;
  turn={dir:dir,from:from,to:dir==='next'?(from+1)%M:(from-1+M)%M,t:t||0};
  paint();
}
function commit(){
  if(!turn)return;
  if(REDUCED){idx=turn.to;turn=null;paint();return;}
  animateTo(1,()=>{idx=turn.to;turn=null;paint();},170,26);
  kick();
}
function cancel(){
  if(!turn)return;
  animateTo(0,()=>{turn=null;paint();},150,24);
  kick();
}
function step(dir){
  if(introOn)endIntro();
  if(turn){ /* finish whatever is in flight first */ idx=turn.to;turn=null; }
  startTurn(dir,0);commit();
}
function goTo(i){
  if(introOn)endIntro();
  if(i===idx)return;
  if(turn){idx=turn.to;turn=null;}
  const fwd=(i-idx+M)%M, back=(idx-i+M)%M;
  if(Math.min(fwd,back)===1){step(fwd===1?'next':'prev');return;}
  idx=i;paint();
}
document.getElementById('sbLeft').onclick=()=>step('prev');
document.getElementById('sbRight').onclick=()=>step('next');
function isSbInView(){
  const el = document.getElementById('section-sketchbook');
  if(!el) return false;
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
}
addEventListener('keydown',e=>{
  if(!isSbInView()) return;
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const t=e.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
  e.preventDefault();hideHint();
  step(e.key==='ArrowRight'?'next':'prev');
});
const hdBtn=document.getElementById('heroDown');
if(hdBtn) hdBtn.onclick=()=>{
  const ab=document.getElementById('sb-about');
  if(ab) ab.scrollIntoView({behavior:'smooth',block:'start'});
};

/* --------------------------------------------------- loupe + controls */
const loupe=document.getElementById('loupe');
const lens=document.getElementById('loupeLens');
const mag=document.getElementById('loupeMag');
const zRead=document.getElementById('zRead');
const loupeBtn=document.getElementById('loupeBtn');
const zInBtn=document.getElementById('zIn'), zOutBtn=document.getElementById('zOut');
const MAG=2.3;
const DESK=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()||'#ece7dc';
let loupeOn=true, lx=null, ly=null, lgrab=null, lTarget=null;

function loupeSize(){return Math.round(Math.max(165,Math.min(262,book.clientWidth*0.235)));}
/* the loupe's own coordinate space: stage pixels in live mode (it sits
   outside the book's transform), book pixels otherwise */
function bookBox(){
  return {x:0,y:0,w:book.clientWidth,h:book.clientHeight};
}
/* park it on the desk at the lower right, half off the book */
function restLoupe(){
  const b=bookBox();
  lx=b.x+b.w*0.88; ly=b.y+b.h*0.855;
  placeLoupe();
}
/* The glass sits above the tilt, in the book's untransformed pixels, so the
   lean of the page never nudges it.  What the tilt does change is which part
   of the paper is under the glass, and only the scale matters enough to
   correct for: the book is drawn about its own centre. */
const zoomWrap=document.getElementById('zoomWrap');
const zoomInner=document.getElementById('zoomInner');
/* mirror whatever the book is currently showing into the magnified copy */
function syncZoomLayer(){
  zoomInner.textContent='';
  for(const c of book.children){
    if(c.classList.contains('sb-zone'))continue;      /* hit targets need no copy */
    zoomInner.appendChild(c.cloneNode(true));
  }
}
function placeLoupe(){
  if(lx===null)return;
  const B=bookBox(), bw=B.w, bh=B.h;
  if(!bw)return;
  const R=loupeSize()/2, bez=R*2*0.058;
  loupe.style.setProperty('--lr',R*2+'px');
  loupe.style.transform='translate3d('+(lx-R).toFixed(1)+'px,'+(ly-R).toFixed(1)+'px,0)';
  if(loupeOn)loupe.classList.add('on');

  /* where the paper's edges actually land once the book is scaled */
  const z=view.z, cx=bw/2, cy=bh/2;
  const x0=cx+(bw*.051-cx)*z, x1=cx+(bw*.949-cx)*z;
  const y0=cy+(bh*.218-cy)*z, y1=cy+(bh*.782-cy)*z;
  /* How far the glass's own centre is inside the paper.  The copy fades out
     as it wanders off the sheet, so you are left looking through plain
     glass rather than at a sliver of page on flat desk. */
  const nx=Math.max(x0,Math.min(lx,x1));
  const ny=Math.max(y0,Math.min(ly,y1));
  const inside=(lx>x0&&lx<x1&&ly>y0&&ly<y1)
    ? Math.min(lx-x0, x1-lx, ly-y0, y1-ly)
    : -Math.hypot(lx-nx,ly-ny);
  const k=Math.max(0,Math.min(1,(inside+R*0.30)/(R*0.55)));

  zoomWrap.style.opacity=(loupeOn?k:0).toFixed(3);
  if(k<=0.002)return;
  const r=(R-bez).toFixed(1);
  const mask='radial-gradient(circle '+r+'px at '+lx.toFixed(1)+'px '+ly.toFixed(1)+'px,'
    +'#000 calc(100% - 1px),transparent 100%)';
  zoomWrap.style.webkitMaskImage=mask;
  zoomWrap.style.maskImage=mask;
  /* the page point beneath the glass, magnified about that same spot so the
     lens keeps showing MAG times whatever is on screen */
  const px=cx+(lx-cx)/z, py=cy+(ly-cy)/z, s=MAG*z;
  zoomInner.style.transform='translate('+(lx-px*s).toFixed(1)+'px,'+(ly-py*s).toFixed(1)+'px) '
    +'scale('+s.toFixed(4)+')';
}
/* the leaf shoves the glass aside as it sweeps past */
function shoveLoupe(dir){
  if(!loupeOn||lx===null||lgrab)return;
  const b=bookBox();
  /* which page point the glass covers, once the book's scale is undone */
  const nx=(b.w/2+(lx-b.x-b.w/2)/view.z)/b.w, ny=(b.h/2+(ly-b.y-b.h/2)/view.z)/b.h;
  if(nx<0.02||nx>0.98||ny<0.17||ny>0.83)return;      /* already clear of the page */
  lTarget={x:b.x+b.w*(dir==='next'?0.12:0.88), y:b.y+b.h*0.855};
  kick();
}
function loupeEase(){
  if(!lTarget)return false;
  if(lgrab){lTarget=null;return false;}
  const dx=lTarget.x-lx, dy=lTarget.y-ly;
  if(Math.abs(dx)<0.5&&Math.abs(dy)<0.5){lx=lTarget.x;ly=lTarget.y;lTarget=null;placeLoupe();return false;}
  lx+=dx*0.17;ly+=dy*0.17;placeLoupe();
  return true;
}
loupe.addEventListener('pointerdown',e=>{
  if(!loupeOn||e.button!==0)return;
  e.preventDefault();e.stopPropagation();     /* never starts a page turn */
  lTarget=null;
  lgrab={cx:e.clientX,cy:e.clientY,lx0:lx,ly0:ly};
  loupe.classList.add('held');
  loupe.setPointerCapture(e.pointerId);
  hideHint();
});
loupe.addEventListener('pointermove',e=>{
  if(!lgrab)return;
  const b=bookBox(), R=loupeSize()/2;
  /* the glass carries none of the book's transform, so the cursor maps 1:1 */
  lx=Math.max(b.x-R*0.7,Math.min(b.x+b.w+R*0.7, lgrab.lx0+(e.clientX-lgrab.cx)));
  ly=Math.max(b.y-R*0.7,Math.min(b.y+b.h+R*1.0, lgrab.ly0+(e.clientY-lgrab.cy)));
  placeLoupe();
});
function dropLoupe(){lgrab=null;loupe.classList.remove('held');}
loupe.addEventListener('pointerup',dropLoupe);
loupe.addEventListener('pointercancel',dropLoupe);
if(loupeBtn) loupeBtn.onclick=()=>{
  loupeOn=!loupeOn;
  loupeBtn.setAttribute('aria-pressed',String(loupeOn));
  loupe.classList.toggle('on',loupeOn);
  if(loupeOn&&lx===null)restLoupe();
};
addEventListener('resize',()=>{lx=null;restLoupe();});

function syncZoom(){
  if(zRead) zRead.textContent=Math.round(view.tz*100)+'%';
  if(zOutBtn) zOutBtn.disabled=view.tz<=ZOOM_MIN+0.001;
  if(zInBtn) zInBtn.disabled=view.tz>=ZOOM_MAX-0.001;
}
if(zInBtn) zInBtn.onclick=()=>{setView(view.trx,view.try_,view.tz*1.16);hideHint();};
if(zOutBtn) zOutBtn.onclick=()=>{setView(view.trx,view.try_,view.tz/1.16);hideHint();};

/* --------------------------------------------------------- the index */
// plateList resolved above
PAGES.forEach((p,i)=>{
  const li=el('li');
  const b=el('button','plate');
  b.innerHTML='<span class="n">'+String(i+1).padStart(2,'0')+'</span>'+
              '<span class="t"></span><span class="p"></span>';
  b.querySelector('.t').textContent=p.title;
  b.querySelector('.p').textContent=p.place;
  b.onclick=()=>{goTo(i);document.getElementById('sketchbook').scrollIntoView({behavior:'smooth',block:'center'});};
  li.appendChild(b);plateList.appendChild(li);
});
function marks(){
  const cur=turn?turn.to:idx;
  plateList.querySelectorAll('.plate').forEach((b,i)=>b.setAttribute('aria-current',i===cur?'true':'false'));
}

/* ---------------------------------------------------------- the riffle */
let riffle=null,riffleAt=0,introOn=false;
function endIntro(){
  introOn=false;wrap.classList.remove('intro','b2');
}
function riffleStep(){
  const s=riffle[riffleAt];
  wrap.classList.toggle('b2',s.bell>0.55);
  startTurn('next',0);
  tweenTo(1,s.dur,()=>{
    idx=turn.to;turn=null;
    riffleAt++;
    if(introOn&&riffleAt<riffle.length){paint();riffleStep();}
    else{endIntro();paint();}
  });
}
function startIntro(){
  const coarse=matchMedia('(max-width: 640px), (pointer: coarse)').matches;
  if(coarse||REDUCED||Q.has('nointro')){idx=LAND;paint();return;}
  const steps=M+LAND;
  riffle=[];
  for(let r=0;r<steps;r++){
    const bell=Math.sin(Math.PI*(r/(steps-1)));
    riffle.push({bell:bell,dur:0.26-0.19*bell});
  }
  riffleAt=0;introOn=true;wrap.classList.add('intro');
  riffleStep();
}

/* ------------------------------------------------------------- boot (lazy) */
let sbBooted = false;
async function bootSketchbook(){
  if (sbBooted) return;
  sbBooted = true;
  idx=Q.has('shot')?(parseInt(Q.get('shot'),10)||0)%M:0;
  paint();applyView();
  const preIdx = [idx, (idx+1)%M, LAND];
  await Promise.all(preIdx.map(k=>{
    const im=new Image();im.src=PAGES[k].url;
    return im.decode?im.decode().catch(()=>{}):new Promise(r=>{im.onload=im.onerror=r});
  }));
  if(document.fonts&&document.fonts.ready)await document.fonts.ready.catch(()=>{});
  syncZoom();restLoupe();
  document.body.dataset.ready='1';
  if(Q.has('shot')){
    if(Q.has('t')){startTurn(Q.get('dir')||'next',parseFloat(Q.get('t')));}
    return;
  }
  setTimeout(startIntro,220);
}
const sbSection = document.getElementById('section-sketchbook');
if (Q.has('shot') || !('IntersectionObserver' in window) || !sbSection) {
  if (sbSection) sbSection.classList.add('sb-bg-ready');
  bootSketchbook();
} else {
  const sbObs = new IntersectionObserver((entries)=>{
    if (entries.some(e=>e.isIntersecting)) {
      sbSection.classList.add('sb-bg-ready');
      sbObs.disconnect();
      bootSketchbook();
    }
  }, { rootMargin: '500px 0px' });
  sbObs.observe(sbSection);
}
})();

(function () {
  var PALETTE = [[245, 240, 230], [237, 227, 209], [216, 200, 173], [198, 163, 107], [150, 115, 79]];
  var FORMATS = ["dot", "dot", "square"];
  var SIZE_SMALL = [1.4, 2.8];
  var SIZE_BIG = [3, 4.2];
  var BIG_CHANCE = 0.07;
  var GAP = 6;
  var SPEED = 2;
  var SEED = 1337;
  var GAMMA = 0.8;
  var DUR = 8;
  var TAU = Math.PI * 2;

  function noise(x, y, t) {
    var a = x + 0.7 * Math.sin(1.2 * y + t);
    var r = y + 0.7 * Math.cos(1.1 * x - t);
    return (Math.sin(1.3 * a + 0.6 * t) + Math.cos(1.5 * r - 0.5 * t) + Math.sin((a + r) * 0.9 + 0.3 * t)) / 3;
  }

  function snowfall(p, t, n) {
    var swirl = n.swirl ? n.swirl * noise(3 * p.nx, 3 * p.ny, 0.5 * t) : 0;
    var sway = (n.sway || 0) * Math.sin(0.8 * t + p.offset * TAU + 4 * p.ny) + swirl;
    var i = n.axis === "x" ? p.nx : p.ny;
    var l = n.axis === "x" ? p.ny : p.nx;
    var o = i * n.freq - t * n.fall + p.offset * n.freq + sway + (n.wind || 0) * l;
    var s = o - Math.floor(o);
    return s < n.trail ? 1 - s / n.trail : 0;
  }

  function squall(p, t) {
    var band = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(3 * p.nx - 0.5 * t), 2);
    var flake = snowfall(p, t, { fall: 0.26, freq: 5, trail: 0.4, sway: 0.14, wind: 0.8 });
    return {
      a: 0.04 + 0.95 * band * Math.pow(flake, 1.8),
      p: 0.7 * p.offset
    };
  }

  function lerpRGB(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  function mixPalette(p) {
    var e = Math.max(0, Math.min(1, p)) * (PALETTE.length - 1);
    var r = Math.floor(e);
    var s = e - r;
    return lerpRGB(PALETTE[r], PALETTE[Math.min(PALETTE.length - 1, r + 1)], s);
  }

  var canvas = document.getElementById("storm-canvas");
  var host = document.getElementById("storm");
  if (!canvas || !host) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var particles = [];
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = motionQuery.matches;
  var playing = !reduced;
  var tNow = 0;
  var t0 = performance.now();
  var raf = 0;
  var visible = true;
  var w = 0, h = 0;

  function lcg(seed) {
    var e = seed >>> 0;
    return function () {
      e = (1664525 * e + 0x3c6ef35f) >>> 0;
      return e / 0xffffffff;
    };
  }

  function makeMask(w, h) {
    var off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    var g = off.getContext("2d");
    if (!g) return null;

    var fontSize = Math.floor(Math.min(h * 0.78, w * 0.22));
    g.fillStyle = "#F5F0E6";
    g.textAlign = "center";
    g.textBaseline = "middle";
    if ("letterSpacing" in g) {
      g.letterSpacing = "36px";
    }
    g.font = "900 " + fontSize + "px Inter, system-ui, sans-serif";
    g.fillText("YVSR", w / 2, h / 2 + fontSize * 0.04);

    var data;
    try { data = g.getImageData(0, 0, w, h).data; }
    catch (e) { return null; }
    return function (x, y) {
      var ix = Math.min(w - 1, Math.max(0, Math.round(x)));
      var iy = Math.min(h - 1, Math.max(0, Math.round(y)));
      var i = (iy * w + ix) * 4;
      var lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
      return Math.pow(lum * (data[i + 3] / 255), GAMMA);
    };
  }

  function rebuild() {
    w = host.clientWidth;
    h = host.clientHeight;
    lastW = w;
    lastH = h;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var sample = makeMask(w, h);
    var rand = lcg(SEED);
    var cols = Math.ceil(w / GAP);
    var rows = Math.ceil(h / GAP);
    var ox = (w - (cols - 1) * GAP) / 2;
    var oy = (h - (rows - 1) * GAP) / 2;
    var cx = (cols - 1) / 2;
    var cy = (rows - 1) / 2;
    var maxd = Math.hypot(cx, cy) || 1;
    particles = [];
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var format = FORMATS[Math.floor(rand() * FORMATS.length)];
        var range = rand() < BIG_CHANCE ? SIZE_BIG : SIZE_SMALL;
        var size = range[0] + rand() * (range[1] - range[0]);
        var phase = rand() * Math.PI * 2;
        var speed = 0.6 + 2.6 * rand();
        var offset = rand();
        var px = ox + x * GAP;
        var py = oy + y * GAP;
        var m = sample ? sample(px, py) : 1;
        if (m > 0.01) {
          particles.push({
            cx: px,
            cy: py,
            nx: cols > 1 ? x / (cols - 1) : 0.5,
            ny: rows > 1 ? y / (rows - 1) : 0.5,
            dist: Math.hypot(x - cx, y - cy) / maxd,
            format: format,
            size: size,
            phase: phase,
            speed: speed,
            offset: offset,
            mask: m
          });
        }
      }
    }
  }

  function drawParticle(p, t) {
    var field = squall(p, t);
    var alpha = field.a;
    var rgb = mixPalette(field.p);
    alpha = Math.max(0, Math.min(1, alpha));
    if (p.mask < 1) alpha = p.mask * (0.3 + 0.7 * alpha);
    if (alpha <= 0.005) return;
    ctx.fillStyle = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha + ")";
    var hx = p.cx, hy = p.cy, d = p.size, r = d / 2;
    if (p.format === "square") ctx.fillRect(hx - r, hy - r, d, d);
    else {
      ctx.beginPath();
      ctx.arc(hx, hy, r, 0, TAU);
      ctx.fill();
    }
  }

  function render(t) {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particles.length; i++) drawParticle(particles[i], t);
  }

  function apply(t) {
    tNow = ((t % DUR) + DUR) % DUR;
    render(tNow * SPEED);
  }

  function startLoop() {
    if (playing && visible && !raf) {
      t0 = performance.now() - tNow * 1000;
      raf = requestAnimationFrame(tick);
    }
  }

  function stopLoop() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function tick(now) {
    if (!playing || !visible) {
      raf = 0;
      return;
    }
    tNow = ((now - t0) / 1000) % DUR;
    render(tNow * SPEED);
    raf = requestAnimationFrame(tick);
  }

  function play() {
    if (playing) return;
    playing = true;
    startLoop();
  }

  function pause() {
    playing = false;
    stopLoop();
  }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    rebuild();
    apply(0);
    startLoop();
  }

  var bootStorm = function() {
    if (started) return;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    else start();
  };
  if (typeof IntersectionObserver !== "undefined") {
    var sbStormObs = new IntersectionObserver(function(entries){
      if (entries[0] && entries[0].isIntersecting) {
        sbStormObs.disconnect();
        bootStorm();
      }
    }, { rootMargin: "450px" });
    sbStormObs.observe(host);
  } else {
    setTimeout(bootStorm, 1200);
  }

  var resizeRaf = 0;
  var lastW = 0, lastH = 0;

  function onResize() {
    if (!started || resizeRaf) return;
    resizeRaf = requestAnimationFrame(function () {
      resizeRaf = 0;
      var curW = host.clientWidth;
      var curH = host.clientHeight;
      if (curW !== lastW || curH !== lastH) {
        lastW = curW;
        lastH = curH;
        rebuild();
        apply(tNow);
      }
    });
  }

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(onResize).observe(host);
  } else {
    window.addEventListener("resize", onResize, { passive: true });
  }

  if (typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver(function (entries) {
      var on = entries[0] && entries[0].isIntersecting;
      if (on === visible) return;
      visible = !!on;
      if (visible) {
        startLoop();
      } else {
        stopLoop();
      }
    }, { rootMargin: "120px" }).observe(canvas);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopLoop();
    } else if (playing) {
      startLoop();
    }
  });

  function onMotionChange(e) {
    reduced = e.matches;
    if (reduced) {
      pause();
      apply(0);
    } else {
      play();
    }
  }
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener("change", onMotionChange);
  } else if (motionQuery.addListener) {
    motionQuery.addListener(onMotionChange);
  }

  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: reduced ? "auto" : "smooth"
      });
    });
  }

  window.__DUR = DUR;
  window.__seek = function (t) {
    if (!particles.length) rebuild();
    pause();
    apply(t);
  };
  window.__play = play;
  window.__pause = pause;
  window.__time = function () { return tNow; };
})();

(function() {
  function initCertificates() {
    var btn = document.getElementById('btn-download-all-certs');
    var btnText = document.getElementById('btn-download-all-certs-text');
    var progressWrap = document.getElementById('download-progress-bar-wrap');
    var progressBar = document.getElementById('download-progress-bar');

    // Sequential PDF Downloader
    if (btn && btnText) {
      var certLinks = [
        "docs/Certificates/AI Capabilities and Limitations - by anthropic.pdf",
        "docs/Certificates/AI Fluency for Builders by anthropic and codepaths.pdf",
        "docs/Certificates/AI Fluency for educators by anthropic.pdf",
        "docs/Certificates/AI Fluency for pK–12 Educators Offered By Anthropic.pdf",
        "docs/Certificates/AI Fluency for students - by anthropic.pdf",
        "docs/Certificates/AI Fluency Framework & Foundations - by anthropic.pdf",
        "docs/Certificates/claude code 101 - by anthropic.pdf",
        "docs/Certificates/Claude Code in Action - by anthropic.pdf",
        "docs/Certificates/Claude Platform 101 Quiz.pdf",
        "docs/Certificates/Introduction to agent skills - by anthropic.pdf",
        "docs/Certificates/Introduction to Model Context Protocol - by anthropic.pdf",
        "docs/Certificates/Introduction to subagents - by anthropic.pdf",
        "docs/Certificates/Model Context Protocol Advanced Topics - by anthropic.pdf",
        "docs/Certificates/Teaching AI Fluency - by anthropic.pdf"
      ];

      btn.addEventListener('click', function(e) {
        e.preventDefault();
        if (btn.disabled) return;
        btn.disabled = true;
        if (progressWrap) progressWrap.style.display = 'block';

        var total = certLinks.length;
        var current = 0;

        function downloadNext() {
          if (current < total) {
            var url = certLinks[current];
            var filename = url.split('/').pop();
            var stepNum = current + 1;
            btnText.textContent = "Downloading " + stepNum + "/" + total + ": " + filename.replace(" - by anthropic.pdf", "").replace(".pdf", "") + "...";
            if (progressBar) {
              progressBar.style.width = ((stepNum / total) * 100) + "%";
            }

            var link = document.createElement('a');
            link.href = url;
            link.download = filename;
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            current++;
            setTimeout(downloadNext, 350);
          } else {
            btnText.textContent = "All 14 Certificates Downloaded Successfully";
            if (progressBar) progressBar.style.width = "100%";
            setTimeout(function() {
              btn.disabled = false;
              btnText.textContent = "Download All Certificates (14 PDFs)";
              if (progressWrap) progressWrap.style.display = 'none';
              if (progressBar) progressBar.style.width = "0%";
            }, 4500);
          }
        }

        downloadNext();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCertificates);
  } else {
    initCertificates();
  }
})();