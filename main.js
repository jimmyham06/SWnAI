/**
 * 개인 포트폴리오 웹사이트 JavaScript (main.js)
 * 주요 기능:
 * 1. 모바일 햄버거 메뉴 열기/닫기 및 접근성(aria-expanded) 제어
 * 2. 스크롤 위치에 따른 내비게이션 활성 링크(Active link) 자동 갱신
 * 3. 문의하기(Contact Form) 실시간 유효성 검사 및 토스트 피드백
 * 4. 상단 이동(Back to top) 버튼
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------------------------------------------------------------------
  // 1. 모바일 햄버거 메뉴 토글
  // ---------------------------------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && primaryNav) {
    const toggleMenu = () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.classList.toggle('open', !isOpen);
      primaryNav.classList.toggle('open', !isOpen);
    };

    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('open');
      primaryNav.classList.remove('open');
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // 메뉴 항목 클릭 시 메뉴 닫기
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // 메뉴 외부 영역 클릭 시 닫기
    document.addEventListener('click', (e) => {
      if (!primaryNav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMenu();
      }
    });

    // ESC 키 입력 시 메뉴 닫기 (접근성)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 2. 스크롤 감지를 통한 활성 내비게이션 링크 표시 (Scroll Spy)
  // ---------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  const handleScrollActiveLink = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const headerOffset = 120; // 헤더 높이 및 여유 버퍼

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - headerOffset;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', handleScrollActiveLink, { passive: true });

  // ---------------------------------------------------------------------------
  // 3. 문의하기(Contact Form) 유효성 검증 및 토스트 알림
  // ---------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('userName');
  const emailInput = document.getElementById('userEmail');
  const messageInput = document.getElementById('userMessage');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  // 토스트 메시지 표시 함수
  const showToast = (message) => {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;
    
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  };

  // 이메일 정규표현식 검증
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // 필드 에러 상태 업데이트
  const setFieldError = (inputEl, errorEl, message) => {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      inputEl.classList.remove('has-error');
      errorEl.textContent = '';
    }
  };

  // 입력 시 실시간 에러 해제
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length > 0) {
        setFieldError(nameInput, nameError, '');
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      if (isValidEmail(emailInput.value.trim())) {
        setFieldError(emailInput, emailError, '');
      }
    });
  }

  if (messageInput) {
    messageInput.addEventListener('input', () => {
      if (messageInput.value.trim().length >= 5) {
        setFieldError(messageInput, messageError, '');
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const messageVal = messageInput ? messageInput.value.trim() : '';

      // 이름 검증
      if (!nameVal) {
        setFieldError(nameInput, nameError, '이름을 입력해 주세요.');
        isValid = false;
      } else {
        setFieldError(nameInput, nameError, '');
      }

      // 이메일 검증
      if (!emailVal) {
        setFieldError(emailInput, emailError, '이메일 주소를 입력해 주세요.');
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, emailError, '올바른 이메일 형식(example@domain.com)을 입력해 주세요.');
        isValid = false;
      } else {
        setFieldError(emailInput, emailError, '');
      }

      // 메시지 검증
      if (!messageVal) {
        setFieldError(messageInput, messageError, '문의 메시지를 입력해 주세요.');
        isValid = false;
      } else if (messageVal.length < 5) {
        setFieldError(messageInput, messageError, '메시지는 최소 5자 이상 작성해 주세요.');
        isValid = false;
      } else {
        setFieldError(messageInput, messageError, '');
      }

      if (isValid) {
        // 성공 처리
        showToast('메시지가 성공적으로 전송되었습니다! 곧 회신드리겠습니다.');
        contactForm.reset();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 4. 페이지 상단 이동(Back to Top)
  // ---------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

