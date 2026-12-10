#!/usr/bin/env python3
"""Syncs src/data/devices.json directly from the VitaBridge Android source tree."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ZH_PRIORITY_BRANDS = [
    "Huawei",
    "Honor",
    "Xiaomi",
    "Huami / Amazfit",
    "Garmin",
    "Samsung",
    "Realme",
    "Shokz",
    "Casio",
    "Sony",
    "Lenovo",
    "Haylou",
    "iGPSPORT",
    "Coospo",
    "Colmi",
    "Zeblaze",
    "Kieslect",
    "LeFu",
    "Chipsea",
    "Yunmai",
    "PICOOC",
    "Viatom",
    "DJI",
    "1MORE",
    "Moondrop",
    "Pebble",
    "Fossil",
    "Withings",
    "Polar",
    "Nothing",
    "Beurer",
]

ZH_DISPLAY_LABELS = {
    "Huawei": "华为 · Huawei",
    "Honor": "荣耀 · Honor",
    "Xiaomi": "小米 / Redmi · Xiaomi",
    "Huami / Amazfit": "华米 · Amazfit",
    "Garmin": "佳明 · Garmin",
    "Samsung": "三星 · Samsung",
    "Realme": "真我 · Realme",
    "Shokz": "韶音 · Shokz",
    "Casio": "卡西欧 · Casio",
    "Sony": "索尼 · Sony",
    "Lenovo": "联想 · Lenovo",
    "LeFu": "乐福 / 1byone · LeFu",
    "Chipsea": "芯海 / 轻牛 · Chipsea",
    "DJI": "大疆 · DJI",
    "1MORE": "万魔 · 1MORE",
    "Moondrop": "水月雨 · Moondrop",
    "Yunmai": "云麦 · Yunmai",
    "PICOOC": "有品 · PICOOC",
    "Nothing": "Nothing / CMF",
    "Generic": "通用蓝牙标准 · Generic BLE",
    "Other": "其他品牌 · Other Brands",
}

ZH_SEARCH_ALIASES = {
    "Huawei": ["华为", "watch gt", "watch fit", "talkband"],
    "Honor": ["荣耀", "magicwatch"],
    "Xiaomi": ["小米", "红米", "米家", "redmi", "miband", "s400", "s800", "s200"],
    "Huami / Amazfit": ["华米", "跃我", "zepp", "bip", "gtr", "gts", "t-rex", "trex", "balance", "cheetah", "helio"],
    "Garmin": ["佳明", "forerunner", "fenix", "venu", "instinct", "vivoactive", "edge"],
    "LeFu": ["乐福", "onebyone", "1byone"],
    "Chipsea": ["芯海", "轻牛", "yolanda", "qn-scale", "okok"],
    "Yunmai": ["云麦", "好轻"],
    "PICOOC": ["有品", "picooc"],
    "Viatom": ["乐普", "wellue"],
    "iGPSPORT": ["迹驰"],
    "Coospo": ["酷思"],
    "Haylou": ["嘿喽"],
    "Beurer": ["博雅"],
    "Withings": ["诺基亚", "scanwatch", "steel hr"],
    "Polar": ["博能"],
    "Shokz": ["韶音"],
    "Casio": ["卡西欧", "g-shock"],
    "Sony": ["索尼"],
    "Samsung": ["三星", "galaxy buds", "gear fit"],
    "Realme": ["真我"],
    "1MORE": ["万魔"],
    "Moondrop": ["水月雨"],
    "Nothing": ["cmf", "nothing"],
}

EXCLUDED_ENUMS = {"UNKNOWN", "TEST", "VIBRATISSIMO", "BLE_GATT_CLIENT", "SCANNABLE", "BINARY_SENSOR"}


def strip_comments(code: str) -> str:
    code = re.sub(r"/\*.*?\*/", "", code, flags=re.S)
    code = re.sub(r"//[^\n]*", "", code)
    return code


def load_strings(res_root: Path, folder: str) -> dict[str, str]:
    out: dict[str, str] = {}
    for xml_file in sorted((res_root / folder).glob("*.xml")):
        txt = xml_file.read_text(encoding="utf-8", errors="ignore")
        for m in re.finditer(r'<string\s+name="([^"]+)"[^>]*>(.*?)</string>', txt, re.S):
            key = m.group(1)
            val = m.group(2)
            val = re.sub(r'\\([\'"])', r"\1", val)
            val = val.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
            val = re.sub(r"<[^>]+>", "", val)
            val = re.sub(r"\s+", " ", val).strip()
            if val:
                out[key] = val
    for k, v in list(out.items()):
        if v.startswith("@string/"):
            ref = v[len("@string/") :]
            if ref in out and not out[ref].startswith("@string/"):
                out[k] = out[ref]
    return out


def normalize_brand(raw: str, enum_name: str, coord_cls: str) -> str:
    s = (raw or "").lower()
    if "honor" in s or enum_name.startswith("HONOR"):
        return "Honor"
    if "huawei" in s or enum_name.startswith("HUAWEI"):
        return "Huawei"
    if "huami" in s or "amazfit" in s or "zepp" in s:
        return "Huami / Amazfit"
    if "xiaomi" in s or "redmi" in s or "mijia" in s or enum_name.startswith(("MIBAND", "MI_", "MISCALE")):
        return "Xiaomi"
    if "yunmai" in s or "Yunmai" in coord_cls:
        return "Yunmai"
    if "picooc" in s or "Picooc" in coord_cls:
        return "PICOOC"
    if "chipsea" in s or "qn" in s or "okok" in s or enum_name in ("QN_SCALE", "OKOK_SCALE"):
        return "Chipsea"
    if "onebyone" in s or "1byone" in s or "lefu" in s:
        return "LeFu"
    if "garmin" in s:
        return "Garmin"
    if "samsung" in s or enum_name.startswith("GALAXY_"):
        return "Samsung"
    if "withings" in s:
        return "Withings"
    if "pebble" in s:
        return "Pebble"
    if "casio" in s:
        return "Casio"
    if "cmf" in s or "nothing" in s:
        return "Nothing"
    if "fossil" in s or "QHybrid" in coord_cls:
        return "Fossil"
    if raw and raw.strip() and raw.strip().lower() != "unknown":
        return raw.strip()
    return "Other"


def format_model_name(enum_name: str) -> str:
    return " ".join(w.capitalize() for w in enum_name.replace("_", " ").lower().split())


def extract_catalog(android_repo: Path) -> dict:
    app_root = android_repo / "app/src/main"
    java_root = app_root / "java/nodomain/freeyourgadget/gadgetbridge"
    res_root = app_root / "res"
    if not (java_root / "model/DeviceType.java").exists():
        raise FileNotFoundError(f"Could not locate DeviceType.java under {java_root}")

    en_strings = load_strings(res_root, "values")
    zh_strings = load_strings(res_root, "values-zh-rCN")

    class_texts: dict[str, str] = {}
    for ext in ("*.java", "*.kt"):
        for p in java_root.rglob(ext):
            class_texts[p.stem] = strip_comments(p.read_text(encoding="utf-8", errors="ignore"))

    def get_parent_class(cls_name: str) -> str | None:
        txt = class_texts.get(cls_name, "")
        m = re.search(rf"class\s+{re.escape(cls_name)}\b[^{{]*?\bextends\s+([A-Za-z0-9_]+)", txt)
        if m:
            return m.group(1)
        m = re.search(rf"class\s+{re.escape(cls_name)}\b(?:\s*\([^)]*\))?\s*:\s*([A-Za-z0-9_]+)", txt)
        return m.group(1) if m else None

    def get_hierarchy(cls_name: str) -> list[str]:
        chain: list[str] = []
        cur: str | None = cls_name
        seen_cls: set[str] = set()
        while cur and cur not in seen_cls:
            seen_cls.add(cur)
            chain.append(cur)
            cur = get_parent_class(cur)
        return chain

    def method_return(cls_name: str, method_name: str, value_regex: str) -> str | None:
        pat = re.compile(
            rf"\b{re.escape(method_name)}\s*\([^)]*\)\s*(?::\s*[A-Za-z0-9_.<>?]+\s*)?(?:=\s*{value_regex}|\{{\s*return\s+{value_regex}\s*;?\s*\}})",
            re.S,
        )
        for c in get_hierarchy(cls_name):
            m = pat.search(class_texts.get(c, ""))
            if m:
                for g in m.groups():
                    if g is not None:
                        return g.strip()
        return None

    def map_kind_to_category(kind: str, enum_name: str, cls_name: str) -> str:
        k = (kind or "").upper()
        if k == "WATCH":
            return "watch"
        if k == "FITNESS_BAND":
            return "band"
        if k == "SCALE":
            return "scale"
        if k in ("RING", "CHEST_STRAP"):
            return "ring_strap"
        if k in ("THERMOMETER", "GLUCOSE_METER", "BLOOD_PRESSURE_METER", "PULSE_OXIMETER"):
            return "medical"
        if k and k != "UNKNOWN":
            return "peripheral"
        if method_return(cls_name, "supportsWeightMeasurement", r"(true|false)") == "true":
            return "scale"
        if "BAND" in enum_name:
            return "band"
        if any(tok in enum_name for tok in ("RING", "HRM", "COOSPO", "POLAR")):
            return "ring_strap"
        if (
            method_return(cls_name, "supportsStepCounter", r"(true|false)") == "true"
            or method_return(cls_name, "supportsHeartRateMeasurement", r"(true|false)") == "true"
            or method_return(cls_name, "supportsActivityTracking", r"(true|false)") == "true"
        ):
            return "watch"
        return "peripheral"

    dt_text = strip_comments((java_root / "model/DeviceType.java").read_text(encoding="utf-8"))
    entries_raw = re.findall(r"^\s*([A-Z0-9_]+)\s*\(\s*([A-Za-z0-9_]+)::new\s*\)", dt_text, re.M)

    devices = []
    seen = set()
    for enum_name, coord_cls in entries_raw:
        if enum_name in EXCLUDED_ENUMS or coord_cls not in class_texts:
            continue
        raw_mfg = method_return(coord_cls, "getManufacturer", r'"([^"]+)"')
        res_key = method_return(coord_cls, "getDeviceNameResource", r"R\.string\.([A-Za-z0-9_]+)")
        kind = method_return(coord_cls, "getDeviceKind", r"(?:DeviceCoordinator\.)?DeviceKind\.([A-Z_]+)")
        experimental = method_return(coord_cls, "isExperimental", r"(true|false)") == "true"
        pake_auth = method_return(coord_cls, "supportsHiChainPake", r"(true|false)") == "true"
        if pake_auth:
            experimental = True
        bonding = method_return(coord_cls, "getBondingStyle", r"([A-Z0-9_]+)") or ""
        req_auth = method_return(coord_cls, "requiresAuthKey", r"(true|false)") == "true"
        auth_settings = method_return(coord_cls, "getSupportedDeviceSpecificAuthenticationSettings", r"([^;\}]+)") or ""
        auth_key = ("REQUIRE_KEY" in bonding) or req_auth or ("authkey" in auth_settings.lower())
        impedance_cal = method_return(coord_cls, "supportsStandardImpedanceCalibration", r"(true|false)") == "true"

        brand = normalize_brand(raw_mfg or "", enum_name, coord_cls)
        model_en = en_strings.get(res_key, "") if res_key else ""
        if not model_en or model_en.startswith("@string/"):
            model_en = format_model_name(enum_name)
        model_zh = zh_strings.get(res_key, "") if res_key else ""
        if not model_zh or model_zh.startswith("@string/"):
            model_zh = model_en

        cat = map_kind_to_category(kind or "", enum_name, coord_cls)
        dedup_key = f"{brand}|{model_en}"
        if dedup_key in seen:
            continue
        seen.add(dedup_key)

        item = {
            "id": enum_name.lower(),
            "brand": brand,
            "model": model_en,
            "modelZh": model_zh,
            "category": cat,
            "experimental": experimental,
            "authKey": auth_key,
        }
        if impedance_cal:
            item["impedanceCalibration"] = True
        if pake_auth:
            item["pakeAuth"] = True
        devices.append(item)

    brands = sorted({d["brand"] for d in devices})
    cat_counts: dict[str, int] = {}
    for d in devices:
        cat_counts[d["category"]] = cat_counts.get(d["category"], 0) + 1

    return {
        "generatedFrom": "VitaBridge Android DeviceType & Coordinators",
        "totalBrands": len(brands),
        "totalDevices": len(devices),
        "experimentalCount": sum(1 for d in devices if d["experimental"]),
        "authKeyCount": sum(1 for d in devices if d["authKey"]),
        "categoryCounts": cat_counts,
        "zhPriorityBrands": ZH_PRIORITY_BRANDS,
        "zhDisplayLabels": ZH_DISPLAY_LABELS,
        "zhSearchAliases": ZH_SEARCH_ALIASES,
        "devices": devices,
    }


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Sync supported devices catalog from VitaBridge Android source.")
    parser.add_argument(
        "--android-repo",
        type=Path,
        default=repo_root.parent / "VitaBridge",
        help="Path to the VitaBridge Android repository root (default: ../VitaBridge)",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=repo_root / "src/data/devices.json",
        help="Output JSON path (default: src/data/devices.json)",
    )
    args = parser.parse_args()
    payload = extract_catalog(args.android_repo.resolve())
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Synced {payload['totalDevices']} devices across {payload['totalBrands']} brands -> {args.output}")


if __name__ == "__main__":
    main()
