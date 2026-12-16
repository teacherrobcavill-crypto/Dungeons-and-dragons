import unittest
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
import generate_audio as ga


class GenerateAudioPipelineTests(unittest.TestCase):
    def test_parses_all_prompt_sheets_without_hardcoded_count(self):
        tracks = ga.parse_prompt_sheets()
        self.assertGreaterEqual(len(tracks), 26)
        by_id = {t.asset_id: t for t in tracks}
        self.assertTrue(by_id["bed-lantern-square"].loopable)
        self.assertTrue(by_id["cue-maren-audit"].loopable)
        self.assertTrue(by_id["setpiece-p2-surge"].loopable)
        self.assertFalse(by_id["setpiece-p2-hold"].loopable)
        self.assertFalse(by_id["stinger-clue-discovery"].loopable)

    def test_resolve_ashmere_path_anchors_to_ashmere_dir(self):
        p1 = ga.resolve_ashmere_path("ashmere/assets/audio/beds/bed-lantern-square.wav")
        p2 = ga.resolve_ashmere_path("assets/audio/beds/bed-lantern-square.wav")
        self.assertEqual(p1, p2)
        self.assertEqual(p1, ga.ASHMERE_DIR / "assets/audio/beds/bed-lantern-square.wav")

    def test_web_rel_for_track_matches_web_m4a_layout(self):
        tracks = ga.parse_prompt_sheets()
        for t in tracks:
            rel = ga.web_rel_for_track(t)
            if "/wyrmtithe/" in t.target_rel:
                self.assertEqual(rel, f"assets/audio/wyrmtithe/web/{t.category}/{t.asset_id}.m4a")
            elif "/thornwinter/" in t.target_rel:
                self.assertEqual(rel, f"assets/audio/thornwinter/web/{t.category}/{t.asset_id}.m4a")
            elif "/book4/" in t.target_rel:
                self.assertEqual(rel, f"assets/audio/book4/web/{t.category}/{t.asset_id}.m4a")
            elif "/book5/" in t.target_rel:
                self.assertEqual(rel, f"assets/audio/book5/web/{t.category}/{t.asset_id}.m4a")
            else:
                self.assertEqual(rel, f"assets/audio/web/{t.category}/{t.asset_id}.m4a")

    def test_rendered_tracks_js_matches_checked_in_manifest(self):
        tracks = ga.parse_prompt_sheets()
        rendered = ga.render_tracks_js(tracks)
        on_disk = ga.TRACKS_JS_PATH.read_text(encoding="utf-8")
        self.assertEqual(rendered, on_disk)


if __name__ == "__main__":
    unittest.main()
