# HOST ZERO 0.4.0.2 — asset provenance

The original HOST ZERO simulator and its scientific model remain unchanged. The new opening portrait is a fitted, animated 3D bust based on MakeHuman's general-purpose CC0 assets. It is not a model from Open Wide! Dental Clinic.

- Base mesh and Asian female child/young and expression targets: https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data
- Core texture and proxy assets: https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip (skin, ponytail, eyebrow, eyeballs, teeth, tongue, casual shirt).
- MakeHuman asset license: https://static.makehumancommunity.org/about/license.html (CC0).
- MakeHuman core asset authors: Data Collection AB, Joel Palmius, Jonas Hauquier and original contributors including Manuel Bastioni (see individual source headers).
- Renderer: Three.js r170 (MIT), and new HOST ZERO-specific integration.
- Meshes were fitted to mixed child/young morphs, cropped to a clothed bust, and compressed for the browser. The existing facial-opening pose timeline controls the mesh morph and camera transition toward the patient's lower right first molar. The legacy SVG portrait is removed. Failed WebGL initialization offers direct access to the unchanged scientific simulation, without displaying a substitute portrait. Both arches are original procedural mixed-dentition meshes with FDI identities; R46 has five modeled cusps and the camera targets its actual mesh. The face and dentition share a common scene and the lower arch pivots with opening.
- The model is illustrative, not a patient scan or a clinically validated dental anatomy model. The simulation continues to model only R46. No calculus removal, treatment modes, or scientific parameters have been added or changed.
