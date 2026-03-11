# Iris Theme

Derived from the palette in `~/Development/iris-beamer`, this repo packages Iris as:

- an installable VS Code theme extension with eight light variants
- eight matching dark variants
- matching Ghostty theme files for both light and dark mode

## Variants

- `Iris Cardinal` / `Iris Cardinal Dark` (`red`)
- `Iris Persimmon` / `Iris Persimmon Dark` (`orange`)
- `Iris Saffron` / `Iris Saffron Dark` (`yellow`)
- `Iris Fern` / `Iris Fern Dark` (`green`)
- `Iris Turquoise` / `Iris Turquoise Dark` (`cyan`)
- `Iris Ocean` / `Iris Ocean Dark` (`blue`)
- `Iris Lavender` / `Iris Lavender Dark` (`purple`)
- `Iris Rose` / `Iris Rose Dark` (`magenta`)

## Repo Layout

- `themes/`: VS Code color themes
- `ghostty/`: Ghostty theme files
- `tools/generate-themes.js`: shared generator for both outputs

## VS Code

From this repo:

```sh
npm install
npx @vscode/vsce package
```

Or use the helper:

```sh
./scripts/install-vscode.sh
```

That produces a `.vsix` you can install with:

```sh
code --install-extension iris-theme-0.1.0.vsix
```

During development, you can also open this folder in VS Code and run the `Extensions: Install from VSIX...` command after packaging.

## Ghostty

Copy any file from `ghostty/` into your Ghostty themes directory and point your config at it. For example:

```sh
mkdir -p ~/.config/ghostty/themes
cp ghostty/* ~/.config/ghostty/themes/
```

Or use the helper:

```sh
./scripts/install-ghostty.sh
```

Then in `~/.config/ghostty/config`:

```txt
theme = iris-persimmon
```

Or for the dark variant:

```txt
theme = iris-persimmon-dark
```

Or to switch automatically with system light/dark mode:

```txt
theme = light:iris-persimmon,dark:iris-persimmon-dark
```

## Regenerating

If you tweak the palette or mappings:

```sh
node tools/generate-themes.js
```

## TODO

- Tune token contrast and accent balance in the dark themes, especially for comments, keywords, function names, and semantic token coverage.
- Refine VS Code surface hierarchy for notebooks and workbench chrome, including inactive tabs, sticky headers, cell toolbars, panels, and peek views.
- Improve Ghostty palette tuning for both light and dark variants, especially ANSI balance, cursor visibility, and selection contrast.
- Add screenshots and preview assets for all theme variants.
- Add a more polished release workflow for regenerating themes, packaging the VS Code extension, and installing Ghostty themes.
- Formalize the palette model further so each variant has explicit surface, hover, active, border, and muted-text roles instead of relying on a smaller set of derived values.
