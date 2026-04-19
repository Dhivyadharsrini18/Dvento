import os

directory = r"c:\Users\HP\OneDrive\Desktop\DBMS new"

replacements = {
    "â ¤ï¸ ": "❤️",
    "ðŸ” ": "🔍",
    "â˜Žï¸ ": "☎️",
    "ðŸ“ž": "📞",
    "ðŸšš": "🚚",
    "ðŸ”’": "🔒",
    "ðŸ“ˆ": "📈",
    "ðŸ”„": "🔄",
    "â­ ": "⭐",
    "ðŸ†•": "🆕",
    "ðŸ’¬": "💬",
    "ðŸ“§": "📧",
    "ðŸ‡®ðŸ‡³": "🇮🇳",
    "ðŸ’³": "💳",
    "â˜…": "★",
    "â˜†": "☆",
    "ðŸ  ": "🏠",
    "ðŸ ¡": "🏘️",
    "âš½": "⚽",
    "ðŸ“Š": "📊"
}

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        filepath = os.path.join(directory, filename)
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            for old, new in replacements.items():
                content = content.replace(old, new)
                
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
        except Exception as e:
            print(f"Error on {filename}: {e}")
print('Emojis strictly fixed.')
