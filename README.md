# bloom. — The Art of Flowers

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=flat-square&logo=greensock)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)
![Streamlit](https://img.shields.io/badge/Streamlit-1.38+-FF4B4B?style=flat-square&logo=streamlit)

> **Let your feelings bloom.**
> An interactive 6-universe luxury floral atelier campaign built with React, TypeScript, Tailwind CSS, GSAP (`Draggable` & `ScrollTrigger`), Lenis smooth scrolling, and a self-contained Streamlit static-serving host.

---

## Preview Gallery

### Hero Universe — Streamlit Live View
![bloom. Streamlit Hero](screenshots/streamlit-hero.png)

| Blush Romance Universe | Six Flowers Showcase |
| :---: | :---: |
| ![Peony Dreams Universe](screenshots/world-showcase.png) | ![Six Flowers Editorial Section](screenshots/sections.png) |

---

## Six Floral Universes

| # | Bouquet | Headline | Starting Price |
| :--- | :--- | :--- | :--- |
| `01` | **Velvet Crimson Roses** | *Love in full bloom.* | `$125` |
| `02` | **Blush Garden Peonies** | *Softness in every petal.* | `$138` |
| `03` | **Sunlit Meadow Sunflowers** | *Send a little sunshine.* | `$98` |
| `04` | **Provence Twilight Lavender** | *Beauty in the quiet.* | `$112` |
| `05` | **Ivory Casablanca Lilies** | *Purity in every bloom.* | `$132` |
| `06` | **Coral Sunset Tulips** | *Every moment deserves flowers.* | `$118` |

Available sizing across the atelier edition: **Petite** (`12 stems`), **Signature** (`20 stems`), and **Grand** (`36 stems`).

---

## Highlights & Motion Choreography

- **Full-Screen Floral Hero (`HeroBloom.tsx`)**: Editorial serif typography paired with giant floating hand-tied bouquets, layered individual drifting petals (`PETAL_SCATTER_SLOTS`), pointer parallax, keyboard/arrow navigation, drag/swipe transitions (`GSAP Draggable`), and Auto-Reel cycling.
- **Six Flowers Panorama (`SixFlowersSection.tsx`)**: Interactive fanned editorial showcase linking directly back to each corresponding floral universe.
- **Atelier Collection & Petal Rain (`MoodCollectionSection.tsx`)**: Size selector (`Petite` / `Signature` / `Grand`), dynamic pricing, GSAP scroll-triggered card reveals, ambient petal rain, and macro parallax visuals.
- **Demo Shopping Bag (`BagDrawer.tsx`)**: Slide-over floral bag with quantity adjustments, removal, and clearly demo-only checkout state.
- **Zero-Node Streamlit Deployment (`streamlit_app.py`)**: Serves the prebuilt Vite bundle (`static/`) via Streamlit's `enableStaticServing = true`, running cleanly on both `localhost` and Streamlit Community Cloud.

---

## Repository Structure

```text
bloom-floristry/
├── .streamlit/
│   └── config.toml                  # Enables Streamlit static serving & headless mode
├── public/images/                   # Isolated bouquet & transparent petal assets
├── screenshots/                     # Verified Streamlit preview screenshots
├── src/
│   ├── components/
│   │   ├── BagDrawer.tsx            # Interactive bouquet demo bag drawer
│   │   ├── HeroBloom.tsx            # 6-universe GSAP floral stage & petal scatter
│   │   ├── MoodCollectionSection.tsx# Atelier edition cards, size picker & macro footer
│   │   ├── Navbar.tsx               # Light/dark ink adaptive navigation header
│   │   └── SixFlowersSection.tsx    # Six Flowers panoramic showcase
│   ├── data/bouquets.ts             # Bouquet metadata, palettes, sizes & petal layers
│   ├── App.tsx                      # Lenis smooth scroll + ScrollTrigger coordination
│   ├── index.css                    # Editorial typography & Tailwind CSS styles
│   └── main.tsx                     # React root entry point
├── static/                          # Prebuilt Vite production bundle served by Streamlit
├── index.html
├── package.json
├── requirements.txt                 # Python dependency (streamlit>=1.38.0)
├── streamlit_app.py                 # Full-bleed Streamlit iframe host (/app/static/index.html)
└── vite.config.ts                   # Configured with base: './' & static/ watcher ignore
```

---

## Quick Start

### 1. Run Locally on Streamlit
```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```
Then open `http://localhost:8501` in your browser.

### 2. Frontend Development & Rebuilding Assets (Optional)
If you edit files under `src/`, rebuild `static/` before committing:
```bash
npm install
npm run dev                        # Local Vite dev server
npm run build -- --outDir static   # Rebuild static/ bundle for Streamlit
```

---

## Private GitHub & Streamlit Community Cloud Deployment

1. Push to your **Private** GitHub repository (`PiyushVasaikar/bloom-floristry`):
   ```bash
   git push -u origin main
   ```
2. Sign in to [Streamlit Community Cloud](https://share.streamlit.io/) with GitHub (`PiyushVasaikar`).
3. Click **Create app** and configure:
   - **Repository**: `PiyushVasaikar/bloom-floristry`
   - **Branch**: `main`
   - **Main file path**: `streamlit_app.py`
4. Keep app visibility set to **Private / Restricted** in **Settings -> Sharing** while testing.
