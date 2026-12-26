/* ═══════════════════════════════════════════════════════
   SocialKitty 落地页 · 交互脚本
   语言切换 / 滚动显现 / 数字动画 / 复制反馈 / 移动端菜单
   ═══════════════════════════════════════════════════════ */
;(function () {
  'use strict'

  /* ── 语言初始化：先捕获中文基准，再应用已存偏好（默认中文） ── */
  SAI18N.captureZh()
  var stored = SAI18N.getStoredLang()
  if (stored === 'en' || stored === 'zh') SAI18N.applyLang(stored)

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      SAI18N.applyLang(btn.getAttribute('data-lang'))
    })
  })

  /* ── 顶栏滚动状态 ── */
  var header = document.getElementById('siteHeader')
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 24)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  /* ── 移动端菜单 ── */
  var menuToggle = document.getElementById('menuToggle')
  var mainNav = document.getElementById('mainNav')
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      mainNav.classList.toggle('open')
    })
    mainNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mainNav.classList.remove('open')
      })
    })
  }

  /* ── 滚动显现 ── */
  var revealEls = document.querySelectorAll('.reveal')
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    revealEls.forEach(function (el) {
      io.observe(el)
    })
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in')
    })
  }

  /* ── 数字滚动动画 ── */
  var countEls = document.querySelectorAll('.count')
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0
    var duration = 1200
    var start = null
    function step(ts) {
      if (!start) start = ts
      var p = Math.min((ts - start) / duration, 1)
      var eased = 1 - Math.pow(1 - p, 3)
      el.textContent = Math.round(target * eased)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target)
            cio.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.6 }
    )
    countEls.forEach(function (el) {
      cio.observe(el)
    })
  }

  /* ── 复制联系方式 + Toast ── */
  var toast = document.getElementById('toast')
  var toastTimer = null
  function showToast(msg) {
    var isEn = document.documentElement.lang === 'en'
    toast.textContent = isEn ? 'Copied!' : msg
    toast.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(function () {
      toast.classList.remove('show')
    }, 1800)
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy')
      var done = function () {
        showToast('已复制')
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(done)
          .catch(function () {
            fallbackCopy(text, done)
          })
      } else {
        fallbackCopy(text, done)
      }
    })
  })
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy')
      done()
    } catch (e) {
      /* 忽略 */
    }
    document.body.removeChild(ta)
  }

  /* ── FAQ 手风琴：同时只展开一条 ── */
  var faqItems = document.querySelectorAll('.faq-item')
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false
        })
      }
    })
  })

  /* ── 页脚年份 ── */
  var yearEl = document.getElementById('year')
  if (yearEl) yearEl.textContent = String(new Date().getFullYear())
})()
