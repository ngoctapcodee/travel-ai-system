"""Synthetic contract tests. No provider requests or real credentials are used."""
import importlib.util
import json
import os
from pathlib import Path
import sys
import unittest
from unittest.mock import MagicMock, patch

sys.path.insert(0, str(Path(__file__).parents[1]))

from fastapi.testclient import TestClient


def load_ai_module(module_name="travelai_detection"):
    spec = importlib.util.spec_from_file_location(
        module_name, Path(__file__).parents[1] / "ai" / "main.py"
    )
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


with patch("google.cloud.vision.ImageAnnotatorClient") as _import_time_vision_ctor:
    ai = load_ai_module()
    _IMPORT_TIME_VISION_CALLS = _import_time_vision_ctor.call_count


class DetectionApiTest(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(ai.app)
        self.local_patch = patch.object(ai.landmark_model, "predict", return_value=None)
        self.local_patch.start()
        self.addCleanup(self.local_patch.stop)

    def upload(self, content=b"\xff\xd8\xffsynthetic", consent="true"):
        return self.client.post(
            "/detect",
            files={"file": ("test.jpg", content, "image/jpeg")},
            data={"consent": consent},
        )

    def test_vision_client_is_not_instantiated_at_import_time(self):
        self.assertEqual(0, _IMPORT_TIME_VISION_CALLS)

    def test_startup_without_vision_credentials_logs_one_warning_and_never_crashes(self):
        with patch.dict(
            os.environ,
            {"GOOGLE_CREDENTIALS_JSON": "", "GOOGLE_APPLICATION_CREDENTIALS": ""},
            clear=False,
        ), patch.object(ai, "vision_client", None), patch.object(
            ai, "_vision_initialized", False
        ):
            with self.assertLogs("travelai.ai", level="WARNING") as captured:
                result = ai.init_vision_client(force=True)
            self.assertIsNone(result)
            self.assertIsNone(ai.vision_client)
            self.assertEqual(1, len(captured.output))
            self.assertIn("Google Cloud Vision disabled", captured.output[0])

    def test_startup_with_invalid_inline_credentials_logs_one_warning_and_skips_vision(self):
        with patch.dict(
            os.environ,
            {"GOOGLE_CREDENTIALS_JSON": "{not-valid-json", "GOOGLE_APPLICATION_CREDENTIALS": ""},
            clear=False,
        ), patch.object(ai, "vision_client", None), patch.object(
            ai, "_vision_initialized", False
        ):
            with self.assertLogs("travelai.ai", level="WARNING") as captured:
                result = ai.init_vision_client(force=True)
            self.assertIsNone(result)
            self.assertIsNone(ai.vision_client)
            self.assertEqual(1, len(captured.output))
            self.assertIn("GOOGLE_CREDENTIALS_JSON", captured.output[0])

    def test_startup_with_valid_inline_credentials_enables_vision_tier(self):
        fake_creds = object()
        fake_client = MagicMock()
        inline = json.dumps({"type": "service_account", "project_id": "synthetic"})
        with patch.dict(
            os.environ,
            {"GOOGLE_CREDENTIALS_JSON": inline, "GOOGLE_APPLICATION_CREDENTIALS": ""},
            clear=False,
        ), patch(
            "google.oauth2.service_account.Credentials.from_service_account_info",
            return_value=fake_creds,
        ) as from_info, patch(
            "google.cloud.vision_v1.services.image_annotator.transports.ImageAnnotatorRestTransport"
        ) as rest_transport, patch(
            "google.cloud.vision.ImageAnnotatorClient", return_value=fake_client
        ) as vision_ctor:
            result = ai.init_vision_client(force=True)
            self.assertIs(fake_client, result)
            from_info.assert_called_once()
            rest_transport.assert_called_once_with(credentials=fake_creds)
            vision_ctor.assert_called_once()
        ai.vision_client = None

    def test_consent_required_before_provider_call(self):
        with patch.object(ai, "analyze_gemini") as gemini, patch.object(
            ai, "analyze_google"
        ) as vision_call:
            self.assertEqual(400, self.upload(consent="false").status_code)
            gemini.assert_not_called()
            vision_call.assert_not_called()

    def test_empty_file_rejected_before_provider_call(self):
        with patch.object(ai, "analyze_gemini") as gemini, patch.object(
            ai, "analyze_google"
        ) as vision_call:
            self.assertEqual(400, self.upload(b"").status_code)
            gemini.assert_not_called()
            vision_call.assert_not_called()

    def test_unsupported_file_rejected_before_provider_call(self):
        with patch.object(ai, "analyze_gemini") as gemini, patch.object(
            ai, "analyze_google"
        ) as vision_call:
            self.assertEqual(400, self.upload(b"not an image").status_code)
            gemini.assert_not_called()
            vision_call.assert_not_called()

    def test_oversized_file_rejected_before_provider_call(self):
        with patch.object(ai, "analyze_gemini") as gemini, patch.object(
            ai, "analyze_google"
        ) as vision_call:
            self.assertEqual(413, self.upload(b"x" * (ai.MAX_IMAGE_SIZE + 1)).status_code)
            gemini.assert_not_called()
            vision_call.assert_not_called()

    def test_tier1_onnx_succeeds_without_calling_gemini_or_vision(self):
        prediction = dict(code="cho_ben_thanh", confidence=0.95, accepted=True, candidates=[])
        with patch.object(ai.landmark_model, "predict", return_value=prediction), patch.object(
            ai, "analyze_gemini"
        ) as gemini_call, patch.object(ai, "analyze_google") as vision_call:
            response = self.upload()
        self.assertEqual(200, response.status_code)
        result = response.json()
        self.assertEqual("onnx", result["tier"])
        self.assertEqual("onnx", result["engine"])
        self.assertEqual("identified", result["recognitionStatus"])
        self.assertEqual("cho_ben_thanh", result["landmarkCode"])
        self.assertAlmostEqual(0.95, result["confidence"])
        gemini_call.assert_not_called()
        vision_call.assert_not_called()

    def test_tier2_gemini_falls_back_when_onnx_misses_and_skips_vision(self):
        gemini_payload = {
            "displayName": "Chợ Bến Thành",
            "exactName": "Chợ Bến Thành",
            "category": "place",
            "description": "Biểu tượng thương mại lịch sử tại trung tâm TP.HCM.",
            "recognitionStatus": "identified",
            "reason": "Kiến trúc tháp đồng hồ đặc trưng của Chợ Bến Thành.",
            "searchQuery": None,
            "locationHint": "TP. Hồ Chí Minh",
        }
        with patch.object(ai, "GEMINI_API_KEY", "synthetic-gemini-key"), patch.object(
            ai, "gemini_blocked", False
        ), patch.object(ai, "analyze_gemini", return_value=gemini_payload) as gemini_call, patch.object(
            ai, "analyze_google"
        ) as vision_call, patch.object(ai, "get_vision_client", return_value=MagicMock()):
            response = self.upload()
        self.assertEqual(200, response.status_code)
        result = response.json()
        self.assertEqual("gemini", result["tier"])
        self.assertEqual("gemini", result["engine"])
        self.assertEqual("identified", result["recognitionStatus"])
        self.assertEqual("cho_ben_thanh", result["landmarkCode"])
        self.assertTrue(result["success"])
        gemini_call.assert_called_once()
        vision_call.assert_not_called()

    def test_tier3_google_vision_used_only_when_onnx_and_gemini_do_not_produce_result(self):
        signals = dict(
            landmarks=[],
            entities=[],
            guesses=[],
            labels=[],
            ocr="",
            objects=[
                {
                    "name": "Food",
                    "score": 0.8,
                    "bounds": [{"x": 0.1, "y": 0.2}, {"x": 0.7, "y": 0.8}],
                }
            ],
        )
        with patch.object(ai, "GEMINI_API_KEY", ""), patch.dict(
            os.environ, {"GEMINI_API_KEY": ""}, clear=False
        ), patch.object(ai, "get_vision_client", return_value=MagicMock()), patch.object(
            ai, "analyze_google", return_value=signals
        ) as vision_call:
            response = self.upload()
        self.assertEqual(200, response.status_code)
        result = response.json()
        self.assertEqual("google_vision", result["tier"])
        self.assertEqual("google_vision", result["engine"])
        self.assertEqual(
            signals["objects"][0]["bounds"], result["objectBounds"][0]["vertices"]
        )
        vision_call.assert_called_once_with(b"\xff\xd8\xffsynthetic")

    def test_unknown_result_remains_unknown_on_vision_tier(self):
        signals = dict(landmarks=[], entities=[], guesses=[], labels=[], objects=[], ocr="")
        with patch.object(ai, "GEMINI_API_KEY", ""), patch.dict(
            os.environ, {"GEMINI_API_KEY": ""}, clear=False
        ), patch.object(ai, "get_vision_client", return_value=MagicMock()), patch.object(
            ai, "analyze_google", return_value=signals
        ) as provider:
            response = self.upload()
            self.assertEqual(200, response.status_code)
            self.assertEqual("google_vision", response.json()["tier"])
            self.assertEqual("unknown", response.json()["recognitionStatus"])
            self.assertFalse(response.json()["success"])
            provider.assert_called_once_with(b"\xff\xd8\xffsynthetic")

    def test_missing_all_cloud_tiers_when_onnx_misses_returns_503(self):
        with patch.object(ai, "GEMINI_API_KEY", ""), patch.dict(
            os.environ, {"GEMINI_API_KEY": ""}, clear=False
        ), patch.object(ai, "get_vision_client", return_value=None):
            response = self.upload()
            self.assertEqual(503, response.status_code)

    def test_vision_provider_failure_is_502_error_instead_of_unknown_result(self):
        broken_client = MagicMock()
        broken_client.annotate_image.side_effect = RuntimeError("synthetic failure")
        with patch.object(ai, "GEMINI_API_KEY", ""), patch.dict(
            os.environ, {"GEMINI_API_KEY": ""}, clear=False
        ), patch.object(ai, "get_vision_client", return_value=broken_client):
            response = self.upload()
            self.assertEqual(502, response.status_code)
            self.assertNotIn("synthetic failure", response.text)

    def test_gemini_failure_without_vision_tier_returns_502(self):
        with patch.object(ai, "GEMINI_API_KEY", "synthetic-key"), patch.object(
            ai, "gemini_blocked", False
        ), patch.object(ai, "analyze_gemini", return_value=None), patch.object(
            ai, "get_vision_client", return_value=None
        ):
            response = self.upload()
            self.assertEqual(502, response.status_code)

    def test_excluded_class_is_not_promoted(self):
        from ai.landmark_model import classify_logits

        classes = {str(i): name for i, name in enumerate(ai.LANDMARKS)}
        logits = [0.0] * len(classes)
        logits[list(classes.values()).index("cau_rong")] = 20.0
        result = classify_logits(logits, classes)
        self.assertFalse(result["accepted"])
        self.assertEqual("cau_rong", result["code"])

    def test_allowed_web_origin_preflight(self):
        for origin in ("http://localhost:8081", "http://localhost:8084", "http://127.0.0.1:8084"):
            with self.subTest(origin=origin):
                response = self.client.options(
                    "/detect",
                    headers={
                        "Origin": origin,
                        "Access-Control-Request-Method": "POST",
                    },
                )
                self.assertEqual(200, response.status_code)
                self.assertEqual(origin, response.headers["access-control-allow-origin"])

    def test_unapproved_web_origin_is_rejected(self):
        response = self.client.options(
            "/detect",
            headers={
                "Origin": "https://example.invalid",
                "Access-Control-Request-Method": "POST",
            },
        )
        self.assertEqual(400, response.status_code)

    def test_place_summary_returns_only_verified_vietnamese_article(self):
        article = {
            "title": "Synthetic",
            "description": "Synthetic description",
            "url": "https://vi.wikipedia.org/wiki/Synthetic",
            "language": "vi",
        }
        with patch.object(ai, "wikipedia_lookup", return_value=article):
            response = self.client.get("/places/summary", params={"name": "Synthetic"})
        self.assertEqual(200, response.status_code)
        self.assertTrue(response.json()["found"])
        with patch.object(ai, "wikipedia_lookup", return_value={**article, "language": "en"}):
            self.assertFalse(
                self.client.get("/places/summary", params={"name": "Synthetic"}).json()["found"]
            )

    def test_home_and_health_endpoints(self):
        health_resp = self.client.get("/health")
        self.assertEqual(200, health_resp.status_code)
        self.assertEqual(["onnx", "gemini", "google_vision"], health_resp.json()["pipelineOrder"])

        json_resp = self.client.get("/", headers={"Accept": "application/json"})
        self.assertEqual(200, json_resp.status_code)
        payload = json_resp.json()
        self.assertEqual("TravelAI AI Service Running", payload["message"])
        self.assertEqual(["onnx", "gemini", "google_vision"], payload["pipelineOrder"])
        self.assertIn("availableSamples", payload)
        self.assertIsInstance(payload["availableSamples"], list)
        for sample in payload["availableSamples"]:
            sample_resp = self.client.get(f"/samples/{sample['filename']}")
            self.assertEqual(
                200,
                sample_resp.status_code,
                f"Listed sample {sample['filename']} must exist and return 200",
            )

        html_resp = self.client.get("/", headers={"Accept": "text/html"})
        self.assertEqual(200, html_resp.status_code)
        self.assertIn("text/html", html_resp.headers["content-type"])
        self.assertIn("TravelAI Landmark Vision", html_resp.text)

    def test_ui_endpoint_avoids_hardcoded_onnx_badge_dead_samples_and_root_relative_fetches(self):
        resp = self.client.get("/ui")
        self.assertEqual(200, resp.status_code)
        self.assertIn("TravelAI Landmark Vision", resp.text)
        self.assertIn("Đang kiểm tra trạng thái mô hình...", resp.text)
        self.assertNotIn("benThanh.jpeg", resp.text)
        self.assertNotIn("fetch('/detect'", resp.text)
        self.assertNotIn("fetch('/samples/", resp.text)
        self.assertIn("URL.revokeObjectURL", resp.text)
        self.assertIn("resolveServiceUrl(", resp.text)

    def test_sample_image_endpoint_blocks_non_image_files(self):
        self.assertEqual(404, self.client.get("/samples/main.py").status_code)
        self.assertEqual(404, self.client.get("/samples/service-account.json").status_code)
        self.assertEqual(404, self.client.get("/samples/missing.jpeg").status_code)


if __name__ == "__main__":
    unittest.main()
