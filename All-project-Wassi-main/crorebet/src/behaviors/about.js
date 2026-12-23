export default function initPage() {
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

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') closeMenu();
            });

            document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
                link.addEventListener('click', closeMenu);
            });

            const yearEl = document.getElementById('year');
            if (yearEl) yearEl.textContent = new Date().getFullYear();
        })();
}
