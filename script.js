/* ══════════════════════════════════════════════════════════
   script.js — Maison Blush
   รวม: Bloom & Mist (เก่า) + Cart Sidebar + Filter + Reviews
         + FAQ + Scroll Reveal + Responsive Nav + Toast
══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════
   CANVAS — Falling Petals & Mist (โค้ดเก่า ไม่เปลี่ยน)
══════════════════════════════════════ */
// ด้วยนี้
const canvas = document.getElementById('petalCanvas');
const ctx    = canvas ? canvas.getContext('2d') : null;

function resize() {
  if (!canvas) return;
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function animate() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  mists.forEach(m  => { m.update(); m.draw(); });
  petals.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
resize();
window.addEventListener('resize', resize);

function drawPetal(ctx, x, y, size, angle, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.5, size, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawMist(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0,   'rgba(253,232,236,0.9)');
  grad.addColorStop(0.5, 'rgba(243,198,206,0.4)');
  grad.addColorStop(1,   'rgba(243,198,206,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const PETAL_COLORS = ['#f9dde2','#f3c6ce','#e8b4be','#fde8ec','#dbeedd','#b8d4ae'];

class Petal {
  constructor() { this.reset(true); }
  reset(initial) {
    this.x           = Math.random() * canvas.width;
    this.y           = initial ? Math.random() * canvas.height : -20;
    this.size        = 4 + Math.random() * 9;
    this.speedY      = 0.4 + Math.random() * 0.8;
    this.speedX      = (Math.random() - 0.5) * 0.6;
    this.angle       = Math.random() * Math.PI * 2;
    this.spin        = (Math.random() - 0.5) * 0.03;
    this.alpha       = 0.3 + Math.random() * 0.45;
    this.color       = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
    this.wobble      = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.015 + Math.random() * 0.015;
  }
  update() {
    this.wobble += this.wobbleSpeed;
    this.x      += this.speedX + Math.sin(this.wobble) * 0.5;
    this.y      += this.speedY;
    this.angle  += this.spin;
    if (this.y > canvas.height + 20) this.reset(false);
  }
  draw() { drawPetal(ctx, this.x, this.y, this.size, this.angle, this.color, this.alpha); }
}

class MistDrop {
  constructor() { this.reset(true); }
  reset(initial) {
    this.x      = Math.random() * canvas.width;
    this.y      = initial ? Math.random() * canvas.height : canvas.height + 20;
    this.r      = 8 + Math.random() * 22;
    this.speedY = -(0.15 + Math.random() * 0.35);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.alpha  = 0.06 + Math.random() * 0.12;
    this.life   = 1;
    this.decay  = 0.002 + Math.random() * 0.003;
  }
  update() {
    this.x     += this.speedX;
    this.y     += this.speedY;
    this.r     += 0.15;
    this.alpha -= this.decay;
    if (this.alpha <= 0 || this.y < -this.r) this.reset(false);
  }
  draw() { drawMist(ctx, this.x, this.y, this.r, this.alpha); }
}

const petals = Array.from({ length: 38 }, () => new Petal());
const mists  = Array.from({ length: 22 }, () => new MistDrop());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  mists.forEach(m  => { m.update(); m.draw(); });
  petals.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();

/* ══════════════════════════════════════
   SPARKLE (โค้ดเก่า ไม่เปลี่ยน)
══════════════════════════════════════ */
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes sparkleFloat {
    0%   { opacity:1; transform:translateY(0) scale(1); }
    100% { opacity:0; transform:translateY(-56px) scale(0.3); }
  }
  .sparkle-el {
    position:fixed; font-size:20px; color:#c4607a;
    pointer-events:none; z-index:9999;
    animation:sparkleFloat 0.9s ease forwards;
  }
`;
document.head.appendChild(styleEl);

function spawnSparkle(el) {
  const r = el.getBoundingClientRect();
  const s = document.createElement('div');
  s.className  = 'sparkle-el';
  s.textContent = '✦';
  s.style.left = `${r.left + r.width / 2}px`;
  s.style.top  = `${r.top - 8}px`;
  document.body.appendChild(s);
  s.addEventListener('animationend', () => s.remove());
}

/* ══════════════════════════════════════
   DOMContentLoaded — ฟีเจอร์ทั้งหมด
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    renderCart();
  updateCartBadge();

  /* ── Marquee pause on hover (โค้ดเก่า) ── */
  const track = document.querySelector('.marquee-track');
  document.querySelector('.marquee-bar')?.addEventListener('mouseenter', () => {
    if (track) track.style.animationPlayState = 'paused';
  });
  document.querySelector('.marquee-bar')?.addEventListener('mouseleave', () => {
    if (track) track.style.animationPlayState = 'running';
  });

  /* ── pc-btn click handler (โค้ดเก่า — fallback สำหรับ .pc-btn) ── */
  document.querySelectorAll('.pc-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const prevText = this.textContent;
      this.textContent = '✦ Added!';
      this.style.background = 'var(--deep-rose, #c4607a)';
      this.style.color = '#fff';
      const card = this.closest('.product-card, .card');
      const name = card?.querySelector('h3')?.innerText || 'Item';
      addToCart(name, '', 0, '🌸');
      spawnSparkle(this);
      setTimeout(() => {
        this.textContent = prevText;
        this.style.background = '';
        this.style.color = '';
      }, 1600);
    });
  });

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* Staggered delay for cards */
  document.querySelectorAll('.cards .card').forEach((c, i) => {
    c.style.transitionDelay = (i * 0.12) + 's';
  });

  /* ── Responsive: hamburger ── */
  function handleResize() {
    const h = document.getElementById('hamburger');
    if (!h) return;
    h.style.display = window.innerWidth < 768 ? 'flex' : 'none';
    if (window.innerWidth >= 768) closeMobileNav();
  }
  handleResize();
  window.addEventListener('resize', handleResize);

}); // end DOMContentLoaded

/* ══════════════════════════════════════
   MOBILE NAV
══════════════════════════════════════ */
function openMobileNav()  { document.getElementById('mobileNav')?.classList.add('open'); }
function closeMobileNav() { document.getElementById('mobileNav')?.classList.remove('open'); }

/* ══════════════════════════════════════
   SHOPPING CART SIDEBAR (ใหม่)
══════════════════════════════════════ */
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

function saveCart() {
  localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

function updateCartBadge() {
  const total = cartItems.reduce((s, i) => s + i.qty, 0); // คำนวณจำนวนสินค้าในตะกร้า
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  badge.textContent = total;  // อัพเดตจำนวนที่แสดงใน badge
  badge.classList.toggle('show', total > 0); // แสดงหรือซ่อน badge ขึ้นอยู่กับจำนวน
}

function openCart() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartSidebar')?.classList.add('open');
}
function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartSidebar')?.classList.remove('open');
}

function addToCart(name, size, price, imgSrc, buyNow = false) {
  // ตรวจสอบให้มั่นใจว่า price ไม่เป็น 0
  if (price === 0 || !price) {
    alert("⚠️ กรุณาระบุราคาของสินค้า");
    return;
  }

  const item = {
    name: name,
    size: size,
    price: price,
    imgSrc: imgSrc,  // เพิ่ม src รูปภาพน้ำหอม
    qty: 1,
    id: Date.now(),
  };

  cartItems.push(item);  // เพิ่มสินค้าลงในตะกร้า
  saveCart();            // บันทึกข้อมูลตะกร้าใน localStorage
  renderCart();          // แสดงสินค้าในตะกร้าใหม่
  updateCartBadge();     // อัปเดตจำนวนสินค้าในตะกร้า

  if (buyNow) {
    window.location.href = "checkout.html";  // หากเลือก "ซื้อเลย" ไปที่หน้า Checkout
  } else {
    showToast("เพิ่มสินค้าในตะกร้าแล้ว 🛒");  // แสดงข้อความ
  }
}

function removeFromCart(id) {
  cartItems = cartItems.filter(i => i.id !== id);
  saveCart();
  renderCart();
  updateCartBadge();
}

function changeQty(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else renderCart();
  }

  saveCart();
  updateCartBadge();
}

function changeQty(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else renderCart();
  }

  localStorage.setItem('cartItems', JSON.stringify(cartItems));

  updateCartBadge();
}

function updateCartBadge() {
  const total = cartItems.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
  /* อัปเดต cart-count เดิม (backward compat) */
  const oldCount = document.getElementById('cart-count');
  if (oldCount) oldCount.innerText = total;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const empty     = document.getElementById('cartEmpty');
  const footer    = document.getElementById('cartFooterPanel');
  if (!container) return;

  // ถ้าตะกร้าไม่มีสินค้า
  if (cartItems.length === 0) {
    if (empty)  empty.style.display  = 'block';
    if (footer) footer.style.display = 'none';
    container.innerHTML = '';
    if (empty) container.appendChild(empty);
    return;
  }

  // ถ้ามีสินค้าในตะกร้า
  if (empty)  empty.style.display  = 'none';
  if (footer) footer.style.display = 'block';
  container.innerHTML = ''; // ล้างข้อมูลเดิม

  let total = 0; // ใช้สำหรับคำนวณยอดรวม

  // แสดงสินค้าทั้งหมดในตะกร้า
  cartItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.imgSrc}" alt="${item.name}" width="50" height="50">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">${item.size}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        ${item.price && item.price > 0 ? `<div class="cart-item-price">฿${(item.price * item.qty).toLocaleString()}</div>` : ''}
      </div>
      <button class="cart-remove" onclick="removeFromCart(${item.id})">✕</button>
    `;
    container.appendChild(div);

    // คำนวณยอดรวมของสินค้าในตะกร้า
    if (item.price > 0) {
      total += item.price * item.qty;  // รวมราคา
    }
  });

  // อัปเดตยอดรวม
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) {
    totalEl.textContent = '฿' + total.toLocaleString(); // แสดงยอดรวม
  }
}

  // อัปเดต cart-items (แสดงจำนวนสินค้าในตะกร้า)
  const oldList = document.getElementById('cart-items');
  if (oldList) {
    oldList.innerHTML = '';  // ล้างข้อมูลเดิม
    cartItems.forEach(item => {
      const li = document.createElement('li');
      li.innerText = `${item.name} ${item.size} (×${item.qty})`;
      oldList.appendChild(li);
    });
  } 

/* ══════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════ */
let toastTimeout;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ══════════════════════════════════════
   PRODUCT FILTER (ใหม่)
══════════════════════════════════════ */
function applyFilters() {
  // รับค่าที่เลือกจากฟิลเตอร์ราคาและขนาด
  var priceFilter = document.getElementById('filterPrice').value;
  var sizeFilter = document.getElementById('filterSize').value;

  // ดึงข้อมูลการ์ดทั้งหมดใน Best Sellers และ All Fragrances
  var allCards = document.querySelectorAll('.cards .card');
  
  var noResults = true; // ตัวแปรตรวจสอบว่าไม่มีสินค้าที่ตรงกับการค้นหาหรือไม่

  // ลบข้อความ "ไม่มีสินค้าที่ตรงกับการค้นหา" ทุกครั้งก่อนกรอง
  var noResultsMessage = document.getElementById('noResultsMessage');
  if (noResultsMessage) {
    noResultsMessage.remove(); // ลบข้อความที่เคยแสดงไว้
  }

  // วนลูปผ่านการ์ดทั้งหมดในทั้งสองส่วน
  allCards.forEach(function(card) {
    var cardPrice = parseInt(card.getAttribute('data-price'));
    var cardSize = parseInt(card.getAttribute('data-size'));

    var showCard = true;

    // กรองตามราคา
    if (priceFilter) {
      var priceRange = priceFilter.split('-');
      var minPrice = parseInt(priceRange[0]);
      var maxPrice = parseInt(priceRange[1]);
      if (cardPrice < minPrice || cardPrice > maxPrice) {
        showCard = false;
      }
    }

    // กรองตามขนาด
    if (sizeFilter) {
      if (cardSize !== parseInt(sizeFilter)) {
        showCard = false;
      }
    }

    // แสดงหรือซ่อนการ์ด
    if (showCard) {
      card.style.display = 'block';
      noResults = false; // พบสินค้าที่ตรงกับการค้นหา
    } else {
      card.style.display = 'none';
    }
  });

  // หากไม่พบสินค้าที่ตรงกับการค้นหา
  if (noResults) {
    // สร้างข้อความถ้ายังไม่มีการแสดงข้อความ
    if (!noResultsMessage) {
      var messageElement = document.createElement('div');
      messageElement.id = 'noResultsMessage';
      messageElement.innerHTML = 'ไม่มีสินค้าที่ตรงกับการค้นหา 🌸';
      messageElement.style.textAlign = 'center';
      messageElement.style.fontSize = '18px';
      messageElement.style.color = '#e8aeb7';
      messageElement.style.marginTop = '20px';
      document.querySelector('.cards').appendChild(messageElement);
    }
  }
}

/* ══════════════════════════════════════
   FAQ ACCORDION (ใหม่)
══════════════════════════════════════ */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  /* ปิดทุกอัน */
  document.querySelectorAll('.faq-question.open').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.style.maxHeight = '0';
  });

  /* เปิดอันที่กด (ถ้ายังไม่ได้เปิด) */
  if (!isOpen) {
    btn.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

/* ══════════════════════════════════════
   STAR RATING (ใหม่)
══════════════════════════════════════ */
let selectedStars = 0;
function setStars(n) {
  selectedStars = n;
  document.querySelectorAll('#starSelect span').forEach((s, i) => {
    s.classList.toggle('active', i < n);
  });
}

/* ══════════════════════════════════════
   REVIEW FORM SUBMIT (ใหม่)
══════════════════════════════════════ */
function submitReview() {
  const name = document.getElementById('reviewName')?.value.trim();
  const text = document.getElementById('reviewText')?.value.trim();

  if (!name || !text || selectedStars === 0) {
    showToast('⚠️ กรุณากรอกข้อมูลให้ครบถ้วน');
    return;
  }
  showToast('🌸 ขอบคุณสำหรับรีวิวของคุณ!');
  document.getElementById('reviewName').value = '';
  document.getElementById('reviewText').value = '';
  setStars(0);
}

/* ══════════════════════════════════════
   CONTACT FORM VALIDATION
══════════════════════════════════════ */
function submitContact() {

  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const topic = document.getElementById('contactTopic').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (name === "" || email === "" || topic === "" || message === "") {
    showToast('⚠️ กรุณากรอกข้อมูลให้ครบก่อนส่งข้อความ');
    return;
  }

  // ตรวจสอบ email ต้องเป็น @gmail.com
  const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (!gmailPattern.test(email)) {
    showToast('⚠️ กรุณาใส่อีเมล Gmail ให้ถูกต้อง เช่น example@gmail.com');
    return;
  }

  showToast('✉️ ส่งข้อความเรียบร้อยแล้ว! เราจะตอบกลับภายใน 24 ชั่วโมง');

  document.getElementById('contactName').value = "";
  document.getElementById('contactEmail').value = "";
  document.getElementById('contactTopic').value = "";
  document.getElementById('contactMessage').value = "";
}

function goToCheckout(){

  if(cartItems.length === 0){
    showToast("🛒 กรุณาเลือกสินค้าก่อน");
    return;
  }

  window.location.href = "checkout.html";

}

function buyNow(name, size, price, imgSrc){
  let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

  // ตรวจสอบว่ามีสินค้าตัวนี้ในตะกร้าแล้วหรือไม่
  const existingItem = cartItems.find(item => item.name === name && item.size === size);

  if (existingItem) {
    // ถ้ามีสินค้าตัวเดียวกันอยู่แล้ว เพิ่มจำนวนสินค้า
    existingItem.qty += 1;
  } else {
    // ถ้าไม่มีสินค้าตัวนี้ในตะกร้า เพิ่มสินค้าใหม่
    const newItem = {
      name: name,
      size: size,
      price: price,
      imgSrc: imgSrc,  // ใช้รูปภาพแทน emoji
      qty: 1,
      id: Date.now()
    };
    cartItems.push(newItem);
  }

  // บันทึกข้อมูลตะกร้าใหม่
  localStorage.setItem("cartItems", JSON.stringify(cartItems));

  // เปลี่ยนไปที่หน้าเช็คเอาท์
  window.location.href = "checkout.html";
}

function confirmOrder() {
    const name = document.getElementById("shipName").value;
    const phone = document.getElementById("shipPhone").value;
    const address = document.getElementById("shipAddress").value;
    const payment = document.getElementById("paymentMethod").value;

    if (!name || !phone || !address || !payment) {
        alert("⚠️ กรุณากรอกข้อมูลให้ครบ");
        return;
    }

    // เพิ่มตรงนี้
    if (phone.length !== 10) {
        alert("⚠️ กรุณากรอกเบอร์โทรให้ครบ 10 หลัก");
        return;
    }

    document.getElementById("orderSuccess").style.display = "flex";
    localStorage.removeItem("cartItems");
}

function resetFilters() {
  document.getElementById('filterPrice').value = '';
  document.getElementById('filterSize').value = '';
  
  // แสดงการ์ดทั้งหมดอีกครั้ง
  document.querySelectorAll('.cards .card').forEach(card => {
    card.style.display = 'block';
  });
  
  // ลบข้อความ "ไม่มีสินค้า" ถ้ามี
  const noResultsMessage = document.getElementById('noResultsMessage');
  if (noResultsMessage) noResultsMessage.remove();
}