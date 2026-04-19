def append_file(filepath, text):
    with open(filepath, 'a', encoding='utf-8') as f:
        f.write('\n' + text + '\n')

css_content = """
/* ===== GLOBAL PAGE TRANSITIONS ===== */
body {
  animation: pageFadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
@keyframes pageFadeIn {
  0% { opacity: 0; transform: scale(0.98); }
  100% { opacity: 1; transform: scale(1); }
}
body.page-exit {
  animation: pageFadeOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
}
@keyframes pageFadeOut {
  0% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.02); }
}
"""

js_content = """
// ===== GLOBAL PAGE TRANSITIONS =====
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('javascript:') && !link.target && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(() => {
          window.location.href = href;
        }, 280);
      }
    });
  });
});
"""

append_file('css/styles.css', css_content)
append_file('js/app.js', js_content)
print("Page transitions injected.")
