/**
 * ApexOS - Extra New Concepts Module
 * Adds: None.
 */

(function(){
    const whenReady = (fn, timeout = 5000) => {
        const start = Date.now();
        const check = () => {
            if (window.System && window.Apps && window.wm && window.Kernel) {
                try { fn(); } catch (e) { console.error('extra_features.js init failed', e); }
                return;
            }
            if (Date.now() - start > timeout) {
                console.warn('extra_features.js: core objects not ready.');
                return;
            }
            setTimeout(check, 50);
        };
        check();
    };

    whenReady(() => {
        // Automatically add apps to UI
        const appsToAdd = [];
        appsToAdd.forEach(key => {
            if (Apps[key] && !System.appsWithIcons.includes(key)) {
                System.appsWithIcons.push(key);
            }
        });

        if (System.renderStartMenu) System.renderStartMenu();
        if (System.refreshDesktopIcons) System.refreshDesktopIcons();

        console.log('extra_features.js: Extra concepts module initialized');
    });
})();
