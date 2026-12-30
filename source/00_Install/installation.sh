# installation Abhängigkeiten
sudo apt update

sudo apt install -y \
  nodejs \
  npm \
  tesseract-ocr \
  tesseract-ocr-deu \
  tesseract-ocr-eng \
  sqlite3
  
npm install dotenv better-sqlite3

npm install --save-dev \
  typescript \
  tsx \
  @types/node \
  @types/better-sqlite3

# Inititalisieren
npm init -y