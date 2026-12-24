(function () {
    'use strict';
    var notice, title, message, icon, closeTimer, animationTimer;
    function createNotice() {
        notice = document.createElement('div');
        notice.className = 'crb-notice';
        notice.setAttribute('aria-live', 'polite');
        notice.setAttribute('aria-atomic', 'true');
        notice.innerHTML = '<div class="crb-notice-body"><span class="crb-notice-icon" aria-hidden="true"></span><div class="crb-notice-copy"><p class="crb-notice-title"></p><p class="crb-notice-message"></p></div><button class="crb-notice-close" type="button" aria-label="Close notification">&times;</button></div><div class="crb-notice-track" aria-hidden="true"><div class="crb-notice-progress"></div></div>';
        title = notice.querySelector('.crb-notice-title');
        message = notice.querySelector('.crb-notice-message');
        icon = notice.querySelector('.crb-notice-icon');
        notice.querySelector('.crb-notice-close').addEventListener('click', hideNotice);
        document.body.appendChild(notice);
    }
    function hideNotice() {
        clearTimeout(closeTimer); clearTimeout(animationTimer);
        if (!notice) return;
        notice.classList.remove('is-visible', 'is-counting');
    }
    function showNotice(kind, heading, text) {
        if (!notice) createNotice();
        clearTimeout(closeTimer); clearTimeout(animationTimer);
        notice.classList.remove('is-visible', 'is-counting', 'is-error');
        if (kind === 'error') notice.classList.add('is-error');
        notice.setAttribute('role', kind === 'error' ? 'alert' : 'status');
        title.textContent = heading;
        message.textContent = text;
        icon.innerHTML = kind === 'error'
            ? '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5v5.5m0 3.3v.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.4 4.3L19 7.4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        /* Restart the progress line for every action, even if the prior notice is visible. */
        void notice.offsetWidth;
        notice.classList.add('is-visible');
        animationTimer = setTimeout(function () { notice.classList.add('is-counting'); }, 0);
        closeTimer = setTimeout(hideNotice, 3000);
    }
    function begin(button) {
        if (button.disabled) return null;
        var started = Date.now(), original = button.innerHTML, finished = false;
        button.disabled = true;
        button.classList.add('is-loading');
        button.setAttribute('aria-busy', 'true');
        button.innerHTML = '<span class="crb-submit-spinner" aria-hidden="true"></span><span>Submitting...</span>';
        return function finish(callback) {
            if (finished) return;
            finished = true;
            var remaining = Math.max(0, 2000 - (Date.now() - started));
            setTimeout(function () {
                button.disabled = false;
                button.classList.remove('is-loading');
                button.removeAttribute('aria-busy');
                button.innerHTML = original;
                callback();
            }, remaining);
        };
    }
    window.crbFeedback = {
        begin: begin,
        error: function (text) { showNotice('error', 'Something went wrong', text); },
        success: function (text) { showNotice('success', 'Complaint submitted', text); }
    };
}());
