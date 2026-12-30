"""Sends a GitHub release to CurseForge: same jar, notes from CHANGELOG.md.

    python3 .github/curseforge.py v0.2.0            upload the release
    python3 .github/curseforge.py v0.2.0 --check    look everything up and upload nothing

Needs CURSEFORGE_TOKEN and CURSEFORGE_PROJECT_ID in the environment. Python alone, no packages to install.
"""
import argparse
import json
import os
import re
import secrets
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

GITHUB = os.environ.get("GITHUB_API_URL", "https://api.github.com")
REPOSITORY = os.environ.get("GITHUB_REPOSITORY", "ilfigh3tto/Skafander")
CURSEFORGE = os.environ.get("CURSEFORGE_URL", "https://minecraft.curseforge.com") + "/api"
TOKEN = os.environ.get("CURSEFORGE_TOKEN", "").strip()
PROJECT = os.environ.get("CURSEFORGE_PROJECT_ID", "").strip()
CHANGELOG = Path(__file__).resolve().parent.parent / "CHANGELOG.md"
JAR_NAME = re.compile(r"skafander-(?P<minecraft>[\d.]+)-(?P<version>\d[^/]*)\.jar")
REQUIRED = ("valkyrien-skies", "kotlin-for-forge", "geckolib")
# A release can show up a moment before its file has finished uploading
FILE_TRIES = int(os.environ.get("FILE_TRIES", "20"))
FILE_PAUSE = float(os.environ.get("FILE_PAUSE", "15"))


def fail(message):
    print(f"::error::{message.replace(TOKEN, '***') if TOKEN else message}")
    sys.exit(1)


def request(url, headers, data=None, timeout=60):
    """Reads an answer. The errors of both sites are JSON with a sentence inside: show that and not just a number."""
    call = urllib.request.Request(url, data=data, headers={"User-Agent": "skafander-release"})
    for name, value in headers.items():
        # GitHub sends downloads to another server: keys must not travel along
        add = call.add_unredirected_header if name in ("Authorization", "X-Api-Token") else call.add_header
        add(name, value)
    try:
        with urllib.request.urlopen(call, timeout=timeout) as answer:
            return answer.read()
    except urllib.error.HTTPError as error:
        text = error.read().decode("utf-8", "replace")
        try:
            details = json.loads(text)
            text = details.get("errorMessage") or details.get("message") or text
        except (ValueError, AttributeError):
            pass
        fail(f"{url.split('?')[0]} answered {error.code}: {text[:500]}")
    except urllib.error.URLError as error:
        fail(f"{url.split('?')[0]} cannot be reached: {error.reason}")


def github_headers(accept="application/vnd.github+json"):
    headers = {"Accept": accept}
    if os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    return headers


def find_jar(tag):
    """The release and its jar. Waits for the file if it is still on its way."""
    for attempt in range(FILE_TRIES):
        if attempt:
            time.sleep(FILE_PAUSE)
        release = json.loads(request(f"{GITHUB}/repos/{REPOSITORY}/releases/tags/{tag}", github_headers()))
        for asset in release["assets"]:
            if asset["state"] == "uploaded" and JAR_NAME.fullmatch(asset["name"]):
                return release, asset
    fail(f"The release {tag} has no skafander-*.jar attached")


def notes(version):
    """The chapter of the changelog about this version, without its title."""
    text = CHANGELOG.read_text(encoding="utf-8")
    chapter = re.search(rf"^## \[{re.escape(version)}\][^\n]*\n(.*?)(?=^## \[|\Z)", text, re.MULTILINE | re.DOTALL)
    if not chapter or not chapter.group(1).strip():
        fail(f"CHANGELOG.md has no notes for {version}")
    return chapter.group(1).strip()


def version_ids(minecraft):
    """CurseForge wants numbers. The same name can exist more than once (Bukkit has its own 1.20.1): only the right family counts."""
    headers = {"X-Api-Token": TOKEN}
    families = json.loads(request(f"{CURSEFORGE}/game/version-types", headers))
    versions = json.loads(request(f"{CURSEFORGE}/game/versions", headers))
    wanted = (("minecraft", minecraft), ("modloader", "Forge"), ("java", "Java 17"), ("environment", "Client"), ("environment", "Server"))
    found = []
    for family, name in wanted:
        types = {entry["id"] for entry in families if entry["slug"].startswith(family)}
        matches = [entry["id"] for entry in versions if entry["gameVersionTypeID"] in types and entry["name"].lower() == name.lower()]
        if len(matches) != 1:
            fail(f"CurseForge has {len(matches)} entries for {name} in {family}: expected one")
        found.append(matches[0])
        print(f"  {name}: {matches[0]}")
    return found


def upload(metadata, name, content):
    boundary = "skafander-" + secrets.token_hex(16)
    parts = (
        f'--{boundary}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n'.encode(),
        json.dumps(metadata).encode("utf-8"),
        f'\r\n--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="{name}"\r\n'
        "Content-Type: application/java-archive\r\n\r\n".encode(),
        content,
        f"\r\n--{boundary}--\r\n".encode(),
    )
    headers = {"X-Api-Token": TOKEN, "Content-Type": f"multipart/form-data; boundary={boundary}"}
    return json.loads(request(f"{CURSEFORGE}/projects/{PROJECT}/upload-file", headers, b"".join(parts), timeout=600))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("tag")
    parser.add_argument("--check", action="store_true")
    options = parser.parse_args()

    missing = [name for name, value in (("secret CURSEFORGE_TOKEN", TOKEN), ("variable CURSEFORGE_PROJECT_ID", PROJECT)) if not value]
    if missing:
        message = "Not on CurseForge yet: add the " + " and the ".join(missing) + " in Settings, Secrets and variables, Actions"
        if options.check:
            fail(message)
        print(f"::notice::{message}")
        return
    if not PROJECT.isdigit():
        fail("CURSEFORGE_PROJECT_ID must be the number shown on the project page")

    release, asset = find_jar(options.tag)
    found = JAR_NAME.fullmatch(asset["name"])
    version = found["version"]
    if options.tag != f"v{version}":
        fail(f"The release is {options.tag} but its file is {asset['name']}")
    changelog = notes(version)
    print(f"{asset['name']}, {asset['size'] / 1e6:.1f} MB")
    metadata = {
        "changelog": changelog,
        "changelogType": "markdown",
        "displayName": f"Skafander {version}",
        "gameVersions": version_ids(found["minecraft"]),
        # CurseForge shows a project in its app only once it has a file marked as a release
        "releaseType": "beta" if release["prerelease"] else "release",
        "relations": {"projects": [{"slug": slug, "type": "requiredDependency"} for slug in REQUIRED]},
    }
    if options.check:
        print(json.dumps(metadata, indent=2))
        print("::notice::The token works and everything is in place. Nothing was uploaded.")
        return

    content = request(asset["url"], github_headers("application/octet-stream"), timeout=600)
    if len(content) != asset["size"]:
        fail(f"{asset['name']} came down as {len(content)} bytes instead of {asset['size']}")
    answer = upload(metadata, asset["name"], content)
    print(f"::notice::Skafander {version} is on CurseForge, file {answer['id']}. A moderator looks at it before it goes public.")


if __name__ == "__main__":
    main()
