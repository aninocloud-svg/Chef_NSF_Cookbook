const R = [
 {no:'01',cat:'protein',short:'Rosemary Beef Tenderloin',name:'Rosemary Beef Tenderloin with Roasted Vegetables & Herb Yogurt Sauce',kcal:'560–610',p:'42–46',c:'38–43',fi:'8–10',f:'24–28',img:'images/beef1.jpg',alt2:'images/beef2.jpg',ing:[['Beef',150,'g'],['Sweet potato',120,'g'],['Baby carrots',80,'g'],['Broccoli',80,'g'],['Asparagus',70,'g']]},
 {no:'02',cat:'protein',short:'Sriracha Salmon & Quinoa Bowl',name:'Sriracha-Glazed Salmon & Quinoa Bowl with Jammy Egg',kcal:'680–730',p:'48–52',c:'45–50',fi:'10–13',f:'32–36',img:'images/salmon.jpg',ing:[['Salmon',140,'g'],['Egg',1,''],['Quinoa',50,'g'],['Edamame',50,'g']]},
 {no:'03',cat:'protein',short:'Smoked Paprika Chicken Parmigiana',name:'Smoked Paprika Grilled Chicken Parmigiana with Parmesan Mousse & Basil Oil',kcal:'570–620',p:'52–56',c:'16–20',fi:'4–6',f:'31–35',img:'images/chicken.jpg',ing:[['Chicken',150,'g'],['Eggplant',100,'g'],['Tomato sauce',80,'g'],['Mozzarella',30,'g']]},
 {no:'04',cat:'plant',short:'Roasted Cauliflower & Beetroot Salad',name:'Roasted Cauliflower & Beetroot Salad with Creamy Tahini Drizzle',kcal:'360–400',p:'11–13',c:'28–32',fi:'9–11',f:'23–26',img:'images/cauliflower.jpg',ing:[['Cauliflower',180,'g'],['Beetroot',120,'g'],['Cucumber',100,'g'],['Microgreens',40,'g'],['Tahini',30,'g']]},
 {no:'05',cat:'protein',short:'Seared Shrimp & Couscous Salad',name:'Seared Shrimp & Couscous Salad with Mango, Raspberry & Roasted Pumpkin',kcal:'530–575',p:'36–40',c:'60–66',fi:'9–12',f:'15–18',img:'images/shrimp.jpg',ing:[['Shrimp',140,'g'],['Couscous',45,'g'],['Pumpkin',100,'g'],['Mango',60,'g'],['Raspberries',40,'g']]},
 {no:'06',cat:'plant',short:'Two-Bean & Pineapple Lettuce Tacos',name:'Loaded Two-Bean & Pineapple Lettuce Tacos with Smoky Chipotle Mayo',kcal:'545–595',p:'19–22',c:'50–56',fi:'13–16',f:'29–33',img:'images/tacos.jpg',ing:[['Lettuce leaves',3,''],['Red beans',65,'g'],['White beans',65,'g'],['Pineapple',50,'g'],['Avocado',45,'g']]},
 {no:'07',cat:'sweet',short:'Croissant & Chia-Berry Pudding',name:'Baked Gluten-Free Croissant & Chia-Berry Pudding with Toasted Nuts',kcal:'490–540',p:'12–15',c:'48–54',fi:'11–14',f:'28–32',img:'images/pudding.jpg',ing:[['Croissant',60,'g'],['Chia seeds',10,'g'],['Berries',150,'g']]},
 {no:'08',cat:'sweet',short:'Duo Cheesecake Protein Bites',name:'Duo Cheesecake Protein Bites: Matcha & Dark Chocolate',kcal:'290–315',p:'8.5',c:'24',fi:'7',f:'21',img:'images/cheesecake.jpg',ing:[['Matcha bite',1,''],['Chocolate bite',1,'']]}
];

class Page {
  state = { filter: 'all', sel: '01', serv: 1, photo: 0 };
  constructor() {
    this.root = document.getElementById('root');
    this.hero = document.getElementById('hero');
    this.panel = document.getElementById('panel');
    this.progress = document.getElementById('progress');
    this.render();
    this.start();
  }

  setState(next) { Object.assign(this.state, next); this.render(); this.scan(); }

  start() {
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.seen = new WeakSet();
    this.live = new Map();
    this.onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      if (this.progress) this.progress.style.transform = 'scaleX(' + (max > 0 ? d.scrollTop / max : 0) + ')';
      if (this.hero && !this.still && d.scrollTop < 1000) this.hero.style.transform = 'translateY(' + d.scrollTop * 0.08 + 'px)';
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    if (!this.still && window.IntersectionObserver) {
      this.io = new IntersectionObserver((entries) => {
        let n = 0;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          this.io.unobserve(e.target);
          const kind = e.target.getAttribute('data-reveal');
          const from = { up: 'translateY(46px)', left: 'translateX(-60px)', right: 'translateX(60px)', zoom: 'scale(.86)' }[kind] || 'translateY(30px)';
          e.target.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: 850, delay: Math.min(n++, 5) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        });
      }, { threshold: 0.08 });
    }
    this.scan();
    this.startLeaves();
  }

  scan() {
    if (!this.io || !this.root) return;
    this.root.querySelectorAll('[data-reveal]').forEach((el) => {
      if (!this.seen.has(el)) { this.seen.add(el); this.io.observe(el); }
    });
  }

  startLeaves() {
    if (!this.root) return;
    const make = (canvas) => {
      const n = Number(canvas.getAttribute('data-leaves')) || 30;
      return Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), s: 3 + Math.random() * 9, v: 0.00025 + Math.random() * 0.0007, a: Math.random() * 6.28, w: 0.3 + Math.random() * 0.9, o: 0.18 + Math.random() * 0.5 }));
    };
    const draw = (canvas, leaves, t) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const g = canvas.getContext('2d');
      g.clearRect(0, 0, w, h);
      leaves.forEach((l) => {
        if (!this.still) { l.y -= l.v; if (l.y < -0.03) { l.y = 1.03; l.x = Math.random(); } }
        const x = l.x * w + Math.sin(t * 0.0006 * l.w + l.a) * 30;
        const y = l.y * h;
        g.save();
        g.translate(x, y);
        g.rotate(l.a + t * 0.0004 * l.w);
        g.globalAlpha = l.o;
        g.fillStyle = '#e6c983';
        g.beginPath();
        g.moveTo(-l.s, 0);
        g.quadraticCurveTo(0, -l.s * 0.65, l.s, 0);
        g.quadraticCurveTo(0, l.s * 0.65, -l.s, 0);
        g.fill();
        g.restore();
      });
    };
    this.root.querySelectorAll('canvas[data-leaves]').forEach((c) => this.live.set(c, { leaves: make(c), on: true }));
    if (window.IntersectionObserver) {
      this.vis = new IntersectionObserver((es) => es.forEach((e) => { const i = this.live.get(e.target); if (i) i.on = e.isIntersecting; }));
      this.live.forEach((v, c) => this.vis.observe(c));
    }
    const loop = (t) => {
      this.live.forEach((v, c) => { if (v.on) draw(c, v.leaves, t); });
      if (!this.still) this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  render() {
    const { filter, sel, serv } = this.state;
    const $ = (id) => document.getElementById(id);
    const make = (tag, props = {}, ...kids) => {
      const el = Object.assign(document.createElement(tag), props);
      el.append(...kids);
      return el;
    };
    const toggle = (label, on, onclick, style, bg, fg) => {
      const b = make('button', { type: 'button', textContent: label, onclick });
      b.setAttribute('aria-pressed', on);
      b.style.cssText = style + ';background:' + (on ? bg[0] : bg[1]) + ';color:' + (on ? fg[0] : fg[1]);
      return b;
    };
    const fill = (id, nodes) => {
      const box = $(id);
      const had = [...box.children].indexOf(document.activeElement);
      box.replaceChildren(...nodes);
      if (had > -1 && box.children[had]) box.children[had].focus({ preventScroll: true });
    };

    fill('filters', [['all', 'All'], ['protein', 'Protein plates'], ['plant', 'Plant-forward'], ['sweet', 'Breakfast & treats']].map(([k, label]) => {
      const b = toggle(label, filter === k, () => {
        const list = R.filter((r) => k === 'all' || r.cat === k);
        const keep = list.some((r) => r.no === this.state.sel);
        this.setState({ filter: k, sel: keep ? this.state.sel : list[0].no, photo: keep ? this.state.photo : 0 });
      }, 'min-height:46px;padding:10px 24px;border-radius:40px;border:1px solid #0f3b40;font-size:15px', ['#0f3b40', 'transparent'], ['#f1e4c6', '#0f3b40']);
      b.className = 'btn';
      return b;
    }));

    // Cards are created once, then shown or hidden, so the scroll animation runs only once
    if (!this.cardEls) {
      this.cardEls = R.map((r) => {
        const card = make('button', { type: 'button', className: 'card', onclick: () => {
          this.setState({ sel: r.no, photo: 0 });
          this.panel.scrollIntoView({ behavior: this.still ? 'auto' : 'smooth', block: 'nearest' });
        } });
        card.dataset.reveal = 'up';
        card.innerHTML = '<span class="thumb"><img class="ph" src="' + r.img + '" alt="" loading="lazy"></span><span class="info"><span class="meta">' + r.no + ' · ' + r.kcal + ' kcal</span><span class="title">' + r.short + '</span></span>';
        return { r, card };
      });
      $('cards').append(...this.cardEls.map((c) => c.card));
    }
    this.cardEls.forEach(({ r, card }) => {
      card.hidden = !(filter === 'all' || r.cat === filter);
      card.classList.toggle('selected', r.no === sel);
      card.setAttribute('aria-pressed', r.no === sel);
    });

    const r = R.find((x) => x.no === sel) || R[0];
    const photo = r.alt2 ? this.state.photo : 0;
    const img = $('sel-img');
    img.src = photo === 1 ? r.alt2 : r.img;
    img.alt = r.name;
    fill('photos', r.alt2 ? [0, 1].map((n) => toggle('Photo ' + (n + 1), photo === n, () => this.setState({ photo: n }),
      'min-height:44px;padding:8px 18px;border-radius:30px;border:1px solid #f1e4c6;font-size:14px', ['#861211', 'rgba(10,40,44,.85)'], ['#f1e4c6', '#f1e4c6'])) : []);

    $('sel-meta').textContent = 'Recipe ' + r.no + ' · ' + r.kcal + ' kcal';
    $('sel-name').textContent = r.name;

    if (!$('macros').children.length) {
      $('macros').append(...['Protein', 'Carbs', 'Fiber', 'Fat'].map((label) => {
        const row = make('div', { className: 'macro' });
        row.innerHTML = '<span class="label">' + label + '</span><span class="track-bg"><span class="bar"></span></span><span class="value"></span>';
        return row;
      }));
    }
    [r.p, r.c, r.fi, r.f].forEach((v, i) => {
      const row = $('macros').children[i];
      row.querySelector('.bar').style.width = Math.min(100, parseFloat(v) / 66 * 100) + '%';
      row.querySelector('.value').textContent = v + ' g';
    });

    fill('servings', [1, 2, 4].map((n) => toggle(n, serv === n, () => this.setState({ serv: n }),
      'width:46px;height:46px;border-radius:50%;border:1px solid #c6a25e;font-size:16px', ['#c6a25e', 'transparent'], ['#0f2a2e', '#f1e4c6'])));

    fill('ingredients', r.ing.map(([name, q, unit]) => make('li', {},
      make('span', { textContent: name }),
      make('span', { textContent: unit ? q * serv + ' ' + unit : '× ' + q * serv }))));
  }
}

new Page();
