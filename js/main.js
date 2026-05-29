// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      
      const spans = menuToggle.querySelectorAll('span');
      if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // 当前页面高亮
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinksItems = document.querySelectorAll('.nav-links a');
  navLinksItems.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 滚动动画
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        entry.target.style.opacity = '1';
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.card, .timeline-item, .portfolio-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // 表单提交处理
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('感谢您的留言！我会尽快回复您。');
      contactForm.reset();
    });
  }

  // 平滑滚动到锚点
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // 作品筛选功能
  const filterButtons = document.querySelectorAll('.btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const category = this.textContent.trim();
      
      filterButtons.forEach(btn => {
        btn.classList.remove('active-filter');
        if (btn.textContent.trim() === category) {
          btn.classList.add('active-filter');
        }
      });

      portfolioCards.forEach(card => {
        card.style.display = 'none';
        card.style.opacity = '0';
        
        setTimeout(() => {
          if (category === '全部' || card.dataset.category === getCategoryKey(category)) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
            }, 50);
          }
        }, 300);
      });
    });
  });

  function getCategoryKey(categoryName) {
    const categoryMap = {
      '全部': '',
      'app': 'app',
      '官网': 'website',
      'b端': 'b2b',
      'h5页面': 'h5',
      'banner': 'banner',
      '品牌相关': 'brand',
      '视频': 'video'
    };
    return categoryMap[categoryName] || '';
  }

  // 图片放大功能
  const zoomableImages = document.querySelectorAll('.work-image');
  const imageOverlay = document.getElementById('imageOverlay');
  const overlayImage = document.getElementById('overlayImage');
  const closeOverlay = document.getElementById('closeOverlay');

  zoomableImages.forEach(img => {
    img.addEventListener('click', function() {
      if (imageOverlay && overlayImage) {
        overlayImage.src = this.src;
        imageOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function hideOverlay() {
    if (imageOverlay) {
      imageOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (closeOverlay) {
    closeOverlay.addEventListener('click', hideOverlay);
  }

  if (imageOverlay) {
    imageOverlay.addEventListener('click', function(e) {
      if (e.target === imageOverlay) {
        hideOverlay();
      }
    });
  }

  // ESC 键关闭遮罩
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      hideOverlay();
    }
  });
});

// 智能返回函数 - 根据来源页面返回
function goBack() {
  // 获取来源页面
  const referrer = document.referrer;
  
  // 检查是否来自首页
  if (referrer.includes('index.html') || referrer.includes('/?')) {
    window.location.href = 'index.html';
  }
  // 检查是否来自个人作品页面
  else if (referrer.includes('portfolio.html')) {
    window.location.href = 'portfolio.html';
  }
  // 默认返回个人作品页面
  else {
    window.location.href = 'portfolio.html';
  }
}
