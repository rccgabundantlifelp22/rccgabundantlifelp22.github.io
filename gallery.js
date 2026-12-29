---
---
window.HIGHLIGHTS=[{% for f in site.static_files %}{% if f.path contains "/highlights/" %}{{ f.path | remove_first: "/" | jsonify }},{% endif %}{% endfor %}];
window.SUNDAY=[{% for f in site.static_files %}{% if f.path contains "/sunday/" %}{{ f.path | remove_first: "/" | jsonify }},{% endif %}{% endfor %}];
