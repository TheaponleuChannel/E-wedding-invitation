#!/usr/bin/env python3
"""
make_links.py — Generate personalized wedding invitation links.

Every invitee gets a unique URL carrying their slug or name. When they open it,
the invitation greets them by name and pre-fills the RSVP form.

Usage
-----
  # generate clean slug links directly from guest.list in js/data.js
  python3 tools/make_links.py --base https://e-wedding-invitation-green.vercel.app --from-data --pretty

  # slug=Name pairs from a file (one per line; plain names still work too)
  python3 tools/make_links.py --base https://e-wedding-invitation-green.vercel.app --file guests.txt --pretty

  # names or slug=Name pairs as arguments
  python3 tools/make_links.py --base https://e-wedding-invitation-green.vercel.app "sok-ratana=សុខ រតនា នឹងភរិយា"

  # also print ready-to-send WhatsApp share links (very handy for group chats)
  python3 tools/make_links.py --base https://e-wedding-invitation-green.vercel.app --from-data --pretty --whatsapp

  # export CSV rows for Excel / Google Sheets
  python3 tools/make_links.py --base https://e-wedding-invitation-green.vercel.app --from-data --pretty --csv

Output
------
  សុខ រតនា នឹងភរិយា
    https://e-wedding-invitation-green.vercel.app/to/sok-ratana
"""
import argparse
import csv
import io
import pathlib
import re
import sys
from urllib.parse import quote


DEFAULT_DATA_JS = pathlib.Path(__file__).resolve().parent.parent / "js" / "data.js"


def strip_js_comments(source: str) -> str:
    """Remove // and /* */ comments while preserving string literals."""
    pattern = re.compile(
        r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|//[^\n]*|/\*[\s\S]*?\*/'
    )
    return pattern.sub(
        lambda m: m.group(0) if m.group(0).startswith(('"', "'")) else "",
        source,
    )


def extract_braced_block(text: str, start_brace_idx: int) -> str:
    """Return substring inside matching { ... } starting at start_brace_idx."""
    depth = 0
    in_quote = None
    escaped = False
    for idx in range(start_brace_idx, len(text)):
        ch = text[idx]
        if in_quote:
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == in_quote:
                in_quote = None
            continue
        if ch in ('"', "'"):
            in_quote = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return text[start_brace_idx + 1 : idx]
    raise ValueError("Unclosed object brace while reading guest.list")


def unescape_js_string(raw: str) -> str:
    return re.sub(r"\\(['\"\\])", r"\1", raw)


def load_guests_from_data_js(path: pathlib.Path) -> list[tuple[str, str]]:
    """Read (slug, display_name) pairs from WEDDING_DATA.guest.list."""
    cleaned = strip_js_comments(path.read_text(encoding="utf-8"))
    guest_match = re.search(r"\bguest\s*:\s*\{", cleaned)
    if not guest_match:
        raise ValueError(f"Could not find guest config in {path}")
    guest_block = extract_braced_block(cleaned, guest_match.end() - 1)

    list_match = re.search(r"\blist\s*:\s*\{", guest_block)
    if not list_match:
        return []
    list_block = extract_braced_block(guest_block, list_match.end() - 1)

    entry_re = re.compile(
        r"""(?:
            "(?P<dq_key>(?:\\.|[^"\\])*)"
            |'(?P<sq_key>(?:\\.|[^'\\])*)'
            |(?P<id_key>[A-Za-z0-9_-]+)
        )\s*:\s*(?:
            "(?P<dq_val>(?:\\.|[^"\\])*)"
            |'(?P<sq_val>(?:\\.|[^'\\])*)'
        )""",
        re.VERBOSE,
    )

    entries: list[tuple[str, str]] = []
    for match in entry_re.finditer(list_block):
        slug = (
            match.group("dq_key")
            or match.group("sq_key")
            or match.group("id_key")
            or ""
        )
        name = match.group("dq_val") or match.group("sq_val") or ""
        slug = unescape_js_string(slug).strip()
        name = unescape_js_string(name).strip()
        if slug and name:
            entries.append((slug, name))
    return entries


def parse_entry(raw: str) -> tuple[str, str]:
    """Parse either 'slug=Display Name' or a plain 'Display Name'."""
    if "=" in raw:
        slug, name = raw.split("=", 1)
        slug = slug.strip()
        name = name.strip()
        if slug and name:
            return slug, name
    clean = raw.strip()
    return clean, clean


def build_link(base: str, param: str, token: str, pretty: bool) -> str:
    base = base.rstrip("/")
    encoded = quote(token, safe="-_.")
    if pretty:
        return f"{base}/to/{encoded}"
    return f"{base}/?{param}={encoded}"


def whatsapp_link(name: str, invitation_link: str) -> str:
    message = (
        f"សូមគោរពអញ្ជើញ {name} ចូលរួមជាអធិបតីក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ 🌸\n"
        f"សូមចុចមើលលិខិតអញ្ជើញ៖ {invitation_link}"
    )
    return "https://wa.me/?text=" + quote(message, safe="")


def format_csv_row(name: str, link: str) -> str:
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow([name, link])
    return buf.getvalue().rstrip("\r\n")


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(description="Generate personalized invitation links.")
    parser.add_argument(
        "--base",
        required=True,
        help="Your published site URL, e.g. https://e-wedding-invitation-green.vercel.app",
    )
    parser.add_argument(
        "--from-data",
        nargs="?",
        const=str(DEFAULT_DATA_JS),
        help="Read slug -> Khmer name pairs from js/data.js (guest.list)",
    )
    parser.add_argument(
        "--file",
        help="Text file with one 'slug=Display Name' or plain guest name per line",
    )
    parser.add_argument("--param", default="to", help="Query parameter name (default: to)")
    parser.add_argument(
        "--pretty",
        action="store_true",
        help="Emit /to/slug links instead of ?to=slug",
    )
    parser.add_argument(
        "--whatsapp",
        action="store_true",
        help="Also print WhatsApp share links",
    )
    parser.add_argument("--csv", action="store_true", help="Output CSV: name,link")
    parser.add_argument(
        "names",
        nargs="*",
        help="Guest names or slug=Name pairs (alternative to --from-data / --file)",
    )
    args = parser.parse_args()

    entries: list[tuple[str, str]] = []

    if args.from_data:
        try:
            entries += load_guests_from_data_js(pathlib.Path(args.from_data))
        except (OSError, ValueError) as exc:
            print(f"Cannot load guests from {args.from_data}: {exc}", file=sys.stderr)
            return 1

    if args.file:
        try:
            with open(args.file, encoding="utf-8") as fh:
                for line in fh:
                    stripped = line.strip()
                    if stripped and not stripped.startswith("#"):
                        entries.append(parse_entry(stripped))
        except OSError as exc:
            print(f"Cannot read {args.file}: {exc}", file=sys.stderr)
            return 1

    entries += [parse_entry(item) for item in args.names if item.strip()]

    if not entries:
        parser.error(
            "No guests found. Pass --from-data, --file guests.txt, or guest names as arguments."
        )

    for token, name in entries:
        link = build_link(args.base, args.param, token, args.pretty)
        if args.csv:
            print(format_csv_row(name, link))
            continue
        print(f"{name}")
        print(f"  {link}")
        if args.whatsapp:
            print(f"  WhatsApp: {whatsapp_link(name, link)}")
        print()

    print(f"— {len(entries)} link(s) generated.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
