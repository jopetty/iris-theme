# Iris Theme

Derived from the palette in `~/Development/iris-beamer`, this repo packages Iris as:

- an installable VS Code theme extension with eight light variants
- matching Ghostty theme files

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

From this repo:

```sh
npm install
npx @vscode/vsce package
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
cp ghostty/iris-persimmon ~/.config/ghostty/themes/
```

Then in `~/.config/ghostty/config`:

```txt
theme = iris-persimmon
```

Ghostty looks up custom themes by filename in `~/.config/ghostty/themes`, so the generated files intentionally use names like `iris-ocean` and `iris-persimmon` with no file extension.

## Regenerating

If you tweak the palette or mappings:

```sh
node tools/generate-themes.js
```
