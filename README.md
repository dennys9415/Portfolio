# Dennys Cedeño — Portfolio (v2)

Rediseño del portafolio personal con estética **terminal / code** (Next.js 14 + Tailwind), para revisar localmente en Docker antes de subirlo.

## Correr localmente

```bash
cd dennys-portfolio
docker compose up --build
```

Abre **http://localhost:3100**. Hot-reload activo (el código está montado como volumen).

Detener: `docker compose down`

## Estructura

```
app/            layout, estilos globales (tema terminal), favicon, página
components/      TerminalNav, Hero (typing), About, Skills, Experience,
                 Projects, Certifications, Contact, Footer, SectionHeader
```

## Notas

- Estilo terminal: monospace, verde terminal, ventana tipo consola, prompt y cursor.
- Contenido de experiencia/proyectos parcialmente de ejemplo — reemplázalo por lo real.
- Es un mockup de una sola página (scroll); las páginas de detalle de proyectos se agregan después si se quiere.
