# Expo SDK 58 requires Node 22.13+ or 24.3+; Node 24 is the current LTS line.
FROM mcr.microsoft.com/devcontainers/typescript-node:24-bookworm

# zip: builds the OBİS submission archive (OgrenciNo_BSM447.zip)
RUN apt-get update \
    && apt-get install -y --no-install-recommends zip \
    && rm -rf /var/lib/apt/lists/*

# eas-cli: `eas build -p android --profile preview` (APK is built in Expo's cloud, no Android SDK needed)
# @expo/ngrok: lets `npx expo start --tunnel` run without an interactive install prompt
RUN npm install -g eas-cli @expo/ngrok@^4.1.0 \
    && npm cache clean --force
