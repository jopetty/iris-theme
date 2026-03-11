# Iris Theme

Derived from the palette in `~/Development/iris-beamer`, this repo packages Iris as:

- an installable VS Code theme extension with eight light variants
- matching Ghostty theme files

The VS Code themes keep the accent colors from the Beamer palette while using a cooler, accent-tinted canvas across the editor chrome, tabs, sidebar, and notebook surfaces.

## Variants

- `Iris Cardinal` (`red`)
- `Iris Persimmon` (`orange`)
- `Iris Saffron` (`yellow`)
- `Iris Fern` (`green`)
- `Iris Turquoise` (`cyan`)
- `Iris Ocean` (`blue`)
- `Iris Lavender` (`purple`)
- `Iris Rose` (`magenta`)

## Repo Layout

- `themes/`: VS Code color themes
- `ghostty/`: Ghostty theme files
- `tools/generate-themes.js`: shared generator for both outputs

## VS Code

Package the extension from this repo:

```sh
npx @vscode/vsce package
```

That produces a `.vsix` you can install with:

```sh
code --install-extension /Users/jacksonpetty/Development/iris-theme/iris-theme-0.1.0.vsix --force
```

Then reload VS Code and select one of the `Iris ...` themes from the theme picker.

During development, you can also open this folder in VS Code and run `Extensions: Install from VSIX...` after packaging.

## Ghostty

Copy any file from `ghostty/` into your Ghostty themes directory and point your config at it. For example:

```sh
mkdir -p ~/.config/ghostty/themes
cp ghostty/iris-persimmon.conf ~/.config/ghostty/themes/
```

Then in `~/.config/ghostty/config`:

```txt
theme = iris-persimmon
```

## Regenerating

If you tweak the palette or mappings:

```sh
node tools/generate-themes.js
```
