# Demo image credits

These are REFERENCE photographs — **not food cooked by El Fogón de Don Nino**.
They exist so the layout can be reviewed with real photography instead of hatched
placeholders. Set `DEMO_MEDIA = false` in `src/config/media.ts` and delete this
folder before publishing.

No photograph here shows a recognisable person presented as anyone who works at
the restaurant, and none carries a third-party brand in frame. One candidate was
rejected on that second ground: a hand salting meat with a salt manufacturer's
jar in the centre of the shot.

All files come from Wikimedia Commons. Licences requiring attribution are
credited on the page itself, beside each image.

| File | Source | Author | Licence |
|---|---|---|---|
| `hero-brasas.jpg` | [Asadito.jpg](https://commons.wikimedia.org/wiki/File:Asadito.jpg) | Gdiaz | CC BY-SA 3.0 |
| `asado.jpg` | [Corte de asado de costilla y chorizo argentino.jpg](https://commons.wikimedia.org/wiki/File:Corte_de_asado_de_costilla_y_chorizo_argentino.jpg) | Horacio Cambeiro | CC BY-SA 4.0 |
| `provoleta.jpg` | [Provoleta argentina.jpg](https://commons.wikimedia.org/wiki/File:Provoleta_argentina.jpg) | Horacio Cambeiro | CC BY-SA 4.0 |
| `chorizo.jpg` | [Chorizo a la parrilla de Argentina.jpg](https://commons.wikimedia.org/wiki/File:Chorizo_a_la_parrilla_de_Argentina.jpg) | Horacio Cambeiro | CC BY 3.0 |
| `milanesa.jpg` | [Milanesa napolitana (1).jpg](https://commons.wikimedia.org/wiki/File:Milanesa_napolitana_(1).jpg) | deramaenrama | CC BY 2.0 |
| `flan.jpg` | [Flan casero con dulce de leche.JPG](https://commons.wikimedia.org/wiki/File:Flan_casero_con_dulce_de_leche.JPG) | Ganímedes | CC BY-SA 4.0 |
| `parrilla.jpg` | [Asado argentino a la parrilla con chorizos y achuras.jpg](https://commons.wikimedia.org/wiki/File:Asado_argentino_a_la_parrilla_con_chorizos_y_achuras.jpg) | Aleposta | CC BY-SA 4.0 |
| `salon.jpg` | [Parrillada argentina.jpg](https://commons.wikimedia.org/wiki/File:Parrillada_argentina.jpg) | Eduardo P | CC BY-SA 3.0 |

## `menu/` — thumbnails for the menu rows

Rendered at 80–112 px, so these are stored at 400 px wide (quality 78) instead of
reusing the 1400 px originals: at menu size the difference is invisible and the
originals would have cost roughly 2 MB on a page whose audience is entirely mobile.

Five of them are re-encodes of the files above. The other eight exist **only** at
this size — no full-resolution copy was downloaded, because nothing renders one.

| File | Source | Author | Licence |
|---|---|---|---|
| `menu/asado.jpg` | re-encode of `asado.jpg` | Horacio Cambeiro | CC BY-SA 4.0 |
| `menu/chorizo.jpg` | re-encode of `chorizo.jpg` | Horacio Cambeiro | CC BY 3.0 |
| `menu/provoleta.jpg` | re-encode of `provoleta.jpg` | Horacio Cambeiro | CC BY-SA 4.0 |
| `menu/milanesa-napolitana.jpg` | re-encode of `milanesa.jpg` | deramaenrama | CC BY 2.0 |
| `menu/flan.jpg` | re-encode of `flan.jpg` | Ganímedes | CC BY-SA 4.0 |
| `menu/morcilla.jpg` | [Parrilla de Chorizo y Morcilla en Maturín.jpg](https://commons.wikimedia.org/wiki/File:Parrilla_de_Chorizo_y_Morcilla_en_Matur%C3%ADn.jpg) | Cesar Pérez | CC BY-SA 4.0 |
| `menu/milanesa-comun.jpg` | [Milanesa frita al estilo argentino con guarnición de papas fritas.jpg](https://commons.wikimedia.org/wiki/File:Milanesa_frita_al_estilo_argentino_con_guarnici%C3%B3n_de_papas_fritas.jpg) | Horacio Cambeiro | CC BY-SA 3.0 |
| `menu/milanesa-caballo.jpg` | [Milanesa a caballo con queso y papas fritas, gastronomía tradicional argentina.jpg](https://commons.wikimedia.org/wiki/File:Milanesa_a_caballo_con_queso_y_papas_fritas,_gastronom%C3%ADa_tradicional_argentina.jpg) | Horacio Cambeiro | CC BY 4.0 |
| `menu/ravioles.jpg` | [Ravioles de verdura con salsa de carne.jpg](https://commons.wikimedia.org/wiki/File:Ravioles_de_verdura_con_salsa_de_carne.jpg) | Horacio Cambeiro | CC BY-SA 3.0 |
| `menu/tallarines.jpg` | [Tallarines argentinos con salsa de carne, tomate y cebollas y queso rallado.jpg](https://commons.wikimedia.org/wiki/File:Tallarines_argentinos_con_salsa_de_carne,_tomate_y_cebollas_y_queso_rallado.jpg) | Horacio Cambeiro | CC BY-SA 4.0 |
| `menu/noquis.jpg` | [Plato de ñoquis argentinos con salsa de carne y queso rallado.jpg](https://commons.wikimedia.org/wiki/File:Plato_de_%C3%B1oquis_argentinos_con_salsa_de_carne_y_queso_rallado.jpg) | Horacio Cambeiro | CC BY-SA 4.0 |
| `menu/ensalada-mixta.jpg` | [Ensalada simple de lechuga, cebolla y tomate (España).jpg](https://commons.wikimedia.org/wiki/File:Ensalada_simple_de_lechuga,_cebolla_y_tomate_(Espa%C3%B1a).jpg) | Juan Emilio Prades Bel | CC BY-SA 4.0 |
| `menu/ensalada-rusa.jpg` | [Primer plano de los ingredientes de una ensalada rusa argentina.jpg](https://commons.wikimedia.org/wiki/File:Primer_plano_de_los_ingredientes_de_una_ensalada_rusa_argentina.jpg) | Horacio Cambeiro | CC BY-SA 3.0 |

Rejected candidates, recorded so nobody re-adds them:

- *"Detalle de ravioles argentinos … elaborados con pasta fresca marca Deviano"* — names
  a commercial brand. A competitor's packaging has no business on this page.
- *"Asado-la-plata-parrilla-don-mario.jpg"* — a wine bottle with a legible brand label
  fills the background.

Four dishes on the card carry **no** thumbnail because no honest photograph exists:
Vacío, Ensalada criolla, Queso y dulce and Ensalada de fruta.

---

All files in this folder were downscaled and re-encoded as JPEG: 1400 px at quality 80
(1800 px for the hero backdrop), 400 px at quality 78 for `menu/`.
