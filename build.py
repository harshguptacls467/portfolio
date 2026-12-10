from pathlib import Path
from PIL import Image
from datetime import datetime
import subprocess
import shutil
import re

# =========================================
# PROJECT CONFIGURATION
# =========================================

ROOT = Path(__file__).resolve().parent

DIST = ROOT / "dist"
STAGING = ROOT / "dist-temp"

INDEX = ROOT / "index.html"

if not INDEX.is_file():
    raise SystemExit("index.html not found.")

if not (ROOT / "node_modules/esbuild").exists():
    raise SystemExit(
        "Run: npm install --save-dev esbuild"
    )

html = INDEX.read_text(encoding="utf-8")


# =========================================
# 01 — DETECT SOURCE FILES
# =========================================

css_pattern = (
    r'<link\b[^>]*href="(css/[^"]+\.css)"[^>]*>'
)

js_pattern = (
    r'<script\s+src="(js/[^"]+\.js)"'
    r'\s*>\s*</script>'
)

css_files = re.findall(css_pattern, html)

js_files = re.findall(js_pattern, html)

if not css_files or not js_files:
    raise SystemExit("Source files not detected.")

for file in css_files + js_files:

    if not (ROOT / file).is_file():
        raise SystemExit(f"Missing source: {file}")

print(f"CSS files detected: {len(css_files)}")
print(f"JS files detected: {len(js_files)}")


# =========================================
# 02 — RESPONSIVE GRAPHIC IMAGES
# =========================================

image_count = 0


def responsive_image(match):

    global image_count

    tag = match.group(0)

    source = re.search(
        r'\bsrc="([^"]+)"',
        tag
    )

    if not source:
        return tag

    src = source.group(1)

    if not src.startswith(
        "assets/images/graphics/"
    ):
        return tag

    original = ROOT / src

    if not original.is_file():
        raise SystemExit(f"Missing image: {src}")

    candidates = {}

    for size in [480, 800]:

        variant = original.with_name(
            f"{original.stem}-{size}.webp"
        )

        if not variant.is_file():
            raise SystemExit(
                f"Missing responsive image: {variant.name}"
            )

        with Image.open(variant) as image:

            width = image.width

        candidates[width] = (
            variant.relative_to(ROOT).as_posix()
        )

    srcset = ", ".join(
        f"{path} {width}w"
        for width, path in sorted(
            candidates.items()
        )
    )

    sizes = (
        "(max-width: 767px) "
        "clamp(110px, 40vw, 220px), "
        "clamp(170px, 22vw, 310px)"
    )

    tag = re.sub(
        r'\s+(srcset|sizes|data-full-src|fetchpriority)'
        r'="[^"]*"',
        "",
        tag
    )

    attributes = (
        f' data-full-src="{src}"'
        f' srcset="{srcset}"'
        f' sizes="{sizes}"'
        ' fetchpriority="low"'
    )

    tag = re.sub(
        r'\s*(/?>)$',
        lambda m: attributes + m.group(1),
        tag
    )

    image_count += 1

    print(f"RESPONSIVE: {original.name}")

    return tag


html = re.sub(
    r"<img\b[^>]*>",
    responsive_image,
    html
)


# =========================================
# 03 — LIGHTBOX FULL-RESOLUTION SUPPORT
# =========================================

def patch_lightbox(content):

    old = (
        "element.src = "
        "image.currentSrc || image.src;"
    )

    if content.count(old) != 1:
        raise SystemExit(
            "Lightbox source changed. Review required."
        )

    new = """
        element.src = image.currentSrc || image.src;

        element.dataset.fullSrc =
            image.dataset.fullSrc || image.src;
    """

    content = content.replace(old, new)

    helper = """
    function upgradePreview(element) {

        if (!element || !element.dataset.fullSrc) return;

        const full = new Image();

        full.onload = async () => {

            try {
                await full.decode();
            } catch (error) {
                // Keep existing preview if decoding fails.
                return;
            }

            if (
                element.isConnected &&
                element === preview &&
                status === "open"
            ) {
                element.src = full.src;
            }

        };

        full.src = element.dataset.fullSrc;

    }

    """

    marker = "function createPreview(image) {"

    if content.count(marker) != 1:
        raise SystemExit("Lightbox function not found.")

    content = content.replace(
        marker,
        helper + marker,
        1
    )

    # Upgrade after opening and project switching.
    # Preserve animation timing and geometry.

    for function_name in [
        "finishOpening",
        "finishSwitching"
    ]:

        pattern = (
            r"(function\s+" + function_name +
            r"\s*\(\)\s*\{[\s\S]*?"
            r'status\s*=\s*"open";)'
        )

        content, count = re.subn(
            pattern,
            lambda m: (
                m.group(1) +
                "\nupgradePreview(preview);"
            ),
            content,
            count=1
        )

        if count != 1:
            raise SystemExit(
                f"Missing lightbox state: {function_name}"
            )

    # Reduced-motion opening branch

    content, count = re.subn(
        r'(status\s*=\s*"open";)'
        r'(\s*return;)',
        lambda m: (
            m.group(1) +
            "\nupgradePreview(preview);" +
            m.group(2)
        ),
        content,
        count=1
    )

    return content


# =========================================
# 04 — MINIFICATION ENGINE
# =========================================

def minify(content, loader):

    node_code = """
    const esbuild = require('esbuild');
    const fs = require('fs');

    const source = fs.readFileSync(0, 'utf8');

    const result = esbuild.transformSync(source, {
        loader: process.argv[1],
        minifyWhitespace: true,
        minifyIdentifiers: false,
        minifySyntax: false,
        legalComments: 'inline',
        charset: 'utf8',
        target: 'esnext'
    });

    process.stdout.write(result.code);
    """

    result = subprocess.run(
        ["node", "-e", node_code, loader],
        input=content,
        capture_output=True,
        text=True,
        encoding="utf-8",
        cwd=ROOT
    )

    if result.returncode != 0:

        print(result.stderr)

        raise SystemExit("Minification failed.")

    return result.stdout


# =========================================
# 05 — CREATE PRODUCTION FOLDER
# =========================================

if STAGING.exists():
    raise SystemExit(
        "dist-temp already exists. "
        "Review and rename it before rebuilding."
    )

STAGING.mkdir()

(STAGING / "css").mkdir()

(STAGING / "js").mkdir()


# =========================================
# 06 — CSS BUNDLE
# =========================================

css_content = "\n\n".join(
    (ROOT / file).read_text(
        encoding="utf-8"
    )
    for file in css_files
)

css_minified = minify(
    css_content,
    "css"
)

css_output = (
    STAGING / "css/portfolio.min.css"
)

css_output.write_text(
    css_minified,
    encoding="utf-8"
)

print("CSS bundle created.")


# =========================================
# 07 — JAVASCRIPT BUNDLE
# =========================================

js_parts = []

for file in js_files:

    content = (
        ROOT / file
    ).read_text(
        encoding="utf-8"
    )

    if file == "js/lightbox.js":

        content = patch_lightbox(content)

    js_parts.append(content)

js_content = "\n;\n".join(js_parts)

js_minified = minify(
    js_content,
    "js"
)

js_output = (
    STAGING / "js/portfolio.min.js"
)

js_output.write_text(
    js_minified,
    encoding="utf-8"
)

print("JavaScript bundle created.")


# =========================================
# 08 — UPDATE PRODUCTION HTML
# =========================================

first_css = True


def replace_css(match):

    global first_css

    if first_css:

        first_css = False

        return (
            '<link rel="stylesheet" '
            'href="css/portfolio.min.css">'
        )

    return ""


html = re.sub(
    css_pattern,
    replace_css,
    html
)

first_js = True


def replace_js(match):

    global first_js

    if first_js:

        first_js = False

        return (
            '<script src="js/portfolio.min.js">'
            '</script>'
        )

    return ""


html = re.sub(
    js_pattern,
    replace_js,
    html
)

(STAGING / "index.html").write_text(
    html,
    encoding="utf-8"
)


# =========================================
# 09 — COPY PRODUCTION ASSETS
# =========================================

shutil.copytree(
    ROOT / "assets",
    STAGING / "assets"
)

for filename in [
    "robots.txt",
    "sitemap.xml",
    "favicon.ico",
    "favicon.svg"
]:

    source = ROOT / filename

    if source.is_file():

        shutil.copy2(
            source,
            STAGING / filename
        )


# =========================================
# 10 — FINALIZE BUILD
# =========================================

if DIST.exists():

    backup = ROOT.parent / (
        "portfolio-dist-backup-" +
        datetime.now().strftime(
            "%Y%m%d-%H%M%S-%f"
        )
    )

    shutil.copytree(DIST, backup)

    print(f"Previous build backup: {backup}")

# Copy production files instead of renaming

shutil.copytree(
    STAGING,
    DIST,
    dirs_exist_ok=True
)

print("Production files copied successfully.")

# Clean temporary build folder

try:

    shutil.rmtree(STAGING)

except OSError:

    print("Temporary folder cleanup pending.")
# =========================================
# 11 — BUILD REPORT
# =========================================

css_before = sum(
    (ROOT / file).stat().st_size
    for file in css_files
)

js_before = sum(
    (ROOT / file).stat().st_size
    for file in js_files
)

css_after = (
    DIST / "css/portfolio.min.css"
).stat().st_size

js_after = (
    DIST / "js/portfolio.min.js"
).stat().st_size

total_size = sum(
    file.stat().st_size
    for file in DIST.rglob("*")
    if file.is_file()
)

print("\n" + "=" * 55)

print("PRODUCTION BUILD COMPLETE")

print(
    f"CSS: {css_before / 1024:.2f} KB "
    f"-> {css_after / 1024:.2f} KB"
)

print(
    f"JS: {js_before / 1024:.2f} KB "
    f"-> {js_after / 1024:.2f} KB"
)

print(f"Responsive images: {image_count}")

print(
    f"Total production size: "
    f"{total_size / 1048576:.2f} MB"
)

print(f"Output: {DIST}")

print("=" * 55)