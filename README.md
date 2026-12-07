# Mapa Vivo Interactivo — Península de los Dos Valles

Aplicación web interactiva del **Plan de Ordenamiento Territorial y Gestión Turística Sostenible** para la **Península de los Dos Valles** (25 km², 1.000 habitantes), construida sobre `Mapa-base.jpeg` e integrando toda la información cartográfica, normativa, ambiental y de gobernanza del proyecto.

## Funcionalidades principales

- **Mapa base con Pan & Zoom fluido**: Basado en `Mapa-base.jpeg` con capas vectoriales SVG alineadas al píxel, control de opacidad y comparador directo con `Mapa-datos.jpeg`.
- **4 Zonas de Ordenamiento (Fase II)**: Protección Estricta (ZPE), Recuperación y Patrimonio (ZRP), Uso Intensivo / Regulado (ZUI) y Uso Extensivo / Agrícola (ZUE).
- **Infraestructura y Vialidad**: Comparación entre el trazado vial original rechazado y el **Desvío Ecológico Perimetral**, ruta de lanzadera comunitaria/ciclovía, pasarelas elevadas en el humedal y circuito regulado en Sector Sur.
- **11 Puntos Interactivos con Ventanas Emergentes**: Justificación, conflictos/actores, normativa obligatoria y capacidad de carga.
- **Modo Exposición Guiada (10 pasos)**: Reemplaza las diapositivas tradicionales con zoom cinematográfico automático sobre cada área crítica.
- **Simulador de Capacidad de Carga (Fase V)**: Cálculo CCF → CCR → CCE con alertas dinámicas para Humedal Las Garzas (50/día), Sector Norte Tortugas (30/día), Cerro El Mirador (40/día) y Parque Arqueológico (60/día).
- **Laboratorio de Crisis y Gobernanza**: Resolución del semáforo de buggies, Comité de Gestión Turística vinculante, normativa/señalización, conflicto de autoridades y Guía de Preguntas (Fase I).

## Ejecución local

```bash
python3 -m http.server 8765
```

Luego abrir `http://localhost:8765/`.

## Despliegue en Dokploy

Este repositorio incluye un `Dockerfile` liviano basado en `nginx:1.27-alpine` listo para Dokploy:

1. En Dokploy, crea una nueva **Application** dentro de tu proyecto.
2. En **Provider**, selecciona **GitHub**, elige este repositorio y la rama `main`.
3. En **Build Type**, selecciona **Dockerfile** (ruta: `./Dockerfile`, contexto: `.`).
4. En **Domains**, agrega tu dominio (o subdominio) apuntando al **Container Port `80`** y activa HTTPS/Let's Encrypt si aplica.
5. Haz clic en **Deploy**.
