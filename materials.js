---
---
/* GitHub fills this list in by itself from the assignments and study-guides folders. Do not edit it. */
window.MATERIALS = [
{% for f in site.static_files %}{% if f.path contains "/assignments/" or f.path contains "/study-guides/" %}{% unless f.name == "README.txt" %}{{ f.path | jsonify }},
{% endunless %}{% endif %}{% endfor %}];
