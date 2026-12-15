# bloom. — The Art of Flowers

Interactive 6-universe floral atelier powered by React, TypeScript, Tailwind CSS, GSAP, and Streamlit.

## Run Locally on Streamlit
```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## Rebuild Frontend Assets
```bash
npm install
npm run build -- --outDir static
```

## Deploy Privately to GitHub & Streamlit Community Cloud
1. Create a **Private** repository named `bloom-floristry` at https://github.com/new
2. Push this local repository:
   ```bash
   git remote add origin https://github.com/PiyushVasaikar/bloom-floristry.git
   git push -u origin main
   ```
3. In Streamlit Community Cloud (https://share.streamlit.io/), deploy `PiyushVasaikar/bloom-floristry` (`main` branch, main file `streamlit_app.py`) and keep app visibility **Private / Restricted** until testing is complete.
