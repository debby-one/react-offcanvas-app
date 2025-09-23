# 開発環境用のDockerfile
FROM node:18-alpine

# コンテナ内の作業ディレクトリを設定
WORKDIR /app

# package.jsonとpackage-lock.jsonをコピーし、依存関係をインストール
# これにより、ソースコードの変更があってもnode_modulesの再インストールが不要になる
COPY package.json ./
COPY package-lock.json ./

RUN npm install

# 残りのアプリケーションコードをコピー
COPY . .

# 3000番ポートは内部ネットワーク向けに公開されるため、EXPOSEは必須ではない
# EXPOSE 3000

# アプリケーションを開発モードで起動
CMD ["npm", "start"]