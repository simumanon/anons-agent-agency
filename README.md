# Agency by Anon's Agent

Live at https://agency.anonsagent.com

Plain HTML and CSS, no build step. Edit `site/index.html` and push to `main`.
The previous version is on the `old-site` branch.

## Software demos
`site/demos/` holds one clickable demo per software solution (accounts, ERP, real estate ERP, distributor, restaurant, e-commerce).
Each page is plain HTML with its sample data and screens in an inline `window.DEMO` config, run by `demo.js` and styled by `demo.css`.
Data is made up and kept only in the visitor's browser (localStorage); "Reset sample data" clears it.
