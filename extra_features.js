/**
 * ApexOS - Extra New Concepts Module
 * Adds: ApexAI, ApexPulse, ApexConnect, ApexGuard, and ApexFlow.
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
            icon: '🧠',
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

        // --- 2. ApexPulse (System Health & Optimizer) ---
        Apps.apexpulse = {
            title: 'ApexPulse',
            icon: '💓',
            launch: function() {
                const winId = `apexpulse-${Date.now()}`;
                const win = wm.createWindow('ApexPulse Optimizer', `
                    <div style="padding:20px; color:white; display:flex; flex-direction:column; gap:20px; background:linear-gradient(135deg, #1a0033 0%, #000000 100%); height:100%;">
                        <div style="text-align:center;">
                            <div id="${winId}-heart" style="font-size:4em; transition: transform 0.1s;">💓</div>
                            <div style="font-size:1.2em; font-weight:bold; margin-top:10px;">System Pulse: <span id="${winId}-bpm">72</span> BPM</div>
                        </div>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px;">
                            <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:12px; border:1px solid rgba(255,0,255,0.2);">
                                <div style="font-size:0.8em; opacity:0.7;">Neural Load</div>
                                <div id="${winId}-load" style="font-size:1.5em; font-weight:bold; color:#ff00ff;">12%</div>
                            </div>
                            <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:12px; border:1px solid rgba(0,255,255,0.2);">
                                <div style="font-size:0.8em; opacity:0.7;">Entropy Level</div>
                                <div id="${winId}-entropy" style="font-size:1.5em; font-weight:bold; color:#00ffff;">Low</div>
                            </div>
                        </div>
                        <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                            <button id="${winId}-boost" style="background:linear-gradient(90deg, #ff00ff, #00ffff); color:black; border:none; padding:15px 40px; border-radius:30px; font-weight:bold; cursor:pointer; font-size:1.1em; box-shadow:0 0 20px rgba(255,0,255,0.4);">QUANTUM BOOST</button>
                            <div id="${winId}-status" style="margin-top:15px; font-size:0.9em; opacity:0.8; height:20px;">System health optimal.</div>
                        </div>
                        <div id="${winId}-progress-cont" style="display:none; width:100%; background:rgba(255,255,255,0.1); height:8px; border-radius:4px; overflow:hidden;">
                            <div id="${winId}-progress-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #ff00ff, #00ffff); transition:width 0.1s;"></div>
                        </div>
                    </div>
                `, 450, 480, 'apexpulse');

                const heart = win.querySelector(`#${winId}-heart`);
                const bpmText = win.querySelector(`#${winId}-bpm`);
                const loadText = win.querySelector(`#${winId}-load`);
                const entropyText = win.querySelector(`#${winId}-entropy`);
                const boostBtn = win.querySelector(`#${winId}-boost`);
                const statusText = win.querySelector(`#${winId}-status`);
                const progressCont = win.querySelector(`#${winId}-progress-cont`);
                const progressBar = win.querySelector(`#${winId}-progress-bar`);

                let bpm = 72;
                const updateStats = () => {
                    bpm = 60 + Math.floor(Math.random() * 30);
                    bpmText.textContent = bpm;
                    loadText.textContent = `${10 + Math.floor(Math.random() * 20)}%`;
                    
                    // Heartbeat animation
                    heart.style.transform = 'scale(1.2)';
                    setTimeout(() => heart.style.transform = 'scale(1)', 100);
                };

                const interval = setInterval(updateStats, 1000);
                
                const winObj = wm.windows.find(w => w.element === win);
                if (winObj) winObj.intervals.push(interval);

                boostBtn.onclick = () => {
                    boostBtn.disabled = true;
                    boostBtn.style.opacity = '0.5';
                    progressCont.style.display = 'block';
                    statusText.textContent = 'Synchronizing neural pathways...';
                    
                    let p = 0;
                    const pInterval = setInterval(() => {
                        p += 2;
                        progressBar.style.width = `${p}%`;
                        if (p === 30) statusText.textContent = 'Clearing memory fragments...';
                        if (p === 60) statusText.textContent = 'Optimizing kernel sub-processes...';
                        if (p === 90) statusText.textContent = 'Finalizing quantum alignment...';
                        
                        if (p >= 100) {
                            clearInterval(pInterval);
                            setTimeout(() => {
                                progressCont.style.display = 'none';
                                progressBar.style.width = '0%';
                                boostBtn.disabled = false;
                                boostBtn.style.opacity = '1';
                                statusText.textContent = 'System optimized successfully!';
                                entropyText.textContent = 'Zero';
                                entropyText.style.color = '#00ff00';
                                System.notify('System optimization complete!', 'success');
                            }, 500);
                        }
                    }, 50);
                };
            }
        };

        // --- 3. ApexConnect (Phone Link Simulator) ---
        Apps.apexconnect = {
            title: 'ApexConnect',
            icon: '📱',
            launch: function() {
                const winId = `apexconnect-${Date.now()}`;
                const win = wm.createWindow('ApexConnect', `
                    <div style="display:flex; height:100%; background:#111; color:white;">
                        <div style="width:200px; border-right:1px solid #333; padding:15px; display:flex; flex-direction:column; gap:20px;">
                            <div style="text-align:center;">
                                <div style="font-size:3em;">📱</div>
                                <div style="font-weight:bold; margin-top:5px;">Apex Phone 15</div>
                                <div style="font-size:0.8em; color:#0f0;">Connected</div>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:10px; font-size:0.9em;">
                                <div style="display:flex; justify-content:space-between;"><span>Battery</span><span>84%</span></div>
                                <div style="display:flex; justify-content:space-between;"><span>Storage</span><span>64/256GB</span></div>
                                <div style="display:flex; justify-content:space-between;"><span>Signal</span><span>LTE ★★★★</span></div>
                            </div>
                            <hr style="border:0; border-top:1px solid #333; width:100%;">
                            <div style="display:flex; flex-direction:column; gap:10px;">
                                <button style="text-align:left; background:transparent; border:none; color:white; cursor:pointer; padding:5px;">💬 Messages</button>
                                <button style="text-align:left; background:transparent; border:none; color:white; cursor:pointer; padding:5px;">🖼️ Photos</button>
                                <button style="text-align:left; background:transparent; border:none; color:white; cursor:pointer; padding:5px;">📞 Calls</button>
                            </div>
                        </div>
                        <div style="flex:1; padding:20px; display:flex; flex-direction:column; gap:15px;">
                            <h3>Recent Notifications</h3>
                            <div style="display:flex; flex-direction:column; gap:10px;">
                                <div style="background:#222; padding:12px; border-radius:8px; border-left:4px solid #0078d4;">
                                    <div style="font-weight:bold; display:flex; justify-content:space-between;"><span>WhatsApp</span><span style="font-size:0.8em; opacity:0.5;">2m ago</span></div>
                                    <div style="font-size:0.9em; margin-top:4px;">Mom: Don't forget to buy milk on your way home!</div>
                                </div>
                                <div style="background:#222; padding:12px; border-radius:8px; border-left:4px solid #f00;">
                                    <div style="font-weight:bold; display:flex; justify-content:space-between;"><span>Missed Call</span><span style="font-size:0.8em; opacity:0.5;">15m ago</span></div>
                                    <div style="font-size:0.9em; margin-top:4px;">Spam Risk (0800-123-456)</div>
                                </div>
                                <div style="background:#222; padding:12px; border-radius:8px; border-left:4px solid #ffaa00;">
                                    <div style="font-weight:bold; display:flex; justify-content:space-between;"><span>Bank Alert</span><span style="font-size:0.8em; opacity:0.5;">1h ago</span></div>
                                    <div style="font-size:0.9em; margin-top:4px;">Transaction of $42.00 at "Coffee Haven" confirmed.</div>
                                </div>
                            </div>
                            <div style="margin-top:auto; padding:20px; background:rgba(0,120,212,0.1); border-radius:12px; text-align:center;">
                                <p style="font-size:0.9em; margin-bottom:10px;">Phone screen mirroring is currently in beta.</p>
                                <button onclick="System.notify('Mirroring requested on phone...', 'info')" style="background:#0078d4; color:white; border:none; padding:8px 20px; border-radius:5px; cursor:pointer;">Mirror Screen</button>
                            </div>
                        </div>
                    </div>
                `, 700, 500, 'apexconnect');
            }
        };

        // --- 4. ApexGuard (Security Hub) ---
        Apps.apexguard = {
            title: 'ApexGuard',
            icon: '🛡️',
            launch: function() {
                const winId = `apexguard-${Date.now()}`;
                const win = wm.createWindow('ApexGuard Security', `
                    <div style="padding:20px; color:white; background:#050505; height:100%; font-family:monospace;">
                        <h2 style="color:#0f0; border-bottom:1px solid #0f0; padding-bottom:10px;">> SECURITY_PROTOCOLS_V1.0</h2>
                        <div style="margin-top:20px; display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                            <div style="border:1px solid #333; padding:15px; border-radius:8px;">
                                <h3>Biometric Auth</h3>
                                <div id="${winId}-scanner" style="width:100px; height:100px; border:2px solid #0f0; margin:15px auto; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:3em;">
                                    👁️
                                    <div id="${winId}-laser" style="position:absolute; top:0; left:0; width:100%; height:2px; background:#0f0; box-shadow:0 0 10px #0f0; display:none;"></div>
                                </div>
                                <button id="${winId}-scan" style="width:100%; background:#0f0; color:black; border:none; padding:8px; cursor:pointer; font-weight:bold;">START BIO-SCAN</button>
                            </div>
                            <div style="border:1px solid #333; padding:15px; border-radius:8px;">
                                <h3>Data Vault</h3>
                                <textarea id="${winId}-vault-in" placeholder="Enter sensitive data..." style="width:100%; background:#111; border:1px solid #333; color:#0f0; padding:8px; height:60px; resize:none; margin-bottom:10px;"></textarea>
                                <div style="display:flex; gap:5px;">
                                    <button id="${winId}-encrypt" style="flex:1; background:#333; color:white; border:1px solid #555; padding:5px; cursor:pointer;">ENCRYPT</button>
                                    <button id="${winId}-decrypt" style="flex:1; background:#333; color:white; border:1px solid #555; padding:5px; cursor:pointer;">DECRYPT</button>
                                </div>
                                <div id="${winId}-vault-out" style="margin-top:10px; font-size:0.8em; word-break:break-all; color:#888;">Result will appear here...</div>
                            </div>
                        </div>
                        <div style="margin-top:20px; padding:15px; border:1px solid #0f0; border-radius:8px; background:rgba(0,255,0,0.05);">
                            <div style="font-weight:bold;">Shield Status: ACTIVE</div>
                            <div style="font-size:0.9em; margin-top:5px;">• VFS Encryption: AES-256 (Simulated)</div>
                            <div style="font-size:0.9em;">• Firewall: Neural Filtering Enabled</div>
                            <div style="font-size:0.9em;">• Last Scan: ${new Date().toLocaleDateString()}</div>
                        </div>
                    </div>
                `, 600, 450, 'apexguard');

                const scanner = win.querySelector(`#${winId}-scanner`);
                const laser = win.querySelector(`#${winId}-laser`);
                const scanBtn = win.querySelector(`#${winId}-scan`);
                const vaultIn = win.querySelector(`#${winId}-vault-in`);
                const vaultOut = win.querySelector(`#${winId}-vault-out`);
                const encryptBtn = win.querySelector(`#${winId}-encrypt`);
                const decryptBtn = win.querySelector(`#${winId}-decrypt`);

                scanBtn.onclick = () => {
                    scanBtn.disabled = true;
                    laser.style.display = 'block';
                    let pos = 0;
                    let dir = 1;
                    const scanInterval = setInterval(() => {
                        pos += 2 * dir;
                        laser.style.top = `${pos}px`;
                        if (pos >= 98 || pos <= 0) dir *= -1;
                    }, 20);

                    setTimeout(() => {
                        clearInterval(scanInterval);
                        laser.style.display = 'none';
                        scanBtn.disabled = false;
                        System.notify('Identity Verified: Apex User', 'success');
                    }, 3000);
                };

                encryptBtn.onclick = () => {
                    const txt = vaultIn.value;
                    if (!txt) return;
                    const enc = btoa(txt).split('').reverse().join('');
                    vaultOut.textContent = enc;
                    vaultOut.style.color = '#0f0';
                };

                decryptBtn.onclick = () => {
                    const txt = vaultOut.textContent;
                    if (txt === 'Result will appear here...' || !txt) return;
                    try {
                        const dec = atob(txt.split('').reverse().join(''));
                        vaultIn.value = dec;
                        System.notify('Data decrypted', 'info');
                    } catch(e) {
                        System.notify('Decryption failed: Invalid hash', 'error');
                    }
                };
            }
        };

        // --- 5. ApexFlow (System Automation) ---
        Apps.apexflow = {
            title: 'ApexFlow',
            icon: '⚡',
            launch: function() {
                const winId = `apexflow-${Date.now()}`;
                const win = wm.createWindow('ApexFlow Automation', `
                    <div style="padding:20px; color:white; background:#1a1a2e; height:100%;">
                        <h3>Automated Protocols</h3>
                        <p style="font-size:0.8em; opacity:0.6; margin-bottom:20px;">Configure system-wide triggers and actions.</p>
                        <div style="display:flex; flex-direction:column; gap:15px;">
                            <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; border:1px solid rgba(255,255,255,0.1);">
                                <div>
                                    <div style="font-weight:bold;">Night Owl Mode</div>
                                    <div style="font-size:0.8em; opacity:0.6;">Switch to Cyberpunk theme at 9:00 PM</div>
                                </div>
                                <input type="checkbox" style="width:40px; height:20px; cursor:pointer;">
                            </div>
                            <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; border:1px solid rgba(255,255,255,0.1);">
                                <div>
                                    <div style="font-weight:bold;">Clean Startup</div>
                                    <div style="font-size:0.8em; opacity:0.6;">Run ApexPulse optimization on system boot</div>
                                </div>
                                <input type="checkbox" checked style="width:40px; height:20px; cursor:pointer;">
                            </div>
                            <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; border:1px solid rgba(255,255,255,0.1);">
                                <div>
                                    <div style="font-weight:bold;">Focus Guardian</div>
                                    <div style="font-size:0.8em; opacity:0.6;">Block notifications when Mini IDE is open</div>
                                </div>
                                <input type="checkbox" style="width:40px; height:20px; cursor:pointer;">
                            </div>
                            <div style="background:rgba(255,255,255,0.05); padding:15px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; border:1px solid rgba(255,255,255,0.1);">
                                <div>
                                    <div style="font-weight:bold;">Auto-Backup</div>
                                    <div style="font-size:0.8em; opacity:0.6;">Export VFS to JSON daily at 3:00 AM</div>
                                </div>
                                <input type="checkbox" style="width:40px; height:20px; cursor:pointer;">
                            </div>
                        </div>
                        <button style="margin-top:20px; width:100%; padding:12px; background:#e94560; border:none; color:white; font-weight:bold; border-radius:8px; cursor:pointer;">+ CREATE NEW FLOW</button>
                    </div>
                `, 500, 550, 'apexflow');
            }
        };

        // --- Helper to register apps in UI ---
        const newAppKeys = ['apexai', 'apexpulse', 'apexconnect', 'apexguard', 'apexflow'];
        
        const registerAppsUI = () => {
            const startItems = document.getElementById('start-menu-items');
            if (!startItems) return false;

            newAppKeys.forEach(key => {
                if ([...startItems.children].some(c => c.getAttribute('data-app') === key)) return;
                
                const item = document.createElement('div');
                item.className = 'start-menu-item';
                item.setAttribute('data-app', key);
                item.innerHTML = `
                    <div style="width:24px; height:24px; margin-right:12px; display:flex; align-items:center; justify-content:center;">
                        ${renderIcon(Apps[key].icon, Apps[key].title, 24)}
                    </div>
                    ${Apps[key].title}
                `;
                item.onclick = () => { 
                    Apps[key].launch(); 
                    document.getElementById('start-menu').classList.add('hidden'); 
                };
                startItems.appendChild(item);
                
                // Also add to desktop
                if (System.addDesktopIcon) {
                    System.addDesktopIcon(key);
                }
            });
            return true;
        };

        // Try register immediately or wait for boot
        if (!registerAppsUI()) {
            document.addEventListener('apex:booted', () => {
                setTimeout(registerAppsUI, 500);
            });
        }
        
        // Wrap refreshDesktopIcons if possible to keep them
        if (System.refreshDesktopIcons) {
            const orig = System.refreshDesktopIcons;
            System.refreshDesktopIcons = function() {
                orig();
                setTimeout(registerAppsUI, 100);
            };
        }

        console.log('extra_features.js: 5 new concepts initialized (ApexAI, ApexPulse, ApexConnect, ApexGuard, ApexFlow)');
    });
})();
