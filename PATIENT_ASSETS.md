# HOST ZERO 0.4.0.2 — asset provenance

The original HOST ZERO simulator and its scientific model remain unchanged. The new opening portrait is a fitted, animated 3D bust based on MakeHuman's general-purpose CC0 assets. It is not a model from Open Wide! Dental Clinic.

- Base mesh and Asian female child/young and expression targets: https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data
- Core texture and proxy assets: https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip (skin, ponytail, eyebrow, eyeballs, teeth, tongue, casual shirt).
- MakeHuman asset license: https://static.makehumancommunity.org/about/license.html (CC0).
- MakeHuman core asset authors: Data Collection AB, Joel Palmius, Jonas Hauquier and original contributors including Manuel Bastioni (see individual source headers).
- Renderer: Three.js r170 (MIT), and new HOST ZERO-specific integration.
- Meshes were fitted to mixed child/young morphs, cropped to a clothed bust, and compressed for the browser. The existing facial-opening pose timeline controls the mesh morph and camera transition toward the patient's lower right first molar. The legacy SVG portrait is removed. Failed WebGL initialization offers direct access to the unchanged scientific simulation, without displaying a substitute portrait. Both arches are original procedural mixed-dentition meshes with FDI identities; R46 has five modeled cusps and the camera targets its actual mesh. The face and dentition share a common scene and the lower arch pivots with opening.
- The model is illustrative, not a patient scan or a clinically validated dental anatomy model. The simulation continues to model only R46. No calculus removal, treatment modes, or scientific parameters have been added or changed.

## 0.4.0.3
- The original clinical room geometry, volumetric R46 cutaway and bacterium meshes are constructed at runtime in Three.js. The cut surface uses the existing biological tissue depiction as an evolving texture; microorganism positions are read directly from the existing simulation. Other regional/systemic diagrams remain schematic, and the current hard-tissue silhouette masks the rear shell so visible losses are not obscured. These are educational graphics, not clinically validated 3D scans.
- Music is newly synthesized by additive string/hammer synthesis with stereo ambience, not sampled or imported from recordings. The arrangements use opening passages of public-domain compositions and old scores:
  - Beethoven, Für Elise, WoO 59: Breitkopf & Härtel, Beethoven's Werke, B.298, 1888, pp.354–356. https://imslp.org/wiki/F%C3%BCr_Elise,_WoO_59_(Beethoven,_Ludwig_van)
  - Mozart, Rondo alla Turca, K.331: Mozart's Werke, Serie XX, Breitkopf & Härtel, 1878, p.126. https://imslp.org/wiki/Piano_Sonata_No.11_in_A_major,_K.331/300i_(Mozart,_Wolfgang_Amadeus)
  - Bach, Prelude BWV 846: Franz Kroll, Bach-Gesellschaft Ausgabe, Band 14, 1866, pp.1–5. https://imslp.org/wiki/Prelude_and_Fugue_in_C_major,_BWV_846_(Bach,_Johann_Sebastian)
  - These are short game-loop arrangements, not claims of complete performances or identical editions. No protected recording is used.

## v0.4.0.4
Local CC0 recordings replace the synthesized background music. See [music/LICENSES.md](music/LICENSES.md). Cutaway and patient rendering use new lightweight cached passes; the educational biological model remains illustrative, not a clinical prediction.
