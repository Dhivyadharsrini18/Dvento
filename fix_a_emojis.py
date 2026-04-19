import os
import glob

replacements = {
    "â ¤ï¸ ": "❤️",
    "â¤ï¸ ": "❤️",
    "âˆ’": "-",
    "â† ": "←",
    "â†’": "→",
    "âš™ï¸ ": "⚙️",
    "âš ï¸ ": "⚠️",
    "âœ…": "✅",
    "âš½": "⚽",
    "â­ ": "⭐",
    "â˜…": "★",
    "â˜†": "☆",
    "âœ•": "✕",
    "âœ“": "✓",
    "â˜Žï¸ ": "☎️"
}

files = glob.glob('**/*.html', recursive=True) + glob.glob('**/*.js', recursive=True)
count = 0

for file in files:
    try:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
            
        modified = False
        for bad, good in replacements.items():
            if bad in content:
                content = content.replace(bad, good)
                modified = True
                
        if modified:
            with open(file, 'w', encoding='utf-8') as f:
                f.write(content)
            count += 1
            print(f"Fixed {file}")
    except Exception as e:
        print(f"Error on {file}: {e}")

print(f"Fixed {count} files totally.")
