document.addEventListener('DOMContentLoaded', function () {
  const root = document.getElementById('bte-configurator');
  if (!root) return;

  const summaryList = document.getElementById('bte-summary-list');
  const totalEl = document.getElementById('bte-total-price');
  const monoText = document.getElementById('bte_mono_text');
  const stdBox = document.getElementById('bte_std_box');
  const customBox = document.getElementById('bte_custom_box');
  const addBtn = document.getElementById('bte-add-to-bag');
  const statusEl = document.getElementById('bte-status');

  function getSelected(name) {
    return root.querySelector(`input[name="${name}"]:checked`);
  }

  function updateUI() {
    root.querySelectorAll('.bte-card').forEach(card => {
      const radio = card.querySelector('input[type="radio"]');
      card.classList.toggle('selected', radio && radio.checked);
    });

    const fabric = getSelected('bte_fabric');
    let total = fabric ? parseFloat(fabric.dataset.price || 0) : 0;

    const cats = ['fit', 'sleeve', 'collar', 'cuff', 'button', 'pocket'];
    const lines = [];
    if (fabric) lines.push(['Fabric', fabric.value]);

    cats.forEach(cat => {
      const el = getSelected('bte_' + cat);
      if (el) {
        total += parseFloat(el.dataset.mod || 0);
        lines.push([cat.charAt(0).toUpperCase() + cat.slice(1), el.value]);
      }
    });

    const mono = monoText.value.trim();
    if (mono) {
      total += 250;
      lines.push(['Monogram', mono]);
    }

    summaryList.innerHTML = lines.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join('');
    totalEl.textContent = '₹' + total.toLocaleString('en-IN');
    return total;
  }

  root.addEventListener('change', function (e) {
    if (e.target.name === 'bte_size_mode') {
      const isCustom = e.target.value === 'Custom';
      stdBox.style.display = isCustom ? 'none' : 'block';
      customBox.style.display = isCustom ? 'grid' : 'none';
    }
    updateUI();
  });

  monoText.addEventListener('input', updateUI);
  updateUI();

  addBtn.addEventListener('click', function () {
    const total = updateUI();
    const sizeMode = getSelected('bte_size_mode').value;
    let measText = document.getElementById('bte_std_size').value;
    if (sizeMode === 'Custom') {
      measText = `Collar:${m_collar.value}, Chest:${m_chest.value}, Waist:${m_waist.value}, Shoulder:${m_shoulder.value}, Sleeve:${m_sleeve.value}, Length:${m_length.value}`;
    }
    const mono = monoText.value.trim()
      ? `${monoText.value.trim()} (${document.getElementById('bte_mono_style').value}, ${document.getElementById('bte_mono_place').value}, ${document.getElementById('bte_mono_color').value})`
      : '';

    const fd = new FormData();
    fd.append('action', 'bte_add_custom_shirt');
    fd.append('nonce', BTE_DATA.nonce);
    fd.append('fabric', getSelected('bte_fabric')?.value || '');
    fd.append('fit', getSelected('bte_fit')?.value || '');
    fd.append('sleeve', getSelected('bte_sleeve')?.value || '');
    fd.append('collar', `${getSelected('bte_collar')?.value || ''} (${document.getElementById('bte_collar_stiffness').value})`);
    fd.append('cuff', getSelected('bte_cuff')?.value || '');
    fd.append('button', getSelected('bte_button')?.value || '');
    fd.append('pocket', `${getSelected('bte_pocket')?.value || ''} · ${document.getElementById('bte_placket').value} · ${document.getElementById('bte_back_pleat').value} · ${document.getElementById('bte_bottom_cut').value}`);
    fd.append('monogram', mono);
    fd.append('size_mode', sizeMode);
    fd.append('measurements', measText);
    fd.append('total_price', total);
    if (sizeMode === 'Custom') {
      fd.append('collar_m', m_collar.value);
      fd.append('chest_m', m_chest.value);
      fd.append('waist_m', m_waist.value);
      fd.append('shoulder_m', m_shoulder.value);
      fd.append('sleeve_m', m_sleeve.value);
      fd.append('length_m', m_length.value);
    }

    addBtn.disabled = true;
    statusEl.textContent = 'Adding to bag...';
    fetch(BTE_DATA.ajax_url, { method: 'POST', body: fd })
      .then(r => r.json())
      .then(res => {
        addBtn.disabled = false;
        if (res.success) {
          statusEl.innerHTML = `${res.data.message} <a href="${res.data.cart_url}" style="text-decoration:underline;">View Bag →</a>`;
        } else {
          statusEl.textContent = res.data?.message || 'Error adding to bag.';
        }
      })
      .catch(() => {
        addBtn.disabled = false;
        statusEl.textContent = 'Network error.';
      });
  });
});
