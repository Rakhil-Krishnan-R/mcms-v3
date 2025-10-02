import os

def create_path(file_path: str):
    """
    Create all directories for the given file path and the file itself.
    If the file already exists, it won't be overridden.
    """
    directory = os.path.dirname(file_path)

    if directory:
        os.makedirs(directory, exist_ok=True)

    if not os.path.exists(file_path):
        with open(file_path, 'w') as f:
            pass  # create empty file
        print(f"✅ Created: {file_path}")
    else:
        print(f"⚠️ Already exists: {file_path}")


if __name__ == "__main__":
    print("📂 Folder & File Creator")
    print("Type 'exit' to quit.\n")

    while True:
        path = input("Enter a file path (e.g., backend/src/config/db.ts): ").strip()
        
        if path.lower() in ("exit", "quit"):
            print("👋 Exiting program. Goodbye!")
            break
        
        if path == "":
            print("⚠️ Please enter a valid path.")
            continue

        create_path(path)
