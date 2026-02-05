const BASE = 'http://localhost:3000';

/**
 * Portal Switcher
 */
function show(role) {
    document.getElementById('f-view').style.display = role === 'farmer' ? 'block' : 'none';
    document.getElementById('w-view').style.display = role === 'warehouse' ? 'block' : 'none';
    
    // UI Visual indicator for role change
    console.log(`Switched to ${role} portal`);
}

/**
 * Warehouse Verification Logic
 */
async function warehouseAction() {
    const id = document.getElementById('b_id').value;
    const received = document.getElementById('w_rec').value;
    const outgoing = document.getElementById('w_out').value;

    // 1. Basic Validation
    if (!id || !received || !outgoing) {
        return addLog("⚠️ Error: Batch ID and all quantities are required.", "error");
    }

    try {
        // 2. Call the Backend (which triggers the Smart Contract verify function)
        const res = await fetch(`${BASE}/warehouse/verify`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ 
                id: parseInt(id), 
                received: parseInt(received), 
                outgoing: parseInt(outgoing) 
            })
        });

        const data = await res.json();

        // 3. Handle the Smart Contract Response
        if (data.success) {
            addLog(`✅ EQUALITY VERIFIED: Batch #${id} is identical from farm to company. Block mined.`, 'success');
            // Clear inputs for next demo
            document.getElementById('b_id').value = '';
            document.getElementById('w_rec').value = '';
            document.getElementById('w_out').value = '';
        } else {
            // This displays your requested Equality Error
            addLog(`❌ INTEGRITY FAILURE: ${data.message}`, 'error');
            triggerShake(); // Visual feedback for the group
        }
    } catch (e) {
        addLog("🔌 Connection Error: Is server.js running?", "error");
    }
}

/**
 * Visual Shake for Errors
 */
function triggerShake() {
    const card = document.getElementById('w-view');
    card.classList.add('shake');
    setTimeout(() => card.classList.remove('shake'), 400);
}

function addLog(msg, type) {
    const box = document.getElementById('log-box');
    const el = document.createElement('div');
    el.className = `log-entry ${type}`;
    el.innerHTML = `<strong>[${new Date().toLocaleTimeString()}]</strong> ${msg}`;
    box.prepend(el);
}