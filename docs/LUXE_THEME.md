# Luxe theme v2 (charcoal bevel cards + gold)

Roles live in `css/luxe-tokens.css` (loaded first); component styling lives in `css/luxe-theme.css` (loaded last).
Colours were sampled from three references: coffee packaging (light), LUXURY UI COLORS board (dark), Dark Mode card (bevel + warm glow).

* **Light**: grey canvas `#888685`; cards charcoal `#323131 -> #282726 -> #1F1E1D`; gold ladder `#F3E6D2 #E6D0AC #D7C8B0 #CBB48F #B39976 #927754 #755A3B #533E27`; silver `#C0BEBF`.
* **Dark**: canvas `#080808`; cards `#1C1C1E -> #171614 -> #100F0D`; edges `#3D3D3F`/`#57524E`/`#4D4037`; gold `#D9B78C #E6C29E #C9A268 #A07B45`; text `#FFFEFA #E9E8E5`.
* Cards: 1px charcoal edge + top highlight + bottom shade (`--lx-bevel`). Wells/inputs: inset (`--lx-inset`). Gold buttons: `--lx-btn` + `--lx-gold-bevel`.
* Text rules: on charcoal use `--lx-ink / -2 / -muted`; straight on the canvas use `--lx-canvas-ink*` (near-black in light, ivory in dark); on gold use `--lx-on-gold`.
* Inputs/textareas/selects are styled globally in `luxe-theme.css` section 5 (ink text, muted placeholder, gold focus ring, autofill fixed).
* Blog: `--bl-*` colour scopes in `css/blog.css` switch text colour between canvas and charcoal containers.
