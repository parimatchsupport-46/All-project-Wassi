import {showComplaintSuccess} from '../complaintSuccess.js';
export default function initPage() {
(function () {
            /* ---------- Menu ---------- */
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
                if (sidebar.classList.contains('open')) closeMenu();
                else openMenu();
            });

            overlay.addEventListener('click', closeMenu);
            sidebarClose.addEventListener('click', closeMenu);
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') closeMenu();
            });
            document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
                link.addEventListener('click', closeMenu);
            });

            /* ---------- File Upload Preview ---------- */
            const fileInput = document.getElementById('paymentImage');
            const filePreview = document.getElementById('filePreview');
            const previewImg = document.getElementById('previewImg');
            const previewName = document.getElementById('previewName');
            const previewSize = document.getElementById('previewSize');
            const removeFile = document.getElementById('removeFile');
            const uploadZone = document.getElementById('uploadZone');
            const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
            let currentFile = null;

            function formatSize(bytes) {
                if (bytes < 1024) return bytes + ' B';
                if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
                return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
            }

            function showFile(file) {
                if (!file) return;
                if (file.size > MAX_SIZE) {
                    crbFeedback.error('File is too large. Please upload an image smaller than 5 MB.');
                    currentFile = null;
                    filePreview.classList.remove('show');
                    previewImg.src = '';
                    fileInput.value = '';
                    return;
                }
                currentFile = file;
                previewName.textContent = file.name;
                previewSize.textContent = formatSize(file.size);

                const reader = new FileReader();
                reader.onload = function (e) {
                    previewImg.src = e.target.result;
                    filePreview.classList.add('show');
                };
                reader.readAsDataURL(file);
            }

            fileInput.addEventListener('change', function () {
                showFile(fileInput.files[0]);
            });

            // Drag & drop support
            ['dragenter', 'dragover'].forEach(function (evt) {
                uploadZone.addEventListener(evt, function (e) {
                    e.preventDefault();
                    uploadZone.classList.add('dragover');
                });
            });

            ['dragleave', 'drop'].forEach(function (evt) {
                uploadZone.addEventListener(evt, function (e) {
                    e.preventDefault();
                    uploadZone.classList.remove('dragover');
                });
            });

            uploadZone.addEventListener('drop', function (e) {
                const dropped = e.dataTransfer.files[0];
                if (dropped) {
                    const dt = new DataTransfer();
                    dt.items.add(dropped);
                    fileInput.files = dt.files;
                    showFile(dropped);
                }
            });

            removeFile.addEventListener('click', function () {
                fileInput.value = '';
                currentFile = null;
                filePreview.classList.remove('show');
                previewImg.src = '';
            });

            /* ---------- Form Submit ---------- */
            const form = document.getElementById('complaintForm');

            form.addEventListener('submit', function (e) {
                e.preventDefault();

                // Basic validation
                if (!form.checkValidity()) {
                    crbFeedback.error('Please fill in all required fields correctly.');
                    const invalid = form.querySelector(':invalid');
                    if (invalid && invalid.type !== 'file') invalid.focus();
                    return;
                }

                if (!currentFile) {
                    crbFeedback.error('Please upload your payment image.');
                    uploadZone.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    return;
                }

                const submitButton = form.querySelector('[type="submit"]');
                if (submitButton.disabled) return;
                const finishLoading = crbFeedback.begin(submitButton);
                if (!finishLoading) return;

                // Generate reference ID: DP-YYMMDD-XXXX
                const d = new Date();
                const yy = String(d.getFullYear()).slice(-2);
                const mm = String(d.getMonth() + 1).padStart(2, '0');
                const dd = String(d.getDate()).padStart(2, '0');
                const rand = String(Math.floor(1000 + Math.random() * 9000));
                const refCode = 'DP-' + yy + mm + dd + '-' + rand;

                // Save complaint to store (admin panel me dikhega)
                const problemSel = document.getElementById('problem');
                crbImageThumb(currentFile, function (thumb) {
                    if (!thumb) {
                        finishLoading(function () { crbFeedback.error('Could not process the image. Please try another image.'); });
                        return;
                    }
                    crbAddComplaint({
                        id: 'c' + Date.now() + Math.random().toString(36).slice(2, 7),
                        ref: refCode,
                        type: 'Deposit',
                        userName: document.getElementById('userName').value.trim(),
                        mobile: document.getElementById('mobile').value.trim(),
                        email: document.getElementById('email').value.trim(),
                        code: document.getElementById('supportCode').value.trim(),
                        amount: document.getElementById('amount').value.trim(),
                        problem: problemSel.options[problemSel.selectedIndex].textContent,
                        problemValue: problemSel.value,
                        imageName: currentFile ? currentFile.name : '',
                        imageThumb: thumb,
                        imageFile: currentFile,
                        createdAt: new Date().toISOString(),
                        status: 'new'
                    }, function (result) {
                        finishLoading(function () {
                            if (!result || !result.ok) {
                                crbFeedback.error((result && result.error) || 'Could not send your complaint. Please try again.');
                                return;
                            }
                            const profile = {name: document.getElementById('userName').value.trim(), mobile: document.getElementById('mobile').value.trim(), email: document.getElementById('email').value.trim()};
                            showComplaintSuccess(profile);
                            submitButton.disabled = true;
                            form.reset();
                            currentFile = null;
                            filePreview.classList.remove('show');
                            previewImg.src = '';

                        });
                    });
                });
            });

            /* ---------- Year ---------- */
            const yearEl = document.getElementById('year');
            if (yearEl) yearEl.textContent = new Date().getFullYear();
        })();
}
