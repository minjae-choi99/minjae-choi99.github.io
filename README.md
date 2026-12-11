# CHOI MINJAE — Scientific Computing Portfolio

A responsive portfolio and research blog with separate Home, About, Research, and Blog pages. It uses plain HTML, CSS, and JavaScript and requires no build step.

## Preview locally

Open `index.html` in a browser, or serve this directory with:

```powershell
python -m http.server 8000
```

Visit `http://localhost:8000/` for Home, `/about/` for the biography and contact information, `/research/` for the project overview, and `/blog/` for research notes. Each project links to a detail page. The Research methods link opens the explanations and PINNs demo.

## Korean and English

The header switches between English (default) and Korean without navigating away. The browser saves the selection in local storage for the next page or visit. To test persistence across pages, use the local HTTP server above.

Keep the English text in the HTML and add its Korean translation in `data-ko`. Use `{0}`, `{1}`, etc. for direct child elements in their original index order, placing them where they belong in the Korean sentence. Use `data-ko-label`, `data-ko-alt`, and `data-ko-content` for accessibility labels, image descriptions, and metadata. The interactive demo's changing labels are in `pinns-demo.js`.

## Publish with GitHub Pages

1. Push `index.html`, `about/`, `research/`, `blog/`, `styles.css`, both JavaScript files, the referenced images from `assets/`, `README.md`, and `.nojekyll` to the default branch of `minjae-choi99.github.io`.
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**, the default branch, and `/ (root)`.
3. After publication, check navigation between Home, About, Research, and Blog. Open a project and a post, check the citation links, and try the PINNs demo.

## Add a blog post

Create an `index.html` in a new folder under `blog/` using `blog/coarse-to-fine-pinns/index.html` as a starting point. Add a dated link and short summary to `blog/index.html`.

## Project sources

- MPU-PINNs draws on the [arXiv preprint](https://arxiv.org/html/2607.14665v1) and Minjae Choi’s master’s thesis, *A New Strategy for Physics-Informed Neural Networks (PINNs) via Multi-Level Structure* (Yonsei University, 2026). The thesis adds a Poisson benchmark with nonzero boundary values and the NTK loss-weighting study.
- The 3D Poisson formulation, nodal RMS convergence, and WSL2 timings are documented in the [FEM repository README](https://github.com/minjae-choi99/FEM_3D_Poisson/blob/828fa09c96c2b92ad4f2b228d26ba0890c2a4b6f/README.md).
- The inverse heat setup and single-seed results are documented in the [Thermal Digital Twin repository README](https://github.com/minjae-choi99/Physics-Informed-Thermal-Digital-Twin/blob/67aa88aae42b6f1936fc53bfe117a40b0eff8076/ReadMe.md).

## Visuals and data

The Research pages use local copies of the original figures.

- MPU-PINNs uses [Figure 1 from the preprint](https://arxiv.org/html/2607.14665v1#S3.F1) and Figure 5.1 from the master’s thesis.
- 3D Poisson FEM uses the [exact solution on the midplane](https://github.com/minjae-choi99/FEM_3D_Poisson/blob/828fa09c96c2b92ad4f2b228d26ba0890c2a4b6f/docs/solution_midplane.png) to introduce the problem. The [CPU convergence plot](https://github.com/minjae-choi99/FEM_3D_Poisson/blob/828fa09c96c2b92ad4f2b228d26ba0890c2a4b6f/Results/convergence_cpu.png) and [GPU convergence plot](https://github.com/minjae-choi99/FEM_3D_Poisson/blob/828fa09c96c2b92ad4f2b228d26ba0890c2a4b6f/Results/convergence_gpu.png) show the measured nodal RMS errors.
- Thermal Digital Twin uses the repository’s [temperature comparison at 20 seconds](https://github.com/minjae-choi99/Physics-Informed-Thermal-Digital-Twin/blob/67aa88aae42b6f1936fc53bfe117a40b0eff8076/docs/assets/2026-11-03-thermal-inverse-t20.png), [analytical benchmark](https://github.com/minjae-choi99/Physics-Informed-Thermal-Digital-Twin/blob/67aa88aae42b6f1936fc53bfe117a40b0eff8076/docs/assets/2026-11-03-benchmark-inverse-t1.png), and [diffusivity history](https://github.com/minjae-choi99/Physics-Informed-Thermal-Digital-Twin/blob/67aa88aae42b6f1936fc53bfe117a40b0eff8076/docs/assets/2026-11-03-thermal-inverse-alpha.png).

The PINNs Epoch–Loss graph is a deterministic illustrative curve generated in `pinns-demo.js`; it is **not measured experimental data**. The page labels it accordingly. Playback and the slider share one epoch state. Reduced-motion users can use the manual slider without playback.

## Files

- `index.html` — landing page and redirects for the original section links.
- `about/index.html` — biography, education, publication, and contact.
- `research/index.html` — project overview and links to detail pages.
- `research/mpu-pinns/`, `research/3d-poisson-fem/`, and `research/thermal-digital-twin/` — project descriptions, figures, and results.
- `research/methods/` — introductions to PINNs, multigrid, and FEM, plus the PINNs demo.
- `styles.css` — responsive layout and scroll transitions.
- `main.js` — navigation, reveal transitions, hero motion, and scroll progress.
- `pinns-demo.js` — illustrative PINNs chart and controls.
- `assets/` — local research figures.
