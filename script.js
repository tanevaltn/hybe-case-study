document.addEventListener('DOMContentLoaded', () => {
  const COLORS = {
    blue: '#6CAAFF',
    pink: '#FF5DFF',
    yellow: '#F6FF02',
    lime: '#5DE101',
    lavender: '#AC86FF',
    border: '#18181b'
  };

  const views = document.querySelectorAll('.view');
  const navPills = document.querySelectorAll('.nav-pill');
  const backBtn = document.getElementById('backBtn');
  const renderedCharts = {};

  // Section navigation
  function openView(targetId, pushHash = true) {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    views.forEach(v => v.classList.remove('active'));
    targetEl.classList.add('active');

    navPills.forEach(pill => {
      pill.classList.toggle('active', pill.dataset.nav === targetId);
    });

    if (targetId === 'home') {
      backBtn.classList.add('hidden');
    } else {
      backBtn.classList.remove('hidden');
    }

    if (pushHash) {
      history.replaceState(null, '', '#' + targetId);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    initChartsForView(targetId);
  }

  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openView(el.dataset.nav);
    });
  });

  backBtn.addEventListener('click', () => openView('home'));

  // Missing image fallback
  document.querySelectorAll('.photo-inner img').forEach(img => {
    img.addEventListener('error', () => {
      const file = img.dataset.filename || img.getAttribute('src');
      const box = document.createElement('div');
      box.className = 'img-missing-box';
      box.innerHTML = `<span>изображение не загружено:</span><code>${file}</code>`;
      img.replaceWith(box);
    });
  });

  // Image lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox]').forEach(frame => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      const cap = frame.querySelector('figcaption');
      lightboxCap.textContent = cap ? cap.textContent : '';
      lightbox.classList.remove('hidden');
    });
  });

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightboxImg.src = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Charts configuration
  const commonPieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#161822',
          font: { size: 12, weight: '600' },
          padding: 14,
          usePointStyle: true
        }
      }
    }
  };

  function makeChart(id, config) {
    if (renderedCharts[id] || typeof Chart === 'undefined') return;
    const canvas = document.getElementById(id);
    if (!canvas) return;
    renderedCharts[id] = new Chart(canvas, config);
  }

  function initChartsForView(viewId) {
    if (viewId === 'home') {
      makeChart('chartHomeOverview', {
        type: 'doughnut',
        data: {
          labels: [
            'этика и границы (3)',
            'кадры и культура (6)',
            'здоровье и нагрузка (4)',
            'утечки и IPO (3)',
            'суды и финансы (3)'
          ],
          datasets: [{
            data: [3, 6, 4, 3, 3],
            backgroundColor: [COLORS.lime, COLORS.pink, COLORS.blue, COLORS.yellow, COLORS.lavender],
            borderColor: COLORS.border,
            borderWidth: 1.8
          }]
        },
        options: { ...commonPieOptions, cutout: '52%' }
      });
    }

    if (viewId === 'sec1') {
      makeChart('chartSec1', {
        type: 'bar',
        data: {
          labels: ['Teen Top (2011)', 'KATSEYE дебют (2024)', 'KATSEYE Gnarly (2025)'],
          datasets: [{
            label: 'возраст младшего участника (лет)',
            data: [15, 16, 17],
            backgroundColor: [COLORS.pink, COLORS.blue, COLORS.lavender],
            borderColor: COLORS.border,
            borderWidth: 1.8,
            borderRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true, max: 20, title: { display: true, text: 'лет' } }
          },
          plugins: { legend: { display: false } }
        }
      });
    }

    if (viewId === 'sec2') {
      makeChart('chartSec2Deal', {
        type: 'doughnut',
        data: {
          labels: ['осталось в отчёте (2,566 млрд · 61,6%)', 'срезано после огласки (1,597 млрд · 38,4%)'],
          datasets: [{
            data: [2566, 1597],
            backgroundColor: [COLORS.blue, COLORS.lime],
            borderColor: COLORS.border,
            borderWidth: 1.8
          }]
        },
        options: { ...commonPieOptions, cutout: '54%' }
      });

      makeChart('chartSec2Types', {
        type: 'pie',
        data: {
          labels: ['топ-менеджмент и кадры', 'внутренняя среда и стафф', 'корпоративные конфликты'],
          datasets: [{
            data: [4, 4, 3],
            backgroundColor: [COLORS.pink, COLORS.lavender, COLORS.yellow],
            borderColor: COLORS.border,
            borderWidth: 1.8
          }]
        },
        options: commonPieOptions
      });
    }

    if (viewId === 'sec3') {
      makeChart('chartSec3Gen5', {
        type: 'bar',
        data: {
          labels: ['ILLIT (N=5)', 'Hearts2Hearts (N=8)', 'RESCENE (N=5)', 'tripleS (N=24)', 'KiiiKiii (N=5)'],
          datasets: [
            {
              label: 'крупные релизы',
              data: [4, 3, 2, 3, 2],
              backgroundColor: COLORS.pink,
              borderColor: COLORS.border,
              borderWidth: 1.6,
              borderRadius: 8
            },
            {
              label: 'всего релизов (с синглами)',
              data: [12, 13, 11, 10, 4],
              backgroundColor: COLORS.blue,
              borderColor: COLORS.border,
              borderWidth: 1.6,
              borderRadius: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true, max: 15 } },
          plugins: { legend: { position: 'bottom' } }
        }
      });

      makeChart('chartSec3Hiatus', {
        type: 'doughnut',
        data: {
          labels: ['физические травмы (40%)', 'тревожность и ментальное (40%)', 'общее состояние здоровья (20%)'],
          datasets: [{
            data: [2, 2, 1],
            backgroundColor: [COLORS.blue, COLORS.pink, COLORS.lime],
            borderColor: COLORS.border,
            borderWidth: 1.8
          }]
        },
        options: { ...commonPieOptions, cutout: '52%' }
      });
    }

    if (viewId === 'sec4') {
      makeChart('chartSec4IPO', {
        type: 'doughnut',
        data: {
          labels: ['Бан Ши Хёк (156,8 млрд · 59,6%)', 'остальные 4 фигуранта (106,3 млрд · 40,4%)'],
          datasets: [{
            data: [156.8, 106.3],
            backgroundColor: [COLORS.pink, COLORS.blue],
            borderColor: COLORS.border,
            borderWidth: 1.8
          }]
        },
        options: { ...commonPieOptions, cutout: '54%' }
      });
    }

    if (viewId === 'sec5') {
      makeChart('chartSec5Finance', {
        type: 'bar',
        data: {
          labels: ['Выручка ADOR 2023', 'Выручка ADOR 2025', 'Убыток HYBE Q3 2025', 'Убыток HYBE Q4 2025'],
          datasets: [{
            label: 'млрд вон',
            data: [110.3, 29.6, 52.0, 274.5],
            backgroundColor: [COLORS.lime, COLORS.blue, COLORS.yellow, COLORS.pink],
            borderColor: COLORS.border,
            borderWidth: 1.8,
            borderRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true } },
          plugins: { legend: { display: false } }
        }
      });

      makeChart('chartSec5Courts', {
        type: 'doughnut',
        data: {
          labels: ['иски HYBE проиграны / отклонены (75%)', 'решение в пользу ADOR (25%)'],
          datasets: [{
            data: [3, 1],
            backgroundColor: [COLORS.lime, COLORS.lavender],
            borderColor: COLORS.border,
            borderWidth: 1.8
          }]
        },
        options: { ...commonPieOptions, cutout: '54%' }
      });
    }
  }

  const initialHash = location.hash.replace('#', '');
  if (initialHash && document.getElementById(initialHash)) {
    openView(initialHash, false);
  } else {
    initChartsForView('home');
  }
});
