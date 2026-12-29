(() => {
  const showToast = (msg) => {
    let el = document.getElementById('cssbuy-clone-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cssbuy-clone-toast';
      Object.assign(el.style, {
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#1f2937',
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
        zIndex: '100001',
        opacity: '0',
        transition: 'opacity 0.2s ease',
        pointerEvents: 'none',
      });
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = '0'; }, 1600);
  };

  const closeAllDropdowns = () => {
    document.querySelectorAll('.cssbuy-clone-dropdown.open').forEach((d) => d.classList.remove('open'));
  };

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.cssbuy-clone-dropdown') && !e.target.closest('[data-dd-trigger]')) {
      closeAllDropdowns();
    }
  });

  const positionDropdown = (dd, anchor) => {
    const r = anchor.getBoundingClientRect();
    dd.classList.add('open');
    const dw = dd.offsetWidth || 190;
    let left = r.right - dw;
    if (left < 10) left = 10;
    if (left + dw > window.innerWidth - 10) left = window.innerWidth - dw - 10;
    dd.style.top = `${r.bottom + 8}px`;
    dd.style.left = `${left}px`;
  };

  // Logo -> Home
  document.querySelectorAll('img[src$="logo.svg"]').forEach((img) => {
    const clickable = img.closest('#logo_title_light, .pointer') || img;
    clickable.style.cursor = 'pointer';
    clickable.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = './index.html';
    });
  });

  // User avatar dropdown (attach to ALL header avatars so both sticky & hero headers work)
  const avatarImgs = document.querySelectorAll(
    '.page_title img[src*="avatar"], .page_title img[src*="user_icon"], .page_title img[src*="user_l"], img.avatar'
  );
  if (avatarImgs.length > 0) {
    const userMenu = document.createElement('div');
    userMenu.className = 'cssbuy-clone-dropdown';
    userMenu.innerHTML = `
      <a href="./index.html">Dashboard</a>
      <a href="./parcels.html">Orders</a>
      <a href="./parcels.html">Warehouse</a>
      <a href="./parcels.html" class="dd-active">My Parcels</a>
      <button type="button" data-toast="Affiliate Center (demo)">Affiliate Center</button>
      <button type="button" data-toast="Log out (demo)">Log out</button>
    `;
    userMenu.querySelectorAll('button[data-toast]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllDropdowns();
        showToast(btn.getAttribute('data-toast'));
      });
    });
    document.body.appendChild(userMenu);

    const boundTriggers = new Set();
    avatarImgs.forEach((avatarImg) => {
      const trigger = avatarImg.closest('.el-dropdown, .el-tooltip__trigger, .pointer') || avatarImg.parentElement || avatarImg;
      if (boundTriggers.has(trigger)) return;
      boundTriggers.add(trigger);
      trigger.setAttribute('data-dd-trigger', 'user');
      trigger.style.cursor = 'pointer';
      trigger.title = 'Account menu';
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = userMenu.classList.contains('open') && userMenu._anchor === trigger;
        closeAllDropdowns();
        if (!wasOpen) {
          userMenu._anchor = trigger;
          positionDropdown(userMenu, trigger);
        }
      });
    });
  }

  // Sidebar / menu items named "My Parcels"
  document.querySelectorAll('.inter_item, .menu_item, a, div').forEach((el) => {
    if (el.children.length > 0 && !el.classList.contains('inter_item')) return;
    if ((el.textContent || '').trim() === 'My Parcels') {
      el.style.cursor = 'pointer';
      el.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = './parcels.html';
      });
    }
  });

  // Parcels page
  if (location.pathname.endsWith('/parcels.html')) {
    // Open parcel detail from card thumbnail or Track Shipment button
    document.querySelectorAll('.has_img, .package_img .package, .btn_normal').forEach((el) => {
      const txt = (el.textContent || '').trim();
      if (el.classList.contains('btn_normal') && !/track|detail|view/i.test(txt)) return;
      el.style.cursor = 'pointer';
      el.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = './parcel-detail.html';
      });
    });

    // Tracking number click -> parcel-detail.html; copy icon -> clipboard
    document.querySelectorAll('.trackingNumber').forEach((el) => {
      const copyIcon = el.querySelector('img, svg, .pointer');
      if (copyIcon) {
        copyIcon.addEventListener('click', (e) => {
          e.stopPropagation();
          const num = (el.textContent || '').trim();
          if (navigator.clipboard && num) {
            navigator.clipboard.writeText(num).then(() => showToast(`Copied: ${num}`));
          }
        });
      }
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        window.location.href = './parcel-detail.html';
      });
    });

    // Add ⋮ action menu on parcel card matching real CSSBuy UI
    const cardRight = document.querySelector('.product_btn, .tip_list');
    const parcelMenu = document.createElement('div');
    parcelMenu.className = 'cssbuy-clone-dropdown';
    parcelMenu.innerHTML = `
      <a href="./parcel-detail.html">Package Details</a>
      <a href="./parcel-detail.html">Track Shipment</a>
    `;
    document.body.appendChild(parcelMenu);

    if (cardRight) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'cssbuy-parcel-more-btn';
      moreBtn.setAttribute('data-dd-trigger', 'parcel');
      moreBtn.setAttribute('aria-label', 'More actions');
      moreBtn.textContent = '⋮';
      moreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = parcelMenu.classList.contains('open');
        closeAllDropdowns();
        if (!wasOpen) positionDropdown(parcelMenu, moreBtn);
      });
      cardRight.appendChild(moreBtn);
    }

    // Status tabs with aria-selected + green active indicator
    const tabs = document.querySelectorAll('.el-tabs__item');
    const activeBar = document.querySelector('.el-tabs__active-bar');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        if (activeBar) {
          activeBar.style.width = `${tab.offsetWidth}px`;
          activeBar.style.transform = `translateX(${tab.offsetLeft}px)`;
        }
      });
    });
  }

  // Parcel detail page
  if (location.pathname.endsWith('/parcel-detail.html')) {
    document.querySelectorAll('img[src*="arrow_left"]').forEach((img) => {
      const target = img.closest('.pointer, .back_icon, div') || img;
      target.style.cursor = 'pointer';
      target.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = './parcels.html';
      });
    });

    document.querySelectorAll('img[src*="copy"]').forEach((img) => {
      const target = img.closest('.pointer') || img;
      target.style.cursor = 'pointer';
      target.addEventListener('click', () => {
        const num = 'CP558437270CN';
        if (navigator.clipboard) {
          navigator.clipboard.writeText(num).then(() => showToast(`Copied: ${num}`));
        }
      });
    });
  }
})();
