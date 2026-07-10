/**
 * ApexOS - Extra New Concepts Module
 * Adds: ApexAI.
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
        const renderIcon = (icon, title, size = 24) => {
            if (icon.endsWith('.png') || icon.endsWith('.svg')) {
                return `<img src="${icon}" alt="${title}" style="width:${size}px;height:${size}px;">`;
            }
            return `<span style="font-size:${size-4}px;">${icon}</span>`;
        };

        // --- 1. ApexAI (Neural Assistant) ---
        Apps.apexai = {
            title: 'ApexAI',
            icon: 'assets/apex-ai.png',
            launch: function() {
                const winId = `apexai-${Date.now()}`;
                const win = wm.createWindow('ApexAI Assistant', `
                    <div style="display:flex; flex-direction:column; height:100%; background:#0a0a0f; color:#00f2ff; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
                        <div id="${winId}-chat" style="flex:1; overflow-y:auto; padding:15px; display:flex; flex-direction:column; gap:10px; scroll-behavior:smooth;">
                            <div style="background:rgba(0, 242, 255, 0.1); padding:10px; border-radius:10px; align-self:flex-start; max-width:80%;">
                                Hello! I am ApexAI, your neural assistant. How can I help you optimize your experience today?
                            </div>
                        </div>
                        <div style="padding:10px; border-top:1px solid rgba(0, 242, 255, 0.2); display:flex; gap:10px;">
                            <input id="${winId}-input" placeholder="Ask me anything..." style="flex:1; background:rgba(255,255,255,0.05); border:1px solid rgba(0, 242, 255, 0.3); color:white; padding:10px; border-radius:20px; outline:none;">
                            <button id="${winId}-send" style="background:#00f2ff; color:#000; border:none; padding:0 20px; border-radius:20px; cursor:pointer; font-weight:bold;">Send</button>
                        </div>
                    </div>
                `, 500, 600, 'apexai');

                const chat = win.querySelector(`#${winId}-chat`);
                const input = win.querySelector(`#${winId}-input`);
                const send = win.querySelector(`#${winId}-send`);

                const addMsg = (text, isUser = false) => {
                    const msg = document.createElement('div');
                    msg.style.padding = '10px';
                    msg.style.borderRadius = '10px';
                    msg.style.maxWidth = '80%';
                    msg.style.alignSelf = isUser ? 'flex-end' : 'flex-start';
                    msg.style.background = isUser ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 242, 255, 0.1)';
                    msg.style.color = isUser ? '#fff' : '#00f2ff';
                    msg.textContent = text;
                    chat.appendChild(msg);
                    chat.scrollTop = chat.scrollHeight;
                };

                const processCommand = (cmd) => {
                    cmd = cmd.toLowerCase();
                    if (cmd.includes('time')) return `The current system time is ${new Date().toLocaleTimeString()}.`;
                    if (cmd.includes('open browser')) { Apps.browser.launch(); return 'Opening ApexBrowser for you.'; }
                    if (cmd.includes('open terminal')) { Apps.terminal.launch(); return 'Terminal launched. Ready for commands.'; }
                    if (cmd.includes('theme cyberpunk')) { document.body.className = 'theme-cyberpunk'; return 'Interface updated to Cyberpunk protocol.'; }
                    if (cmd.includes('help')) return 'I can open apps, change themes, tell the time, or just chat. Try "open browser" or "what time is it?".';
                    if (cmd.includes('joke')) return 'Why did the web developer walk out of the restaurant? Because of the table layout.';
                    return "I'm processing that. My neural networks are still learning about this system.";
                };

                const handleSend = () => {
                    const txt = input.value.trim();
                    if (!txt) return;
                    addMsg(txt, true);
                    input.value = '';
                    setTimeout(() => {
                        const response = processCommand(txt);
                        addMsg(response, false);
                    }, 600 + Math.random() * 1000);
                };

                send.onclick = handleSend;
                input.onkeydown = (e) => { if (e.key === 'Enter') handleSend(); };
                input.focus();
            }
        };

        // Automatically add apps to UI
        const appsToAdd = ['apexai'];
        appsToAdd.forEach(key => {
            if (Apps[key] && !System.appsWithIcons.includes(key)) {
                System.appsWithIcons.push(key);
            }
        });

        if (System.renderStartMenu) System.renderStartMenu();
        if (System.refreshDesktopIcons) System.refreshDesktopIcons();

        console.log('extra_features.js: ApexAI concept initialized');
    });
})();
