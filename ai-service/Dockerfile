# syntax=docker/dockerfile:1
# Build context MUST be repository root (.) so shared/landmarks.json, sample images,
# and scripts/download-landmark-model.py are available inside the build.

FROM python:3.12-slim
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    MALLOC_ARENA_MAX=2

COPY ai-service/requirements.txt ./ai-service/requirements.txt
RUN pip install --no-cache-dir -r ai-service/requirements.txt

COPY shared ./shared
COPY scripts/download-landmark-model.py ./scripts/download-landmark-model.py
COPY apps/mobile/public/images/landmarks ./apps/mobile/public/images/landmarks
COPY ai-service ./ai-service

ARG DOWNLOAD_ONNX_MODEL=true
RUN if [ "$DOWNLOAD_ONNX_MODEL" = "true" ]; then \
      python3 /app/scripts/download-landmark-model.py || \
      echo "WARNING: ONNX download failed during image build; service will fall back to Gemini Vision."; \
    else \
      echo "INFO: DOWNLOAD_ONNX_MODEL=false; service will use Gemini Vision."; \
    fi

WORKDIR /app/ai-service
EXPOSE 8000
CMD ["sh", "-c", "exec uvicorn ai.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
