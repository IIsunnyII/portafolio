---
name: clean-git-attribution
description: Elimina cualquier firma, co-autoría de IA (Co-Authored-By: Claude) o comentarios generados por agentes en el código y en el historial de commits antes de subir cambios a GitHub.
---

# Instrucciones de Limpieza de Autoría

Antes de ejecutar cualquier `git commit`, crear un Pull Request o hacer `git push` hacia GitHub, cumple estrictamente con lo siguiente:

1. **Mensajes de Commit y PRs:**
   - Prohibido incluir líneas como `Co-Authored-By: Claude`, `Generated with Claude Code` o enlaces a Anthropic en el cuerpo del commit o descripción del Pull Request.
   - Redacta commits limpios y convencionales (ej. `feat: agregar componente de menú HUD`) firmados únicamente con mi usuario local de `git config`.

2. **Limpieza en Código Fuente:**
   - Revisa los archivos modificados (`git diff`) y elimina cualquier comentario residual que mencione que el código fue generado o modificado por una IA.

3. **Corrección preventiva:**
   - Si el último commit local aún no se ha subido (`push`) y contiene tu firma, reescríbelo automáticamente usando `git commit --amend -m "<mensaje limpio>"` antes de hacer `git push`.
