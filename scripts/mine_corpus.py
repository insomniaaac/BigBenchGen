#!/usr/bin/env python3
"""
BigBenchGen Corpus Miner (Manual Refresh Script)
------------------------------------------------
Collects anonymized, aggregate hype-word statistics, emoji frequencies,
and "coming soon" release patterns from publicly accessible official APIs:
  1. Hugging Face Daily Papers API (https://huggingface.co/api/daily_papers)
  2. Linked public GitHub README.md files (raw.githubusercontent.com)
  3. arXiv Public Query API (https://export.arxiv.org/api/query)

No login-walled sites are accessed, and no specific authors or papers are
named or mocked in the exported JSON—only aggregate statistics and generic,
de-identified structural patterns are saved to data/live_stats.json.

Usage:
  python3 scripts/mine_corpus.py
"""

from __future__ import annotations

import concurrent.futures
import datetime as dt
import json
import os
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "data" / "live_stats.json"

USER_AGENT = "BigBenchGen-CorpusMiner/1.0 (+https://github.com/insomniaaac/BigBenchGen)"

BUZZWORDS = [
    ("Bench / Benchmark", r"\b(?:bench|benchmark(?:s|ing)?)\b"),
    ("Agent / Agentic", r"\b(?:agent(?:s|ic)?)\b"),
    ("Framework", r"\bframework(?:s)?\b"),
    ("Unified", r"\bunified\b"),
    ("Scaling", r"\bscaling\b"),
    ("World Model", r"\bworld(?:\s+model(?:s)?)?\b"),
    ("Towards", r"\btowards\b"),
    ("General / Generalist", r"\bgeneral(?:ist|ization|izable)?\b"),
    ("Reasoning", r"\breasoning\b"),
    ("Multimodal", r"\bmultimodal\b"),
    ("Open-Source / Open", r"\bopen(?:[- ]?(?:source|weight|world|vocabulary))?\b"),
    ("Zero-Shot", r"\bzero[- ]?shot\b"),
    ("VLA / Embodied", r"\b(?:vla|embodied|manipulation|humanoid)\b"),
    ("SOTA", r"\b(?:sota|state[- ]of[- ]the[- ]art)\b"),
    ("End-to-End", r"\bend[- ]to[- ]end\b"),
    ("Plug-and-Play", r"\bplug[- ]and[- ]play\b"),
]

TRACK_EMOJIS = [
    "🔥", "🚀", "📄", "💻", "🤗", "🌐", "📦", "📊", "🔄", "🤖",
    "✨", "🎉", "📌", "⚡", "🧠", "🎯", "🏆", "📈", "💡", "🙏",
    "⭐", "🌟", "📝", "🔗", "🛠️", "🎬", "👀", "📢", "🚧", "⏳",
]

COMING_SOON_PATTERNS = [
    re.compile(r"\bcoming\s+soon\b", re.I),
    re.compile(r"\bstay\s+tuned\b", re.I),
    re.compile(r"\b(?:will|to)\s+be\s+released(?:\s+soon)?\b", re.I),
    re.compile(r"\bunder\s+construction\b", re.I),
    re.compile(r"\bsoon\s+to\s+be\s+released\b", re.I),
    re.compile(r"-\s*\[\s\]\s*[^\n]*(?:code|weight|checkpoint|model|dataset|release|demo|inference|training|eval)", re.I),
    re.compile(r"(?:近期|即将|陆续|稍后)\s*(?:开源|放出|发布|release)", re.I),
]

TODO_LINE_RE = re.compile(
    r"^\s*[-*]\s*\[\s\]\s*(.{8,90})$",
    re.M,
)

TITLE_PATTERNS = [
    ("X: Subtitle (冒号起名法)", re.compile(r"^[A-Za-z0-9\-_+]+(?:\s+[A-Za-z0-9\-_+]+)?\s*:")),
    ("Towards ... (迈向宏大法)", re.compile(r"\btowards\b", re.I)),
    ("...Bench (大 Bench 命名法)", re.compile(r"bench\b", re.I)),
    ("Scaling ... (大力出奇迹法)", re.compile(r"\bscaling\b", re.I)),
    ("Unified / Omni / Uni... (大一统命名法)", re.compile(r"(?:\bunified\b|\bomni[a-z]*|\buni[a-z]{3,})", re.I)),
    ("...Agent / ...Loop (智能体闭环法)", re.compile(r"(?:agent\b|loop\b)", re.I)),
]


def http_get(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def fetch_hf_daily_papers(limit: int = 100) -> list[dict[str, Any]]:
    url = f"https://huggingface.co/api/daily_papers?limit={limit}"
    raw = http_get(url, timeout=15)
    data = json.loads(raw)
    return data if isinstance(data, list) else []


def extract_github_slug(repo_url: str) -> str | None:
    if not repo_url:
        return None
    m = re.match(r"https?://github\.com/([^/\s]+/[^/\s#?]+)", repo_url.strip())
    if not m:
        return None
    slug = m.group(1)
    if slug.endswith(".git"):
        slug = slug[:-4]
    return slug


def fetch_readme(slug: str) -> tuple[str, str | None]:
    for branch in ("main", "master"):
        url = f"https://raw.githubusercontent.com/{slug}/{branch}/README.md"
        try:
            text = http_get(url, timeout=6)
            if len(text) > 80:
                return slug, text
        except Exception:
            continue
    return slug, None


def anonymize_todo_line(line: str) -> str | None:
    cleaned = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", line)
    cleaned = re.sub(r"https?://\S+", "", cleaned)
    cleaned = re.sub(r"[`*_~<>]", "", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" -:;,.|")
    if len(cleaned) < 10 or len(cleaned) > 72:
        return None
    # Strip project-specific "ProjectName: ..." prefixes or CamelCase brand names
    if ":" in cleaned.split(" ")[0]:
        return None
    allow_camel = {
        "HuggingFace", "GitHub", "PyTorch", "Gradio", "Docker", "YouTube",
        "arXiv", "OpenAI", "DeepSeek", "IsaacGym", "IsaacSim", "MuJoCo",
        "CARLA", "CUDA", "LoRA", "VLA", "LLM", "VLM", "MLLM", "RGB", "API",
    }
    words = cleaned.split()
    sanitized = []
    for w in words:
        bare = re.sub(r"[^A-Za-z0-9]", "", w)
        is_camel = bool(re.search(r"[a-z][A-Z]", bare))
        if is_camel and bare not in allow_camel:
            sanitized.append(w.replace(bare, "XX"))
        else:
            sanitized.append(w)
    cleaned = " ".join(sanitized)
    keywords = (
        "code", "weight", "checkpoint", "model", "dataset", "benchmark",
        "training", "inference", "eval", "demo", "docker", "hugging face",
        "huggingface", "paper", "arxiv", "script", "deploy", "release",
    )
    low = cleaned.lower()
    if not any(k in low for k in keywords):
        return None
    return cleaned


def fetch_arxiv_category(cat: str, max_results: int = 40) -> list[dict[str, str]]:
    params = urllib.parse.urlencode({
        "search_query": f"cat:{cat}",
        "sortBy": "submittedDate",
        "sortOrder": "descending",
        "start": 0,
        "max_results": max_results,
    })
    url = f"https://export.arxiv.org/api/query?{params}"
    xml_text = http_get(url, timeout=15)
    root = ET.fromstring(xml_text)
    ns = {"atom": "http://www.w3.org/2005/Atom"}
    out = []
    for entry in root.findall("atom:entry", ns):
        title_el = entry.find("atom:title", ns)
        summary_el = entry.find("atom:summary", ns)
        title = re.sub(r"\s+", " ", (title_el.text or "")).strip() if title_el is not None else ""
        summary = re.sub(r"\s+", " ", (summary_el.text or "")).strip() if summary_el is not None else ""
        if title:
            out.append({"title": title, "summary": summary, "category": cat})
    return out


def mine() -> dict[str, Any]:
    print("[1/3] Fetching Hugging Face Daily Papers...")
    hf_papers = fetch_hf_daily_papers(limit=100)
    print(f"      Retrieved {len(hf_papers)} papers.")

    # Buzzwords & title formulas across HF papers
    buzz_counts: list[dict[str, Any]] = []
    hf_texts = []
    hf_titles = []
    repo_slugs = []

    for item in hf_papers:
        p = item.get("paper", {})
        title = p.get("title") or item.get("title") or ""
        summary = p.get("summary") or item.get("summary") or ""
        ai_summary = p.get("ai_summary") or ""
        hf_titles.append(title)
        hf_texts.append(f"{title}\n{summary}\n{ai_summary}")
        slug = extract_github_slug(p.get("githubRepo") or "")
        if slug and slug not in repo_slugs:
            repo_slugs.append(slug)

    total_hf = max(len(hf_papers), 1)
    for label, pattern in BUZZWORDS:
        rx = re.compile(pattern, re.I)
        count = sum(1 for t in hf_texts if rx.search(t))
        buzz_counts.append({
            "label": label,
            "count": count,
            "ratio": round(count / total_hf * 100, 1),
        })
    buzz_counts.sort(key=lambda x: x["count"], reverse=True)

    title_formula_stats = []
    for label, rx in TITLE_PATTERNS:
        count = sum(1 for t in hf_titles if rx.search(t))
        title_formula_stats.append({
            "label": label,
            "count": count,
            "ratio": round(count / total_hf * 100, 1),
        })
    title_formula_stats.sort(key=lambda x: x["count"], reverse=True)

    print(f"[2/3] Scanning up to {min(len(repo_slugs), 55)} public GitHub READMEs...")
    target_slugs = repo_slugs[:55]
    readme_texts: list[str] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        for _, text in pool.map(fetch_readme, target_slugs):
            if text:
                readme_texts.append(text)
    print(f"      Fetched {len(readme_texts)} READMEs.")

    coming_soon_repos = 0
    star_begging_repos = 0
    wechat_group_repos = 0
    badge_4pack_repos = 0
    emoji_counter: Counter[str] = Counter()
    todo_counter: Counter[str] = Counter()

    for txt in readme_texts:
        if any(rx.search(txt) for rx in COMING_SOON_PATTERNS):
            coming_soon_repos += 1
        if re.search(r"(?:give us a star|star this repo|please star|点个\s*star|求\s*star|⭐)", txt, re.I):
            star_begging_repos += 1
        if re.search(r"(?:wechat|微信群|交流群)", txt, re.I):
            wechat_group_repos += 1
        has_paper = bool(re.search(r"\b(?:arxiv|paper)\b", txt, re.I))
        has_proj = bool(re.search(r"\b(?:project\s+page|homepage|website)\b", txt, re.I))
        has_hf = bool(re.search(r"\b(?:huggingface|hugging\s+face)\b", txt, re.I))
        if has_paper and has_proj and has_hf:
            badge_4pack_repos += 1

        for em in TRACK_EMOJIS:
            c = txt.count(em)
            if c > 0:
                # Cap per README so one spammy README doesn't distort frequency
                emoji_counter[em] += min(c, 5)

        for m in TODO_LINE_RE.finditer(txt):
            cleaned = anonymize_todo_line(m.group(1))
            if cleaned:
                todo_counter[cleaned] += 1

    total_readmes = max(len(readme_texts), 1)
    top_emojis = [
        {"emoji": em, "score": cnt}
        for em, cnt in emoji_counter.most_common(12)
    ]

    # Pick diverse, clean anonymized TODO items
    seen_low = set()
    sample_todos = []
    for line, _ in todo_counter.most_common(30):
        key = re.sub(r"[^a-z0-9]+", "", line.lower())
        if key not in seen_low:
            seen_low.add(key)
            sample_todos.append(line)
        if len(sample_todos) >= 12:
            break

    print("[3/3] Sampling recent arXiv across 8 tracks...")
    track_defs = [
        ("cs.RO", "🤖 具身 / 机器人 (cs.RO)"),
        ("cs.CL", "🧠 大模型 / Agent (cs.CL)"),
        ("cs.CV", "🎨 视觉 / 世界模型 (cs.CV)"),
        ("cs.LG", "🔥 强化学习 / 炼丹 (cs.LG)"),
        ("cs.SE", "💻 代码智能体 (cs.SE)"),
        ("cs.CR", "🛡️ 安全 / 越狱攻防 (cs.CR)"),
        ("eess.AS", "🎧 语音 / 全模态 (eess.AS)"),
        ("q-bio.BM", "🧬 AI4Science / 生信 (q-bio)"),
    ]
    arxiv_tracks: list[dict[str, Any]] = []
    total_arxiv = 0

    def _mine_cat(cat_info: tuple[str, str]) -> dict[str, Any]:
        cat, name = cat_info
        try:
            papers = fetch_arxiv_category(cat, max_results=35)
        except Exception as exc:
            print(f"      Warning: failed to fetch arXiv {cat}: {exc}", file=sys.stderr)
            papers = []
        n = max(len(papers), 1)
        texts = [f"{p['title']} {p['summary']}" for p in papers]
        titles = [p["title"] for p in papers]
        bench_c = sum(1 for t in texts if re.search(r"\b(?:bench|benchmark)\b", t, re.I))
        unified_c = sum(1 for t in texts if re.search(r"\b(?:unified|framework|general)\b", t, re.I))
        sota_c = sum(1 for t in texts if re.search(r"\b(?:sota|state[- ]of[- ]the[- ]art|outperform)\b", t, re.I))
        colon_c = sum(1 for t in titles if re.search(r"^[A-Za-z0-9\-_+]+(?:\s+[A-Za-z0-9\-_+]+)?\s*:", t))
        b_ratio = round(bench_c / n * 100, 1)
        f_ratio = round(unified_c / n * 100, 1)
        c_ratio = round(colon_c / n * 100, 1)
        s_ratio = round(sota_c / n * 100, 1)
        # Track sub-BBI score (0-100 scale)
        sub_bbi = round(min(99.0, b_ratio * 0.9 + f_ratio * 0.55 + c_ratio * 0.45 + s_ratio * 0.6), 1)
        return {
            "category": cat,
            "name": name,
            "sampled": len(papers),
            "bench_ratio": b_ratio,
            "framework_ratio": f_ratio,
            "colon_ratio": c_ratio,
            "outperform_ratio": s_ratio,
            "track_bbi": sub_bbi,
        }

    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        import time
        for cat_item in track_defs:
            res = _mine_cat(cat_item)
            arxiv_tracks.append(res)
            total_arxiv += res["sampled"]
            time.sleep(0.7)
    arxiv_tracks.sort(key=lambda x: x["track_bbi"], reverse=True)
    print(f"      Sampled {total_arxiv} arXiv papers across {len(arxiv_tracks)} tracks.")

    # Compute key headline metrics & Big Bench Index (BBI)
    bench_stat = next((b for b in buzz_counts if b["label"].startswith("Bench")), {"ratio": 0, "count": 0})
    agent_stat = next((b for b in buzz_counts if b["label"].startswith("Agent")), {"ratio": 0, "count": 0})
    framework_stat = next((b for b in buzz_counts if b["label"] == "Framework"), {"ratio": 0, "count": 0})
    colon_stat = next((t for t in title_formula_stats if "Subtitle" in t["label"]), {"ratio": 0})

    coming_soon_ratio = round(coming_soon_repos / total_readmes * 100, 1)
    four_pack_ratio = round(badge_4pack_repos / total_readmes * 100, 1)
    colon_ratio = colon_stat["ratio"]
    bench_ratio = bench_stat["ratio"]

    # Official BBI Formula (0 - 100 composite hype saturation index):
    # Normalized weighted composite of Bench Saturation, Coming Soon Rate, Colon Naming, and 4-Pack Footer
    raw_bbi = (
        min(bench_ratio / 60.0, 1.15) * 35.0
        + min(coming_soon_ratio / 40.0, 1.15) * 25.0
        + min(colon_ratio / 75.0, 1.10) * 20.0
        + min(four_pack_ratio / 60.0, 1.10) * 20.0
    )
    bbi_score = round(min(99.9, max(10.0, raw_bbi)), 1)

    payload = {
        "updated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "sources": [
            f"Hugging Face Daily Papers ({len(hf_papers)} 篇热门论文)",
            f"公开论文 GitHub README ({len(readme_texts)} 个仓库)",
            f"arXiv 八大赛道最新提交 ({total_arxiv} 篇)",
        ],
        "headline": {
            "bbi_score": bbi_score,
            "hf_papers_sampled": len(hf_papers),
            "readmes_sampled": len(readme_texts),
            "arxiv_sampled": total_arxiv,
            "total_sampled": len(hf_papers) + len(readme_texts) + total_arxiv,
            "bench_ratio": bench_ratio,
            "agent_ratio": agent_stat["ratio"],
            "framework_ratio": framework_stat["ratio"],
            "colon_ratio": colon_ratio,
            "coming_soon_ratio": coming_soon_ratio,
            "star_begging_ratio": round(star_begging_repos / total_readmes * 100, 1),
            "four_pack_ratio": four_pack_ratio,
            "wechat_group_ratio": round(wechat_group_repos / total_readmes * 100, 1),
        },
        "buzzwords": buzz_counts[:12],
        "title_formulas": title_formula_stats,
        "top_emojis": top_emojis,
        "anonymized_coming_soon_todos": sample_todos,
        "arxiv_tracks": arxiv_tracks,
    }
    return payload


def main() -> None:
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    data = mine()
    OUT_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"\nSaved corpus statistics to {OUT_PATH}")
    print(json.dumps(data["headline"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
