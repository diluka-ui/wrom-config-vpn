# WROM-CONFIG-VPN

V2Ray config sharing site (HTML, CSS, JS).

- Configs: `script.js` file එකේ `CONFIGS` list එක edit කරන්න. දැනට තියෙන්නේ උදාහරණ.
- GitHub Pages: Settings > Pages > Deploy from a branch > main > / (root).

## Admin panel

`worker.js` එක Cloudflare Worker එක (site + API + `/admin`). KV binding `FILES` සහ secret `ADMIN_PASSWORD` ඕන. Password එක repo එකට දාන්න එපා.
