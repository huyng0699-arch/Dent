# R46 anatomy asset — release 0.4.0.5

**BodyParts3D, © 2008 Life Science Integrated Database Center / Database Center for Life Science (DBCLS), licensed under Creative Commons Attribution-ShareAlike 2.1 Japan.**

- Source: BodyParts3D FMA55705 (right mandibular first permanent molar), from the [BodyParts3D mirror](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D/blob/main/assets/BodyParts3D_data/stl/FMA55705.stl).
- [Original project](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/); [source asset license](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D/blob/main/LICENSE_content); [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/).
- Reference: Mitsuhashi N et al., *BodyParts3D: 3D structure database for anatomical concepts*, Nucleic Acids Research 37 (2009), D782–D785.
- Adaptations: orientation, light surface smoothing, half-section clipping, non-linear boundary registration to HOST ZERO's existing educational cross-section, texture coordinates, quantization; crown-only clipping and normalization for the opening patient. The adapted geometry in `r46-shell-0405.js` remains CC BY-SA 2.1 Japan. The license is for the geometry asset, not a change to the license of the surrounding game code.

The enamel, dentin, pulp, cementum, ligament, bone, vessels and lesions within the cutaway are original educational illustrations registered to the existing HOST ZERO coordinate system, not segmented histology or a patient's clinical reconstruction. The atlas is adult anatomy; it is adapted to the fictional mixed-dentition patient. The cutaway depicts one section through two roots (not the entire variable 3-D root canal system).

Original painted material textures: `r46-cutaway-0405.webp`, `bone-texture-0405.webp`, `gingiva-texture-0405.webp`. These are illustrative, not photographs. The original biological rules and gameplay state of v0.4.0.4 are preserved.
