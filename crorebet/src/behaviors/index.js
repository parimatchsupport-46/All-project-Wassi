export default function initPage() {
const liveChatButton = document.getElementById('liveChatButton');
if (liveChatButton) liveChatButton.addEventListener('click', () => { window.location.href = '/chat.html'; });


(function () {
            const menuBtn = document.getElementById('menuBtn');
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('overlay');
            const sidebarClose = document.getElementById('sidebarClose');

            function openMenu() {
                sidebar.classList.add('open');
                overlay.classList.add('show');
                menuBtn.classList.add('active');
                document.body.classList.add('no-scroll');
                menuBtn.setAttribute('aria-expanded', 'true');
                sidebar.setAttribute('aria-hidden', 'false');
            }

            function closeMenu() {
                sidebar.classList.remove('open');
                overlay.classList.remove('show');
                menuBtn.classList.remove('active');
                document.body.classList.remove('no-scroll');
                menuBtn.setAttribute('aria-expanded', 'false');
                sidebar.setAttribute('aria-hidden', 'true');
            }

            menuBtn.addEventListener('click', function () {
                if (sidebar.classList.contains('open')) {
                    closeMenu();
                } else {
                    openMenu();
                }
            });

            overlay.addEventListener('click', closeMenu);
            sidebarClose.addEventListener('click', closeMenu);

            // ESC key se menu close
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') closeMenu();
            });

            // Menu ke kisi link pe click karne se menu band ho jaye
            document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
                link.addEventListener('click', closeMenu);
            });

            // FAQ accordion
            document.querySelectorAll('.faq-q').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const item = btn.parentElement;
                    const panel = item.querySelector('.faq-a');
                    const isOpen = item.classList.contains('open');

                    // Baaki sab band kar do (one-at-a-time)
                    document.querySelectorAll('.faq-item').forEach(function (other) {
                        other.classList.remove('open');
                        other.querySelector('.faq-a').style.maxHeight = null;
                        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
                    });

                    // Agar pehle se open tha to sirf band karo, warna khol do
                    if (!isOpen) {
                        item.classList.add('open');
                        panel.style.maxHeight = panel.scrollHeight + 'px';
                        btn.setAttribute('aria-expanded', 'true');
                    }
                });
            });

            // Footer year auto-update
            const yearEl = document.getElementById('year');
            if (yearEl) yearEl.textContent = new Date().getFullYear();
        })();
}
