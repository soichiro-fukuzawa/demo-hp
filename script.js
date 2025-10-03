document.addEventListener('DOMContentLoaded', () => {

    // --- 共通: ヘッダーのスクロールイベント ---
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- 共通: 要素のフェードインアニメーション ---
    const faders = document.querySelectorAll('.fade-in');
    if (faders.length > 0) {
        const appearOptions = {
            threshold: 0.2,
            rootMargin: "0px 0px -50px 0px"
        };
        const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('visible');
                    appearOnScroll.unobserve(entry.target);
                }
            });
        }, appearOptions);

        faders.forEach(fader => {
            appearOnScroll.observe(fader);
        });
    }

    // --- 共通専用: ハンバーガーメニュー ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburgerBtn && mobileMenu) {
        const menuIcon = document.getElementById('menu-icon');
        const closeIcon = document.getElementById('close-icon');

        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            document.body.classList.toggle('body-no-scroll'); // Add this line to toggle scroll lock
            if(menuIcon && closeIcon){
                menuIcon.classList.toggle('hidden');
                closeIcon.classList.toggle('hidden');
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                document.body.classList.remove('body-no-scroll'); // Remove scroll lock on link click
                if(menuIcon && closeIcon){
                    menuIcon.classList.remove('hidden');
                    closeIcon.classList.add('hidden');
                }
            });
        });
    }
    
    // --- 共通専用: トップへ戻るボタン ---
    const toTopBtn = document.getElementById('back-to-top');
    if(toTopBtn){
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                toTopBtn.classList.remove('hidden');
            } else {
                toTopBtn.classList.add('hidden');
            }
        });
        toTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- お問い合わせページ専用: フォームバリデーション ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const formMessage = document.getElementById('form-message');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            contactForm.querySelectorAll('[required]').forEach(input => {
                let isFieldValid = true;
                if (input.type === 'radio') {
                    const radioGroup = contactForm.querySelectorAll(`input[name="${input.name}"]`);
                    if (![...radioGroup].some(radio => radio.checked)) {
                       isFieldValid = false;
                    }
                } else if (input.type === 'checkbox') {
                     if (!input.checked) isFieldValid = false;
                } else {
                    if (!input.value.trim()) isFieldValid = false;
                }

                if (!isFieldValid) {
                    isValid = false;
                    if(input.type !== 'radio' && input.type !== 'checkbox') {
                        input.style.borderColor = '#C00404';
                    }
                } else {
                     if(input.type !== 'radio' && input.type !== 'checkbox') {
                       input.style.borderColor = '#d1d5db';
                    }
                }
            });

            if (isValid) {
                formMessage.innerHTML = '<p class="text-green-600">お問い合わせいただきありがとうございます。メッセージは正常に送信されました。</p>';
                contactForm.reset();
                 contactForm.querySelectorAll('[required]').forEach(input => {
                     if(input.type !== 'radio' && input.type !== 'checkbox') {
                       input.style.borderColor = '#d1d5db';
                    }
                 });
            } else {
                formMessage.innerHTML = '<p class="text-red-600">必須項目を入力または選択してください。</p>';
            }
        });
    }
});

