/**
 * 景德微光選品｜Jingde & Glow — 核心前端狀態與電商原型引擎
 * 素材來源：100% 採用 Google Drive「網頁用素材」資料夾內全部 11 張指定圖檔
 */

const JG_ASSETS = {
  brandSign: 'assets/shop_logo_text.jpg',
  nightstandGlow: 'assets/concept_1_nightstand_tw.jpg',
  deskDaylight: 'assets/concept_2_desk_tw.jpg',
  teaCeremony: 'assets/concept_3_tea_ceremony_tw.jpg',
  lampBlackVine: 'assets/S__8118301_0_tw.jpg',
  lampGoldStudy: 'assets/S__8118302_0_tw.jpg',
  lampWhiteEntry: 'assets/S__8118303_0_tw.jpg',
  lampTrioColors: 'assets/S__8118304_0_tw.jpg',
  teapotStudio: 'assets/S__8118310_0_tw.jpg',
  teapotPouring: 'assets/S__8118311_0_tw.jpg',
  teapotAuspicious: 'assets/S__8118312_0_tw.jpg'
};

const JG_PRODUCTS = [
  {
    id: 'lamp-matte-black',
    slug: 'lamp-matte-black',
    category: 'lamp',
    categoryLabel: '微光結界・鏤空瓷燈',
    badge: '人氣首選',
    name: '中空鏤空陶瓷貓咪情境燈｜霧面純黑',
    subtitle: '精密手工卷草鏤空・點亮滿牆蔓生藤蔓光影',
    price: 1680,
    originalPrice: 1980,
    sku: 'JG-LAMP-BLK-01',
    finish: '霧面純黑 (Matte Black)',
    dayDesc: '日間呈現沉穩內斂的當代黑陶雕塑質感，靜置於木質案頭或清水模空間皆自成端景。',
    glowDesc: '入夜點亮後，高對比黑釉將光線收束於生坯手工雕琢的卷草紋中，於牆面投射最清晰戲劇化的蔓生藤蔓光影。',
    coverImg: JG_ASSETS.lampBlackVine,
    altImg: JG_ASSETS.nightstandGlow,
    gallery: [
      { src: JG_ASSETS.lampBlackVine, caption: '光影如畫・牆面蔓生藤蔓特寫' },
      { src: JG_ASSETS.nightstandGlow, caption: '一人居所的深夜床頭微光實景' },
      { src: JG_ASSETS.lampTrioColors, caption: '霧面純黑／幻彩霓虹／典雅鎏金 三色工藝對照' }
    ],
    specs: [
      { label: '產地與泥料', value: '景德鎮高嶺村純淨高嶺土（元代二元配方）' },
      { label: '燒成溫度', value: '1300°C 高溫還原燒結・抗坍塌高致密胎體' },
      { label: '成型工藝', value: '老匠人生坯濕度窗口期純手工一刀刀鏤空雕琢' },
      { label: '光源配置', value: '附贈 2700K 暖光充電式 LED 茶燭（亦可置入天然香氛茶蠟）' },
      { label: '建議場域', value: '臥室床頭櫃、一人居所角落、冥想靜心空間' }
    ]
  },
  {
    id: 'lamp-pearl-white',
    slug: 'lamp-pearl-white',
    category: 'lamp',
    categoryLabel: '微光結界・鏤空瓷燈',
    badge: '日夜雙棲代表作',
    name: '中空鏤空陶瓷貓咪情境燈｜羊脂素白・珠光',
    subtitle: '白天是雅緻白瓷雕塑，夜晚是歸家守候的溫柔微光',
    price: 1780,
    originalPrice: 2080,
    sku: 'JG-LAMP-WHT-02',
    finish: '溫潤素白／珠光釉 (Pearl Kaolin White)',
    dayDesc: '完美詮釋日本匠人對如玉溫潤的偏執，日間在自然窗光下綻放羊脂玉般的細膩光澤，與北歐、日系侘寂軟裝無縫相融。',
    glowDesc: '推開家門的那一刻，雙孔貓眼定向柔光向上漫射不刺眼，玄關與書桌瞬間化為專屬心靈結界。',
    coverImg: JG_ASSETS.deskDaylight,
    altImg: JG_ASSETS.lampWhiteEntry,
    gallery: [
      { src: JG_ASSETS.deskDaylight, caption: '日間書桌靈動瓷塑・隨時為靈感點燈' },
      { src: JG_ASSETS.lampWhiteEntry, caption: '推開門有一盞燈在等妳・玄關歸家儀式感' }
    ],
    specs: [
      { label: '產地與泥料', value: '景德鎮高嶺村原礦高嶺土・高白度細膩胎質' },
      { label: '燒成溫度', value: '1300°C 高溫燒結・呈現溫潤羊脂薄透光感' },
      { label: '光學設計', value: '雙孔貓眼柔和定向漫射 ＋ 腹身卷草鏤空投影' },
      { label: '光源配置', value: '附贈 2700K 暖光 LED 茶燭（支援 USB 循環充電）' },
      { label: '建議場域', value: '玄關迎賓櫃、書房靈感案頭、設計師軟裝端景' }
    ]
  },
  {
    id: 'lamp-royal-gold',
    slug: 'lamp-royal-gold',
    category: 'lamp',
    categoryLabel: '微光結界・鏤空瓷燈',
    badge: '書房典藏',
    name: '中空鏤空陶瓷貓咪情境燈｜典雅鎏金',
    subtitle: '溫潤金屬古銅光澤・夜讀相伴的靜默守候者',
    price: 1880,
    originalPrice: 2200,
    sku: 'JG-LAMP-GLD-03',
    finish: '典雅鎏金 (Royal Gold)',
    dayDesc: '抽離傳統金器俗豔感，採用低飽和古銅鎏金質感釉面，在胡桃木書櫃與皮質單椅旁散發內斂奢華氣息。',
    glowDesc: '暖金內壁與 2700K 燭光相互輝映，折射出加倍醇厚的琥珀色澤，柔和不刺眼，撫平一整天的疲憊。',
    coverImg: JG_ASSETS.lampGoldStudy,
    altImg: JG_ASSETS.lampTrioColors,
    gallery: [
      { src: JG_ASSETS.lampGoldStudy, caption: '夜讀伴侶・靜默守候於胡桃木書案' },
      { src: JG_ASSETS.lampTrioColors, caption: '七色流光・三款經典釉彩匠心排比' }
    ],
    specs: [
      { label: '產地與泥料', value: '景德鎮高嶺土胎體 × 特調金屬質感霧金釉' },
      { label: '燒成溫度', value: '1300°C 本燒定型 ＋ 二次精密控溫呈色' },
      { label: '手作特徵', value: '每尊生坯手工修坯雕花，鏤空弧度皆具獨一無二職人手感' },
      { label: '光源配置', value: '附贈 2700K 暖光 LED 茶燭・底部大開口設計易於更換' },
      { label: '建議場域', value: '深夜書房、威士忌吧台、精品飯店套房端景' }
    ]
  },
  {
    id: 'lamp-iridescent',
    slug: 'lamp-iridescent',
    category: 'lamp',
    categoryLabel: '微光結界・鏤空瓷燈',
    badge: '窯變限定',
    name: '中空鏤空陶瓷貓咪情境燈｜幻彩霓虹限定款',
    subtitle: '七色流光炫彩釉面・隨視角流轉的當代藝術雕塑',
    price: 1980,
    originalPrice: 2380,
    sku: 'JG-LAMP-IRD-04',
    finish: '幻彩霓虹 (Rainbow Iridescent)',
    dayDesc: '白晝自然光線下即能折射出極光般的七彩漸層光澤，宛如當代藝廊中的潮流瓷塑藏品。',
    glowDesc: '夜晚暖光自鏤空花窗透出，與外層炫彩金屬光澤交織成奇幻迷離的光影結界。',
    coverImg: JG_ASSETS.lampTrioColors,
    altImg: JG_ASSETS.lampBlackVine,
    gallery: [
      { src: JG_ASSETS.lampTrioColors, caption: '七色流光・霧面純黑／幻彩霓虹／典雅鎏金' },
      { src: JG_ASSETS.lampBlackVine, caption: '同款生坯手工卷草鏤空光影結構' }
    ],
    specs: [
      { label: '產地與泥料', value: '景德鎮純淨高嶺土 × 多層次光學炫彩呈色工藝' },
      { label: '限量屬性', value: '高溫呈色良率嚴苛，每批次少量出窯編號檢驗' },
      { label: '光源配置', value: '附贈 2700K 暖光 LED 茶燭' },
      { label: '建議場域', value: '藝術收藏展示櫃、創意工作室、新居入厝焦點賀禮' }
    ]
  },
  {
    id: 'teapot-lucky-cat',
    slug: 'teapot-lucky-cat',
    category: 'teaware',
    categoryLabel: '吉祥茶席・白瓷執壺',
    badge: '鎮宅納祥熱銷',
    name: '妙趣貓壺｜景德鎮高溫亮面白瓷招財執壺',
    subtitle: '東方古法白瓷 × 現代萌趣仿生・亦壺亦景的茶席破冰焦點',
    price: 1580,
    originalPrice: 1880,
    sku: 'JG-TEA-WHT-01',
    finish: '瑩潤亮面白瓷 (Lustrous Blanc de Chine)',
    dayDesc: '將傳統招財貓抽離俗套紅金彩繪，以純粹極簡的 1300°C 高溫亮面白瓷立體雕塑成型，靜置茶盤即是鎮宅納祥的優雅瑞獸。',
    glowDesc: '夜間茶席微光映照在如脂似玉的白瓷釉面上，舉爪注湯斷水俐落、出湯流暢順手，一注清茗敬日常。',
    coverImg: JG_ASSETS.teapotStudio,
    altImg: JG_ASSETS.teaCeremony,
    gallery: [
      { src: JG_ASSETS.teapotStudio, caption: '妙趣貓壺・吉祥入席｜仿生招財貓溫潤白瓷造型' },
      { src: JG_ASSETS.teaCeremony, caption: '舉爪迎客，一注茶香敬日常・茶席上的破冰焦點' },
      { src: JG_ASSETS.teapotPouring, caption: '舉爪注清茗・仿生壺嘴斷水俐落、出湯流暢順手' },
      { src: JG_ASSETS.teapotAuspicious, caption: '招財迎福・兼收雅韻｜實用執壺與鎮宅吉祥擺件雙重價值' }
    ],
    specs: [
      { label: '產地與材質', value: '景德鎮高嶺土・1300°C 高溫燒製亮面無鉛白瓷' },
      { label: '器型設計', value: '招財舉爪仿生壺嘴 ＋ 貓尾人體工學執把 ＋ 貓首密合壺蓋' },
      { label: '機能表現', value: '出湯流暢順手、收水斷水俐落不滴漏，內壁光滑易清洗不留茶垢' },
      { label: '雙重用途', value: '日常工夫茶／花草茶實用執壺 ＆ 玄關博古架招財納福擺件' }
    ]
  },
  {
    id: 'gift-day-glow-duo',
    slug: 'gift-day-glow-duo',
    category: 'gift',
    categoryLabel: '心意禮贈・典藏雙入組',
    badge: '企業與喬遷首選',
    name: '【日夜雙生・招財守候典藏組】鏤空貓咪燈 ＋ 妙趣白瓷貓壺',
    subtitle: '白晝品茗聚氣納福，入夜點燈溫柔守候・防碎精裝禮盒直發',
    price: 2980,
    originalPrice: 3460,
    sku: 'JG-GIFT-DUO-01',
    finish: '自選色系貓咪燈 × 1 ＋ 亮面白瓷瑞貓壺 × 1',
    dayDesc: '一次收藏「景德微光選品」情緒與吉利雙軌代表作：白天在茶席舉爪迎客，展現主人的不凡品味。',
    glowDesc: '夜晚在臥室或玄關點亮蔓生藤蔓暖光，是送給摯友喬遷、新婚、開業或企業 VIP 最具記憶點的東方美學厚禮。',
    coverImg: JG_ASSETS.teapotAuspicious,
    altImg: JG_ASSETS.lampWhiteEntry,
    gallery: [
      { src: JG_ASSETS.teapotAuspicious, caption: '吉利軌道：招財迎福亮面白瓷瑞貓壺' },
      { src: JG_ASSETS.lampWhiteEntry, caption: '情緒軌道：歸家守候手工鏤空陶瓷貓咪燈' },
      { src: JG_ASSETS.teaCeremony, caption: '白晝待客品茗實景' },
      { src: JG_ASSETS.nightstandGlow, caption: '深夜獨處微光實景' }
    ],
    specs: [
      { label: '組合內容', value: '中空鏤空陶瓷貓咪燈 × 1（四色任選）＋ 妙趣白瓷貓壺 × 1 ＋ LED 暖光茶燭' },
      { label: '包裝防護', value: '高密度立體開模防震內襯 ＋ 燙金品牌典藏禮盒（附贈手寫心意卡服務）' },
      { label: '跨境與宅配', value: '支援台灣本島免手提宅配、港／新／馬順豐空運保價直發（破損免費補寄）' }
    ]
  }
];

/* ==========================================================================
   全域狀態管理（主題模式 & 購物袋）
   ========================================================================== */
const JGApp = {
  getTheme() {
    return localStorage.getItem('jg_theme') || 'day';
  },

  setTheme(mode) {
    const validMode = mode === 'glow' ? 'glow' : 'day';
    document.documentElement.setAttribute('data-theme', validMode);
    localStorage.setItem('jg_theme', validMode);
    document.dispatchEvent(new CustomEvent('jg:themechange', { detail: { theme: validMode } }));
  },

  toggleTheme() {
    const next = this.getTheme() === 'day' ? 'glow' : 'day';
    this.setTheme(next);
  },

  getCart() {
    try {
      const raw = localStorage.getItem('jg_cart');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  saveCart(cart) {
    localStorage.setItem('jg_cart', JSON.stringify(cart));
    this.updateCartUI();
  },

  addToCart(productId, qty = 1, customNote = '') {
    const product = JG_PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const cart = this.getCart();
    const key = customNote ? `${productId}__${customNote}` : productId;
    const existing = cart.find(item => item.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        coverImg: product.coverImg,
        finish: customNote || product.finish,
        qty
      });
    }
    this.saveCart(cart);
    this.openCart();
  },

  updateQty(key, delta) {
    let cart = this.getCart();
    const target = cart.find(i => i.key === key);
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) {
      cart = cart.filter(i => i.key !== key);
    }
    this.saveCart(cart);
  },

  removeItem(key) {
    const cart = this.getCart().filter(i => i.key !== key);
    this.saveCart(cart);
  },

  clearCart() {
    this.saveCart([]);
  },

  openCart() {
    const el = document.getElementById('jg-cart-modal');
    const panel = document.getElementById('jg-cart-panel');
    if (!el || !panel) return;
    el.classList.remove('hidden');
    requestAnimationFrame(() => {
      el.classList.remove('opacity-0');
      panel.classList.remove('translate-x-full');
    });
  },

  closeCart() {
    const el = document.getElementById('jg-cart-modal');
    const panel = document.getElementById('jg-cart-panel');
    if (!el || !panel) return;
    el.classList.add('opacity-0');
    panel.classList.add('translate-x-full');
    setTimeout(() => el.classList.add('hidden'), 360);
  },

  openLightbox(src, caption = '') {
    const modal = document.getElementById('jg-lightbox');
    const img = document.getElementById('jg-lightbox-img');
    const cap = document.getElementById('jg-lightbox-caption');
    if (!modal || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption;
    modal.classList.remove('hidden');
    requestAnimationFrame(() => modal.classList.remove('opacity-0'));
  },

  closeLightbox() {
    const modal = document.getElementById('jg-lightbox');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 300);
  },

  formatCurrency(num) {
    return 'NT$ ' + Number(num).toLocaleString('zh-TW');
  },

  updateCartUI() {
    const cart = this.getCart();
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalAmount = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    document.querySelectorAll('.jg-cart-count').forEach(badge => {
      badge.textContent = totalCount;
      if (totalCount > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });

    const listEl = document.getElementById('jg-cart-items');
    const subtotalEl = document.getElementById('jg-cart-subtotal');
    const emptyEl = document.getElementById('jg-cart-empty');
    const footerEl = document.getElementById('jg-cart-footer');

    if (!listEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      if (footerEl) footerEl.classList.add('hidden');
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    if (footerEl) footerEl.classList.remove('hidden');
    if (subtotalEl) subtotalEl.textContent = this.formatCurrency(totalAmount);

    listEl.innerHTML = cart.map(item => `
      <div class="flex gap-3.5 py-4 border-b theme-border">
        <a href="product.html?id=${encodeURIComponent(item.id)}" class="w-18 h-24 shrink-0 rounded-lg overflow-hidden border theme-border block">
          <img src="${item.coverImg}" alt="${item.name}" class="w-16 h-22 object-cover">
        </a>
        <div class="flex-1 min-w-0">
          <div class="flex justify-between items-start gap-2">
            <a href="product.html?id=${encodeURIComponent(item.id)}" class="font-serif-tc text-sm font-semibold theme-text-primary hover:underline line-clamp-2">${item.name}</a>
            <button onclick="JGApp.removeItem('${item.key.replace(/'/g, "\\'")}')" class="theme-text-muted hover:text-red-400 text-xs p-1" title="移除">✕</button>
          </div>
          <p class="text-xs theme-text-muted mt-0.5 truncate">${item.finish}</p>
          <div class="flex items-center justify-between mt-3">
            <div class="inline-flex items-center border theme-border-strong rounded-md overflow-hidden text-xs">
              <button onclick="JGApp.updateQty('${item.key.replace(/'/g, "\\'")}', -1)" class="px-2.5 py-1 hover:opacity-75">−</button>
              <span class="px-2.5 py-1 font-medium">${item.qty}</span>
              <button onclick="JGApp.updateQty('${item.key.replace(/'/g, "\\'")}', 1)" class="px-2.5 py-1 hover:opacity-75">＋</button>
            </div>
            <span class="text-sm font-semibold theme-accent">${this.formatCurrency(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderHeader() {
    const headerRoot = document.getElementById('site-header');
    if (!headerRoot) return;

    const path = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = [
      { href: 'index.html', label: '藝廊首頁' },
      { href: 'craft.html', label: '品牌故事與工藝' },
      { href: 'collections.html', label: '全系列選品' },
      { href: 'gifting.html', label: '空間合作與禮贈' }
    ];

    headerRoot.innerHTML = `
      <header class="fixed top-0 inset-x-0 z-40 theme-glass border-b theme-border transition-all duration-500">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <!-- 品牌標誌 -->
          <a href="index.html" class="flex items-center gap-3 group shrink-0">
            <div class="w-10 h-10 rounded-full overflow-hidden border theme-border-strong shadow-sm shrink-0">
              <img src="${JG_ASSETS.brandSign}" alt="景德微光選品" class="w-full h-full object-cover scale-125">
            </div>
            <div>
              <div class="font-serif-tc text-base sm:text-lg font-bold tracking-wider theme-text-primary leading-tight">
                景德微光選品
              </div>
              <div class="font-editorial text-[11px] sm:text-xs tracking-[0.2em] theme-accent uppercase">
                Jingde &amp; Glow
              </div>
            </div>
          </a>

          <!-- 桌面版導覽列 -->
          <nav class="hidden md:flex items-center gap-7">
            ${navItems.map(item => {
              const active = path === item.href || (path === 'product.html' && item.href === 'collections.html');
              return `<a href="${item.href}" class="text-sm tracking-wide transition-colors ${
                active ? 'font-semibold theme-accent' : 'theme-text-secondary hover:opacity-100'
              }">${item.label}</a>`;
            }).join('')}
          </nav>

          <!-- 右側：日／夜雙生切換開關 ＋ 選品袋 -->
          <div class="flex items-center gap-2.5 sm:gap-4">
            <button type="button" onclick="JGApp.toggleTheme()" class="mode-switch-pill" aria-label="切換日間雕塑與夜間微光模式" title="一鍵體驗：日間立體雕塑 vs 夜間守候微光">
              <span class="mode-switch-option" data-mode="day">
                <span>☀</span>
                <span class="hidden sm:inline">日間雕塑</span>
              </span>
              <span class="mode-switch-option" data-mode="glow">
                <span>🌙</span>
                <span class="hidden sm:inline">夜間微光</span>
              </span>
            </button>

            <button type="button" onclick="JGApp.openCart()" class="relative p-2.5 rounded-full border theme-border-strong hover:opacity-85 transition" aria-label="開啟選品袋">
              <svg class="w-5 h-5 theme-text-primary" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              <span class="jg-cart-count hidden absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center bg-amber-500 text-slate-950">0</span>
            </button>

            <button type="button" onclick="document.getElementById('jg-mobile-nav').classList.toggle('hidden')" class="md:hidden p-2 rounded-lg border theme-border">
              <svg class="w-5 h-5 theme-text-primary" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 手機版選單 -->
        <div id="jg-mobile-nav" class="hidden md:hidden border-t theme-border theme-bg-surface px-6 py-4 space-y-3">
          ${navItems.map(item => `
            <a href="${item.href}" class="block py-2 text-sm font-medium theme-text-primary border-b theme-border last:border-none">${item.label}</a>
          `).join('')}
        </div>
      </header>
    `;
  },

  renderFooter() {
    const footerRoot = document.getElementById('site-footer');
    if (!footerRoot) return;

    footerRoot.innerHTML = `
      <footer class="border-t theme-border theme-bg-secondary mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <!-- 店鋪招牌圖像印記 -->
            <div class="lg:col-span-4">
              <div class="max-w-[260px] rounded-xl overflow-hidden border theme-border-strong shadow-lg cursor-pointer" onclick="JGApp.openLightbox('${JG_ASSETS.brandSign}', '景德微光選品｜Jingde & Glow 品牌店鋪視覺')">
                <img src="${JG_ASSETS.brandSign}" alt="景德微光選品 店鋪圖像" class="w-full aspect-[3/4] object-cover hover:scale-105 transition duration-700">
              </div>
            </div>

            <!-- 品牌敘事與導覽 -->
            <div class="lg:col-span-8 space-y-8">
              <div>
                <p class="font-editorial text-xs tracking-[0.25em] uppercase theme-accent mb-2">Jingdezhen Handcrafted Porcelain</p>
                <h3 class="font-serif-tc text-2xl sm:text-3xl font-bold theme-text-primary leading-snug">
                  「白天是一座安靜的立體雕塑，<br class="sm:hidden">夜晚是為你守候的微光。」
                </h3>
                <p class="theme-text-secondary text-sm leading-relaxed mt-3 max-w-2xl">
                  一位日本設計師跨越台灣與內地無數窯場的千里尋白——於世界瓷都江西景德鎮遇見沉睡千年的純淨高嶺土，經 1300°C 以上高溫窯火淬煉出「白如玉、薄如紙、聲如磬」的緻密質地。將日本當代極簡線條美學注入正統高溫白瓷工藝，讓真正的工藝走出博物館玻璃櫃，成為安頓心靈的日常陪伴。
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t theme-border text-sm">
                <div>
                  <h4 class="font-serif-tc font-bold theme-text-primary mb-3">藝廊導覽</h4>
                  <ul class="space-y-2 theme-text-secondary">
                    <li><a href="index.html" class="hover:underline">藝廊首頁</a></li>
                    <li><a href="collections.html" class="hover:underline">全系列選品</a></li>
                    <li><a href="craft.html" class="hover:underline">品牌故事與工藝</a></li>
                    <li><a href="gifting.html" class="hover:underline">OMO 合作與企業禮贈</a></li>
                  </ul>
                </div>
                <div>
                  <h4 class="font-serif-tc font-bold theme-text-primary mb-3">經典系列</h4>
                  <ul class="space-y-2 theme-text-secondary">
                    <li><a href="product.html?id=lamp-matte-black" class="hover:underline">霧面純黑鏤空貓咪燈</a></li>
                    <li><a href="product.html?id=lamp-pearl-white" class="hover:underline">羊脂素白鏤空貓咪燈</a></li>
                    <li><a href="product.html?id=lamp-royal-gold" class="hover:underline">典雅鎏金夜讀貓咪燈</a></li>
                    <li><a href="product.html?id=teapot-lucky-cat" class="hover:underline">妙趣亮面白瓷瑞貓壺</a></li>
                  </ul>
                </div>
                <div class="col-span-2 sm:col-span-1">
                  <h4 class="font-serif-tc font-bold theme-text-primary mb-3">虛實服務與跨境直發</h4>
                  <ul class="space-y-2 theme-text-secondary text-xs leading-relaxed">
                    <li>✦ 實體展市／飯店立牌掃碼「免手提宅配」</li>
                    <li>✦ 台灣本島防碎精裝宅配到府</li>
                    <li>✦ 香港／新加坡／馬來西亞 順豐空運直發</li>
                    <li>✦ 開箱破損 100% 免費補寄保固</li>
                  </ul>
                </div>
              </div>

              <div class="pt-4 border-t theme-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs theme-text-muted">
                <span>© 2026 景德微光選品 Jingde &amp; Glow. All Rights Reserved.</span>
                <span>Phase 1 Gallery Prototype — Ready for Stripe &amp; OMO Commerce Integration</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    `;
  },

  renderModals() {
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = `
      <!-- 滑出式選品購物袋 -->
      <div id="jg-cart-modal" class="hidden opacity-0 fixed inset-0 z-50 flex justify-end drawer-backdrop">
        <div class="flex-1" onclick="JGApp.closeCart()"></div>
        <div id="jg-cart-panel" class="cart-drawer-panel translate-x-full w-full max-w-md h-full flex flex-col shadow-2xl">
          <div class="px-6 py-5 border-b theme-border flex items-center justify-between">
            <div>
              <h3 class="font-serif-tc text-lg font-bold theme-text-primary">您的藝廊選品袋</h3>
              <p class="text-xs theme-text-muted">支援台灣免手提宅配 ＆ 港／新／馬順豐空運直發</p>
            </div>
            <button onclick="JGApp.closeCart()" class="p-2 rounded-full border theme-border hover:opacity-75">✕</button>
          </div>

          <div class="flex-1 overflow-y-auto px-6">
            <div id="jg-cart-empty" class="py-20 text-center space-y-4">
              <div class="text-4xl">🏺</div>
              <p class="font-serif-tc text-base theme-text-primary">選品袋目前尚無藏品</p>
              <p class="text-xs theme-text-muted">探索一盞在夜晚為您守候的手作微光，或一尊吉祥入席的白瓷貓壺。</p>
              <a href="collections.html" onclick="JGApp.closeCart()" class="inline-block mt-2 px-6 py-2.5 rounded-full text-xs font-medium btn-primary">前往全系列選品</a>
            </div>
            <div id="jg-cart-items"></div>
          </div>

          <div id="jg-cart-footer" class="hidden p-6 border-t theme-border theme-bg-secondary space-y-4">
            <div>
              <label class="block text-xs font-medium theme-text-secondary mb-1.5">選擇配送／OMO 取件模式</label>
              <select id="jg-shipping-mode" class="w-full rounded-lg px-3 py-2 text-xs theme-bg-surface theme-text-primary border theme-border-strong">
                <option value="tw-home">台灣本島｜防碎精裝宅配到府（免運優惠中）</option>
                <option value="omo-qr">OMO 實體展市／合作空間掃碼｜免手提直送到府</option>
                <option value="cross-border">海外跨境（香港／新加坡／馬來西亞）｜順豐空運保價直發</option>
              </select>
            </div>
            <div class="flex items-center justify-between pt-1">
              <span class="text-sm theme-text-secondary">選品小計</span>
              <span id="jg-cart-subtotal" class="font-serif-tc text-xl font-bold theme-accent">NT$ 0</span>
            </div>
            <button type="button" onclick="JGApp.handleCheckoutPreview()" class="w-full py-3.5 rounded-full text-sm font-semibold btn-primary tracking-wide">
              送出開賣優先預約（免先付款・專員聯繫）
            </button>
            <p class="text-[11px] text-center theme-text-muted">預約階段無需預付任何款項，開賣或補貨時優先通知</p>
          </div>
        </div>
      </div>

      <!-- 開賣預約登記提示彈窗 -->
      <div id="jg-checkout-toast" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 drawer-backdrop">
        <div class="theme-bg-surface border theme-border-strong rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs theme-accent-box">
            ✦ 首波限量預約清單已暫存（免先付款）
          </div>
          <h4 class="font-serif-tc text-xl font-bold theme-text-primary">感謝您的預約登記</h4>
          <p id="jg-checkout-summary" class="text-xs theme-text-secondary leading-relaxed"></p>
          <div class="p-3.5 rounded-xl theme-bg-secondary border theme-border text-xs theme-text-secondary space-y-1.5 leading-relaxed">
            <div>• <strong>付款說明：</strong>預約登記<strong>無須預付訂金</strong>，正式開賣時將通知您確認訂購。</div>
            <div>• <strong>物流保固：</strong>高密度專屬禮盒防碎包裝，開箱破損 100% 免費補寄。</div>
          </div>
          <div class="flex flex-wrap justify-end gap-2.5 pt-2">
            <a href="gifting.html#partner-form-section" class="px-4 py-2.5 rounded-full text-xs font-medium btn-outline">留下聯繫方式（專人通知）</a>
            <button onclick="document.getElementById('jg-checkout-toast').classList.add('hidden')" class="px-5 py-2.5 rounded-full text-xs font-semibold btn-primary">確認返回</button>
          </div>
        </div>
      </div>

      <!-- 全域藝廊高清燈箱 -->
      <div id="jg-lightbox" class="hidden opacity-0 fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-8 drawer-backdrop" onclick="JGApp.closeLightbox()">
        <button class="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/60 text-white text-lg flex items-center justify-center hover:bg-black" aria-label="關閉預覽">✕</button>
        <img id="jg-lightbox-img" src="" alt="高清鑑賞" class="max-h-[82vh] max-w-[92vw] rounded-xl shadow-2xl object-contain border border-white/15" onclick="event.stopPropagation()">
        <p id="jg-lightbox-caption" class="mt-3 text-xs sm:text-sm text-amber-100/90 font-serif-tc tracking-wide text-center"></p>
      </div>
    `;
    document.body.appendChild(modalContainer);
  },

  handleCheckoutPreview() {
    const cart = this.getCart();
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipSel = document.getElementById('jg-shipping-mode');
    const shipText = shipSel ? shipSel.options[shipSel.selectedIndex].text : '';
    const summaryEl = document.getElementById('jg-checkout-summary');
    if (summaryEl) {
      summaryEl.innerHTML = `共 <strong>${cart.reduce((s, i) => s + i.qty, 0)}</strong> 件手作藏品，合計 <strong>${this.formatCurrency(total)}</strong>。<br>已選配送模式：${shipText}。`;
    }
    this.closeCart();
    document.getElementById('jg-checkout-toast').classList.remove('hidden');
  },

  init() {
    this.setTheme(this.getTheme());
    this.renderHeader();
    this.renderFooter();
    this.renderModals();
    this.updateCartUI();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeCart();
        this.closeLightbox();
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  JGApp.init();
});

