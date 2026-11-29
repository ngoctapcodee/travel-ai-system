/* =====================================================================
   NGĂN KÉO CHI TIẾT & KẾT NỐI ĐỊNH TUYẾN THẬT  (tiền tố .hj- + destroy)

   Các nút hành động nối thẳng tới router của travelai-system:
   - "Xem trên bản đồ"   -> mở Google Maps / trang bản đồ
   - "Lên lịch trình AI" -> điều hướng client tới /ai-chat?dest=...
   - "Xem tour"          -> điều hướng client tới /booking/tours?dest=...
   ===================================================================== */
import { wait } from './utils.js';

export function createDetail({ el, onOpen = () => {}, onClose = () => {}, onAction = () => {} }) {
  const $ = s => el.querySelector(s);
  const msg = $('.hj-dt-note'), cardText = $('.hj-dt-postcard-txt');
  let cur = null, typing = 0;

  function syncPostcard() {
    cardText.textContent = msg.value || 'Ghi vài dòng cảm nhận tại phố cổ…';
    cardText.classList.toggle('is-empty', !msg.value);
  }
  msg.addEventListener('input', syncPostcard);

  function open(item, kind = 'landmark', dest) {
    if (!item || !dest) return;
    cur = { item, kind, dest };
    const isDish = kind === 'dish';

    $('.hj-dt-eyebrow').textContent = `${dest.key} · ${isDish ? 'Ẩm thực đặc sản' : 'Thắng cảnh di sản'}`;
    $('.hj-dt-postcard-mono').textContent = `Bưu thiếp · ${dest.key}`;
    $('.hj-dt-img').src = item.img;
    $('.hj-dt-img').alt = item.name;
    $('.hj-dt-name').textContent = item.name;
    $('.hj-dt-short').textContent = item.short;
    $('.hj-dt-desc').textContent = item.desc;

    $('.hj-dt-story-lbl').textContent = isDish ? 'Hương vị đặc trưng' : 'Câu chuyện & lịch sử';
    $('.hj-dt-story').textContent = isDish ? item.taste : item.history;

    $('.hj-dt-where-lbl').textContent = isDish ? 'Ăn ở đâu ngon' : 'Giờ mở cửa';
    $('.hj-dt-where').textContent = isDish ? item.whereToEat : item.hours;

    $('.hj-dt-price').textContent = item.price || 'Tham quan tự do';
    const addrBox = $('.hj-dt-addr-grp');
    addrBox.hidden = isDish;
    if (!isDish) $('.hj-dt-addr').textContent = item.address || '';

    $('.hj-dt-map').href = item.mapUrl || '#';
    msg.value = '';
    syncPostcard();

    el.classList.add('is-on');
    el.setAttribute('aria-hidden', 'false');
    onOpen();

    if (!el.closest('.hj-root')?.classList.contains('hj-is-auto')) {
      setTimeout(() => $('.hj-detail__x')?.focus({ preventScroll: true }), 60);
    }
  }

  function close() {
    if (!el.classList.contains('is-on')) return;
    typing++;
    el.classList.remove('is-on');
    el.setAttribute('aria-hidden', 'true');
    onClose();
  }

  async function type(text, alive = () => true) {
    const id = ++typing;
    msg.value = '';
    for (const ch of Array.from(text)) {
      if (id !== typing || !alive()) return;
      msg.value += ch;
      syncPostcard();
      await wait(ch === ' ' ? 60 : 35);
    }
  }

  const closeBtns = [...el.querySelectorAll('[data-hj-close]')];
  closeBtns.forEach(b => b.addEventListener('click', close));

  const onKeyDown = e => { if (e.key === 'Escape') close(); };
  window.addEventListener('keydown', onKeyDown);

  const onAiClick = () => {
    if (!cur) return;
    const { dest, item } = cur;
    close();
    onAction({
      type: 'itinerary',
      dest: dest.slug,
      destName: dest.key,
      itemName: item.name
    });
  };

  const onTourClick = () => {
    if (!cur) return;
    const { dest } = cur;
    close();
    onAction({
      type: 'tours',
      dest: dest.slug,
      query: dest.tourQuery,
      province: dest.province
    });
  };

  $('.hj-dt-ai').addEventListener('click', onAiClick);
  $('.hj-dt-tours').addEventListener('click', onTourClick);

  return {
    open,
    close,
    type,
    get isOpen() { return el.classList.contains('is-on'); },
    destroy() {
      close();
      msg.removeEventListener('input', syncPostcard);
      closeBtns.forEach(b => b.removeEventListener('click', close));
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
