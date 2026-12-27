---
---
window.WALL_ARQUIVOS = [{% for f in site.static_files %}{% if f.path contains '/fotos/' %}{{ f.path | jsonify }},{% endif %}{% endfor %}];
