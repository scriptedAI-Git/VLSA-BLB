# installation Abhängigkeiten
sudo apt update

echo "installing nodejs, npm, tesseract-ocr, tesseract-ocr-deu, tesseract-ocr-eng"

sudo apt install -y \
  nodejs \
  npm \
  tesseract-ocr \
  tesseract-ocr-deu \
  tesseract-ocr-eng

echo "installing sqlite3"

sudo apt install sqlite3 -y

sudo apt install build-essential python3

echo "Der Scheiss dauert übel lang aufm Pie"
npm install dotenv better-sqlite3
  


'npm install --save-dev \
  typescript \
  tsx \
  @types/node \
  @types/better-sqlite3
  '
  
'Als Einzelskripte ausgeführt'
npm install --save-dev \typescript
npm install --save-dev \tsx
npm install --save-dev \@types/node
npm install --save-dev \@types/better-sqlite3
sudo apt install default-jre -y
udo apt autoremove

# Signal installieren
## https://github.com/AsamK/signal-cli/releases/latest
## Version GraalVM native build 
VERSION=$(curl -Ls -o /dev/null -w %{url_effective} https://github.com/AsamK/signal-cli/releases/latest | sed -e 's/^.*\/v//')
curl -L -O https://github.com/AsamK/signal-cli/releases/download/v"${VERSION}"/signal-cli-"${VERSION}"-Linux-native.tar.gz
sudo tar xf signal-cli-"${VERSION}"-Linux-native.tar.gz -C /opt
sudo ln -sf /opt/signal-cli /usr/local/bin/

'JRE installieren'
# https://github.com/asamk/signal-cli/wiki/quickstart
sudo apt-get install openjdk-25-jre

'Hier weiter'
'----------------------------------------
wie installiere ich eine Datei / Wie unzp?
https://github.com/AsamK/signal-cli/releases
/home/daneub/Downloads/signal-cli-0.14.11.tar.gz

Download the Linux signal-cli .tar.gz release, then extract it with tar -xzf signal-cli-VERSION.tar.gz; replace VERSION with the release number in the filename. To install it under /opt, use sudo tar -xzf signal-cli-VERSION.tar.gz -C
'



