import re

with open('c:/Users/Ömer/Desktop/YalovaÜni/js/main.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Remove the broken duplicate block
broken_pattern = r'// ---- MOBİL MENÜ BUTONU → SIDE PANEL AÇAR ----.*?if \(sidePanelBackdrop\) \{.*?\}\s*\}\s*\}'
js = re.sub(broken_pattern, '', js, flags=re.DOTALL)

# Safely inject the mobile menu button next to scrollMenuBtn
add_mobile_btn = '''    const scrollMenuBtn = document.getElementById('scrollMenuBtn');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');'''
js = js.replace("const scrollMenuBtn = document.getElementById('scrollMenuBtn');", add_mobile_btn)

add_mobile_event = '''    if (scrollMenuBtn) {
        scrollMenuBtn.addEventListener('click', openSidePanel);
    }
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openSidePanel);
    }'''
js = js.replace("if (scrollMenuBtn) {\n        scrollMenuBtn.addEventListener('click', openSidePanel);\n    }", add_mobile_event)

with open('c:/Users/Ömer/Desktop/YalovaÜni/js/main.js', 'w', encoding='utf-8') as f:
    f.write(js)
