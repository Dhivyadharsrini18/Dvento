import os

directory = r"c:\Users\HP\OneDrive\Desktop\DBMS new"

for filename in os.listdir(directory):
    if filename.endswith(".html") or filename.endswith(".js"):
        filepath = os.path.join(directory, filename)
        try:
            # Read the file assuming it has the corrupted UTF-8 encodings
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Revert the incorrect PowerShell cp1252 conversion
            # By encoding to cp1252, we get the original UTF-8 bytes back
            raw_bytes = content.encode('cp1252')
            
            # Decode the correct UTF-8 bytes back into a proper string
            fixed_content = raw_bytes.decode('utf-8')
            
            # Save it correctly
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(fixed_content)
            print(f"Fixed {filename}")
        except Exception as e:
            # If it fails, the file might already be correct or not strictly corrupted this way
            print(f"Skipped {filename} (Already correct or different issue) : {e}")
