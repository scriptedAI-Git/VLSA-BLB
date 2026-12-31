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

# Signal installieren
## https://github.com/AsamK/signal-cli/releases/latest
## Version GraalVM native build 
VERSION=$(curl -Ls -o /dev/null -w %{url_effective} https://github.com/AsamK/signal-cli/releases/latest | sed -e 's/^.*\/v//')
curl -L -O https://github.com/AsamK/signal-cli/releases/download/v"${VERSION}"/signal-cli-"${VERSION}"-Linux-native.tar.gz
sudo tar xf signal-cli-"${VERSION}"-Linux-native.tar.gz -C /opt
sudo ln -sf /opt/signal-cli /usr/local/bin/