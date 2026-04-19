import os

replacements = {
    'ðŸ‘‘': '👑', 'âœ✨': '✨', 'ðŸ”¥': '🔥', 'âš¡': '⚡', 'ðŸ” ': '🔍', 'ðŸŒ™': '🌙', 'â ¤ï¸ ': '❤️',
    'ðŸ‘¤': '👤', 'ðŸ›’': '🛒', 'â˜°': '☰', 'ðŸ  ': '🏠', 'ðŸ“¦': '📦', 'ðŸ’»': '💻', 'ðŸ‘—': '👗',
    'ðŸ’Ž': '💎', 'ðŸ ¡': '🏠', 'âœ¨': '✨', 'ðŸšš': '🚚', 'ðŸ”’': '🔒', 'ðŸ“ˆ': '📈', 'ðŸ”„': '🔄',
    'â­ ': '⭐', 'ðŸ†•': '🆕', 'ðŸ’¬': '💬', 'ðŸ“§': '📧', 'â˜Žï¸ ': '☎️', 'ðŸ‡®ðŸ‡³': '🇮🇳', 'ðŸ’³': '💳',
    'â†‘': '↑', 'ðŸ””': '🔔', 'ðŸŽ‰': '🎉', 'â˜…': '★', 'â˜†': '☆', 'â†’': '→', 'âœ•': '✕', 'âœ“': '✓'
}

directory = r"c:\Users\HP\OneDrive\Desktop\DBMS new"

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        filepath = os.path.join(directory, filename)
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            for k, v in replacements.items():
                content = content.replace(k, v)
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f'Fixed emojis in {filename}')
        except Exception as e:
            print(f'Error reading {filename}: {e}')
