# ELITE Motion Studio

- Preserve `materiais/`, the Git remote and all user edits. Never regenerate products, people or logos.
- Use the installed official Remotion skills in `.agents/skills/` for composition changes.
- All media and fonts must be local. Use `staticFile()` and frame-based animation.
- Main composition: `Elite53Anos`, 1080 x 1920, 30 fps, 1140 frames.
- Keep essential copy between x=90..900 and y=200..1570. Background photos may bleed.
- Source tracing is in `docs/asset-manifest.json`; verify product-specific attributes against its catalog page.
- Preserve the official logo's aspect ratio and alpha. Only crop transparent margins.
- Original v2 audio reuse was explicitly authorized by the user for V4; see docs/V4.md. Other audio still requires authorization.
- Run `npm run lint`, render representative frames, inspect the images, then render preview and final.
- Use `.venv/Scripts/python.exe` on Windows: the default PATH Python may be MSYS without pip.
- Read/write text as UTF-8 explicitly. PowerShell 5's default encoding can corrupt Portuguese text.
- `out/`, `.tools/`, `.venv/` and intermediate extractions are ignored. Final MP4 and used assets use Git LFS.
- Do not push until the user has reviewed the final video and authorized publishing.
