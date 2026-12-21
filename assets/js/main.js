(() => {
    // Convert ordinary fallback links into direct Square links.
    const storeUrl = new URL(SQUARE_STORE_URL);
    document.querySelectorAll('[data-shop-link]').forEach(link => {
        link.href = storeUrl.href;
    });

    // Hand off historical collection bookmarks and the no-JS fallback route.
    const legacyHash = ['#catalogue', '#collection', '#products'];
    const goToShop = () => {
        if (document.body.hasAttribute('data-shop-redirect') ||
            legacyHash.includes(location.hash.toLowerCase())) {
            location.replace(storeUrl.href);
        }
    };
    goToShop();
    window.addEventListener('hashchange', goToShop);
})();
