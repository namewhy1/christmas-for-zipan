/* ==================== 美化增强交互脚本 ==================== */

(function() {
  'use strict';

  // 创建浮动粒子效果
  function createFloatingParticles() {
    const container = document.getElementById('app');
    if (!container) return;

    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.className = 'floating-particle';
      particle.style.cssText = `
        position: fixed;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: radial-gradient(circle, #fff 0%, rgba(255,255,255,0.3) 70%, transparent 100%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        box-shadow: 0 0 ${Math.random() * 10 + 5}px rgba(255, 196, 230, ${Math.random() * 0.5 + 0.3});
        animation: floatParticle ${Math.random() * 20 + 10}s infinite ease-in-out;
      `;
      container.appendChild(particle);
    }

    // 添加粒子浮动动画
    if (!document.querySelector('style[data-particles="true"]')) {
      const style = document.createElement('style');
      style.setAttribute('data-particles', 'true');
      style.textContent = `
        @keyframes floatParticle {
          0% { transform: translateY(0) translateX(0); opacity: ${Math.random() * 0.5 + 0.3}; }
          25% { transform: translateY(-${Math.random() * 50}px) translateX(${Math.random() * 50 - 25}px); opacity: ${Math.random() * 0.5 + 0.5}; }
          50% { transform: translateY(-${Math.random() * 100}px) translateX(${Math.random() * 100 - 50}px); opacity: ${Math.random() * 0.5 + 0.3}; }
          75% { transform: translateY(-${Math.random() * 50}px) translateX(${Math.random() * 50 - 25}px); opacity: ${Math.random() * 0.5 + 0.4}; }
          100% { transform: translateY(0) translateX(0); opacity: ${Math.random() * 0.5 + 0.3}; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // 增强按钮交互
  function enhanceButtonInteractions() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        // 添加波纹效果
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          left: ${x}px;
          top: ${y}px;
          animation: ripple 0.6s ease-out;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
      });

      button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
      });

      button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
      });
    });
  }

  // 添加涟漪动画
  function addRippleAnimation() {
    if (!document.querySelector('style[data-ripple="true"]')) {
      const style = document.createElement('style');
      style.setAttribute('data-ripple', 'true');
      style.textContent = `
        @keyframes ripple {
          from {
            transform: scale(0);
            opacity: 1;
          }
          to {
            transform: scale(1);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // 增强输入框焦点效果
  function enhanceInputs() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 20px rgba(255, 107, 184, 0.5), inset 0 1px 0 rgba(255,255,255,0.2)';
      });

      input.addEventListener('blur', function() {
        this.style.boxShadow = '';
      });
    });
  }

  // 滚动性能优化
  function optimizeScrollPerformance() {
    let scrollTimeout;
    let isScrolling = false;

    window.addEventListener('scroll', function() {
      if (!isScrolling) {
        isScrolling = true;
        document.body.style.pointerEvents = 'none';
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
        document.body.style.pointerEvents = 'auto';
      }, 150);
    }, { passive: true });
  }

  // 添加懒加载图片
  function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-lazy]');
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.lazy;
            entry.target.removeAttribute('data-lazy');
            observer.unobserve(entry.target);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }
  }

  // 增强页面可见性变化处理
  function enhanceVisibilityHandling() {
    document.addEventListener('visibilitychange', function() {
      if (document.hidden) {
        // 页面隐藏时暂停动画
        document.querySelectorAll('[class*="animation"]').forEach(el => {
          el.style.animationPlayState = 'paused';
        });
      } else {
        // 页面显示时恢复动画
        document.querySelectorAll('[class*="animation"]').forEach(el => {
          el.style.animationPlayState = 'running';
        });
      }
    });
  }

  // 添加键盘快捷键
  function addKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
      // ESC 关闭所有模态框
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(modal => {
          modal.classList.add('hidden');
        });
      }

      // Space 触发主按钮
      if (e.code === 'Space' && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.click();
      }
    });
  }

  // 添加性能监测
  function monitorPerformance() {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            if (entry.duration > 100) {
              console.warn(`⚠️ 性能警告: ${entry.name} 耗时 ${entry.duration.toFixed(2)}ms`);
            }
          });
        });
        observer.observe({ entryTypes: ['measure', 'navigation'] });
      } catch (e) {
        console.log('性能监测不支持');
      }
    }
  }

  // 增强无障碍访问
  function enhanceAccessibility() {
    // 添加焦点指示器
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-focus');
      }
    });

    document.addEventListener('click', function() {
      document.body.classList.remove('keyboard-focus');
    });

    // 添加焦点指示器样式
    if (!document.querySelector('style[data-a11y="true"]')) {
      const style = document.createElement('style');
      style.setAttribute('data-a11y', 'true');
      style.textContent = `
        body.keyboard-focus button:focus,
        body.keyboard-focus input:focus,
        body.keyboard-focus textarea:focus {
          outline: 2px solid #ff85c0;
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // 初始化所有增强
  function init() {
    // 等待 DOM 完全加载
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initialize);
    } else {
      initialize();
    }
  }

  function initialize() {
    // 创建浮动粒子
    createFloatingParticles();

    // 增强交互
    enhanceButtonInteractions();
    addRippleAnimation();
    enhanceInputs();
    addKeyboardShortcuts();
    enhanceAccessibility();

    // 性能优化
    optimizeScrollPerformance();
    lazyLoadImages();
    enhanceVisibilityHandling();

    // 性能监测（仅在开发模式）
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      monitorPerformance();
    }

    console.log('✨ 页面美化增强已加载');
  }

  // 启动
  init();

  // 导出函数供外部使用
  window.EnhancementAPI = {
    createFloatingParticles,
    enhanceButtonInteractions,
    addKeyboardShortcuts
  };
})();
