#!/usr/bin/env bash
# Instala o Trivy a partir do binário oficial, com checksum fixo.
# Motivo: em março/2026 as tags da trivy-action e o Trivy v0.69.4 foram comprometidos
# (GHSA-69fq-xp46-6x23). Usamos uma versão anterior ao incidente (v0.69.3) e verificamos o SHA-256.
# Para atualizar: troque VERSION e SHA256 conscientemente (o SHA vem do arquivo *_checksums.txt da release).
set -euo pipefail

VERSION="0.69.3"
SHA256="1816b632dfe529869c740c0913e36bd1629cb7688bd5634f4a858c1d57c88b75"
FILE="trivy_${VERSION}_Linux-64bit.tar.gz"

curl -sSfL -o "/tmp/${FILE}" "https://github.com/aquasecurity/trivy/releases/download/v${VERSION}/${FILE}"
echo "${SHA256}  /tmp/${FILE}" | sha256sum -c -
sudo tar -xzf "/tmp/${FILE}" -C /usr/local/bin trivy
trivy --version
