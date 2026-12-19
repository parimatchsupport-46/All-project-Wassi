/* The future admin panel can set projects/crorebet/settings/liveChat.url in Firestore. */
(function () {
    var button = document.getElementById('liveChatButton');
    var status = document.getElementById('liveChatStatus');
    if (!button || !status) return;

    button.addEventListener('click', async function () {
        status.textContent = '';
        if (!window.crbFirebase || !window.crbFirebase.enabled) {
            status.textContent = 'Live chat is currently unavailable. Please try again later.';
            return;
        }
        button.disabled = true;
        status.textContent = 'Opening live chat…';
        try {
            var doc = await window.crbFirebase.db.collection('projects').doc('crorebet')
                .collection('settings').doc('liveChat').get();
            var value = doc.exists && doc.data().url;
            var url = typeof value === 'string' ? new URL(value.trim()) : null;
            if (!url || url.protocol !== 'https:' || url.username || url.password) throw new Error('Invalid URL');
            window.location.assign(url.href);
        } catch (error) {
            status.textContent = 'Live chat is currently unavailable. Please try again later.';
        } finally {
            button.disabled = false;
        }
    });
})();
