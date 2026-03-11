#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const themesDir = path.join(root, "themes");
const ghosttyDir = path.join(root, "ghostty");

const palette = {
  paper: "#FFFCF0",
  base50: "#F2F0E5",
  base100: "#E6E4D9",
  base150: "#DAD8CE",
  base200: "#CECDC3",
  base300: "#B7B5AC",
  base400: "#9F9D96",
  base500: "#878580",
  base600: "#6F6E69",
  base700: "#575653",
  base800: "#403E3C",
  base850: "#343331",
  base900: "#282726",
  base950: "#1C1B1A",
  black: "#100F0F",
  canvas: "#FBF8F4",
  canvasOrange: "#FBF8F4",
  canvasRed: "#F9F6F7",
  canvasYellow: "#F9F7F6",
  canvasGreen: "#F6F9F6",
  canvasCyan: "#F6F9F8",
  canvasBlue: "#F6F8F9",
  canvasPurple: "#F8F6F9",
  canvasMagenta: "#F9F6F7",
};

const accents = {
  red: {
    slug: "cardinal",
    label: "Cardinal",
    base: "#C84049",
    50: "#F7EEEE",
    100: "#EEDDDE",
    200: "#DFB9BC",
    300: "#D19498",
    400: "#C56D73",
    500: "#C84049",
    600: "#B3323B",
    700: "#8D252C",
    800: "#661A1F",
    900: "#3E0F12",
    canvas: "#F9F6F7",
  },
  orange: {
    slug: "persimmon",
    label: "Persimmon",
    base: "#D65F3D",
    50: "#F7EFED",
    100: "#F0E0DB",
    200: "#E3BFB5",
    300: "#D79E8E",
    400: "#CD7C65",
    500: "#D65F3D",
    600: "#BF4826",
    700: "#97371C",
    800: "#6D2713",
    900: "#42170A",
    canvas: "#FBF8F4",
  },
  yellow: {
    slug: "saffron",
    label: "Saffron",
    base: "#E5974D",
    50: "#F9F2EC",
    100: "#F3E5D8",
    200: "#E9CBAF",
    300: "#E0B185",
    400: "#E9AC72",
    500: "#E5974D",
    600: "#CC7019",
    700: "#A15712",
    800: "#743E0B",
    900: "#472506",
    canvas: "#F9F7F6",
  },
  green: {
    slug: "fern",
    label: "Fern",
    base: "#589358",
    50: "#F0F4F0",
    100: "#E2E9E2",
    200: "#C4D4C4",
    300: "#A6BFA6",
    400: "#86AC86",
    500: "#589358",
    600: "#569056",
    700: "#427042",
    800: "#2F512F",
    900: "#1C311C",
    canvas: "#F6F9F6",
  },
  cyan: {
    slug: "turquoise",
    label: "Turquoise",
    base: "#4ECDC4",
    50: "#EEF7F6",
    100: "#DCEFEE",
    200: "#B8E0DD",
    300: "#93D2CE",
    400: "#6BC7C0",
    500: "#4ECDC4",
    600: "#31B5AC",
    700: "#248E87",
    800: "#196761",
    900: "#0E3E3B",
    canvas: "#F6F9F8",
  },
  blue: {
    slug: "ocean",
    label: "Ocean",
    base: "#2684BA",
    50: "#EDF4F7",
    100: "#DCE8EF",
    200: "#B7D2E1",
    300: "#91BCD4",
    400: "#69A6C9",
    500: "#2684BA",
    600: "#3484B1",
    700: "#1D6A96",
    800: "#134C6C",
    900: "#0B2E42",
    canvas: "#F6F8F9",
  },
  purple: {
    slug: "lavender",
    label: "Lavender",
    base: "#9966A2",
    50: "#F4F0F4",
    100: "#E8E2E9",
    200: "#D2C4D4",
    300: "#BCA5C0",
    400: "#A686AC",
    500: "#9966A2",
    600: "#87568F",
    700: "#694270",
    800: "#4C2F51",
    900: "#2E1C31",
    canvas: "#F8F6F9",
  },
  magenta: {
    slug: "rose",
    label: "Rose",
    base: "#C75B7A",
    50: "#F6EEF1",
    100: "#EEDDE2",
    200: "#DEBAC5",
    300: "#CF96A6",
    400: "#C27088",
    500: "#C75B7A",
    600: "#AD385A",
    700: "#882B45",
    800: "#621D31",
    900: "#3B111D",
    canvas: "#F9F6F7",
  },
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function buildWorkbenchTheme(accentName, accent) {
  const chromeBackground = accent.canvas;
  const chromeElevated = accent.canvas;
  const chromeActive = accent[100];
  const paperBackground = accent.canvas;
  const paperElevated = accent.canvas;

  return {
    name: `Iris ${accent.label}`,
    type: "light",
    semanticHighlighting: true,
    colors: {
      "focusBorder": accent[300],
      "foreground": palette.black,
      "errorForeground": accents.red[600],
      "descriptionForeground": palette.base700,
      "icon.foreground": palette.base700,
      "selection.background": accent[100],
      "textLink.foreground": accent[700],
      "textLink.activeForeground": accent[800],
      "textPreformat.foreground": accent[700],
      "textBlockQuote.background": accent[50],
      "textBlockQuote.border": accent[200],
      "textCodeBlock.background": chromeBackground,
      "textSeparator.foreground": palette.base200,
      "button.background": accent[500],
      "button.foreground": palette.paper,
      "button.hoverBackground": accent[600],
      "button.secondaryBackground": chromeBackground,
      "button.secondaryForeground": palette.base900,
      "button.secondaryHoverBackground": chromeActive,
      "dropdown.background": chromeBackground,
      "dropdown.border": palette.base200,
      "dropdown.foreground": palette.base900,
      "input.background": paperBackground,
      "input.border": palette.base200,
      "input.foreground": palette.base900,
      "input.placeholderForeground": palette.base500,
      "inputOption.activeBorder": accent[500],
      "inputValidation.errorBorder": accents.red[500],
      "inputValidation.infoBorder": accents.blue[500],
      "inputValidation.warningBorder": accents.yellow[600],
      "editor.background": accent.canvas,
      "editor.foreground": palette.black,
      "editorLineNumber.foreground": palette.base400,
      "editorLineNumber.activeForeground": accent[600],
      "editorCursor.foreground": accent[700],
      "editor.selectionBackground": accent[100],
      "editor.inactiveSelectionBackground": accent[50],
      "editor.selectionHighlightBackground": accent[50],
      "editor.wordHighlightBackground": accent[50],
      "editor.wordHighlightStrongBackground": accent[100],
      "editor.findMatchBackground": accent[300],
      "editor.findMatchHighlightBackground": accent[100],
      "editor.findRangeHighlightBackground": accent[50],
      "editor.hoverHighlightBackground": accent[50],
      "editor.lineHighlightBackground": accent[50],
      "editorLineNumber.dimmedForeground": palette.base300,
      "editorIndentGuide.background1": palette.base100,
      "editorIndentGuide.activeBackground1": accent[200],
      "editorWhitespace.foreground": palette.base200,
      "editorBracketMatch.background": accent[50],
      "editorBracketMatch.border": accent[400],
      "editorOverviewRuler.border": palette.base150,
      "editorGutter.modifiedBackground": accents.blue[400],
      "editorGutter.addedBackground": accents.green[400],
      "editorGutter.deletedBackground": accents.red[400],
      "editorError.foreground": accents.red[600],
      "editorWarning.foreground": accents.yellow[600],
      "editorInfo.foreground": accents.blue[600],
      "editorHint.foreground": accents.cyan[700],
      "editorWidget.background": chromeBackground,
      "editorWidget.border": palette.base200,
      "peekView.border": accent[300],
      "peekViewEditor.background": accent.canvas,
      "peekViewResult.background": chromeBackground,
      "peekViewResult.selectionBackground": accent[100],
      "peekViewTitle.background": accent[50],
      "peekViewTitleLabel.foreground": accent[700],
      "peekViewTitleDescription.foreground": palette.base600,
      "activityBar.background": palette.base950,
      "activityBar.foreground": palette.base100,
      "activityBar.inactiveForeground": palette.base500,
      "activityBarBadge.background": accent[500],
      "activityBarBadge.foreground": palette.paper,
      "editorPane.background": chromeBackground,
      "sideBar.background": chromeBackground,
      "sideBar.foreground": palette.base900,
      "sideBar.border": palette.base150,
      "sideBarSectionHeader.background": chromeBackground,
      "sideBarSectionHeader.foreground": palette.base900,
      "list.activeSelectionBackground": accent[100],
      "list.activeSelectionForeground": palette.base950,
      "list.hoverBackground": accent[50],
      "list.focusBackground": accent[100],
      "list.highlightForeground": accent[700],
      "list.inactiveSelectionBackground": accent[50],
      "tree.indentGuidesStroke": palette.base200,
      "titleBar.activeBackground": chromeBackground,
      "titleBar.activeForeground": palette.base900,
      "titleBar.border": palette.base150,
      "window.activeBorder": accent[200],
      "window.inactiveBorder": palette.base150,
      "statusBar.background": palette.base900,
      "statusBar.foreground": palette.base100,
      "statusBar.debuggingBackground": accent[700],
      "statusBar.debuggingForeground": palette.paper,
      "statusBar.noFolderBackground": palette.base850,
      "panel.background": chromeBackground,
      "panel.border": palette.base150,
      "panelTitle.activeForeground": accent[700],
      "panelTitle.inactiveForeground": palette.base600,
      "panelTitle.activeBorder": accent[400],
      "editorGroupHeader.tabsBackground": chromeBackground,
      "editorGroupHeader.tabsBorder": palette.base150,
      "tab.activeBackground": chromeBackground,
      "tab.activeForeground": palette.base950,
      "tab.inactiveBackground": chromeBackground,
      "tab.inactiveForeground": palette.base700,
      "tab.hoverBackground": accent[50],
      "tab.border": palette.base150,
      "editorGroup.emptyBackground": chromeBackground,
      "editorGroupHeader.noTabsBackground": chromeBackground,
      "breadcrumb.background": chromeBackground,
      "minimap.background": chromeBackground,
      "terminal.background": paperBackground,
      "terminal.foreground": palette.black,
      "terminalCursor.foreground": accent[700],
      "terminal.ansiBlack": palette.base950,
      "terminal.ansiRed": accents.red[600],
      "terminal.ansiGreen": accents.green[600],
      "terminal.ansiYellow": accents.yellow[600],
      "terminal.ansiBlue": accents.blue[600],
      "terminal.ansiMagenta": accents.purple[600],
      "terminal.ansiCyan": accents.cyan[600],
      "terminal.ansiWhite": palette.base200,
      "terminal.ansiBrightBlack": palette.base500,
      "terminal.ansiBrightRed": accents.red[500],
      "terminal.ansiBrightGreen": accents.green[500],
      "terminal.ansiBrightYellow": accents.yellow[500],
      "terminal.ansiBrightBlue": accents.blue[500],
      "terminal.ansiBrightMagenta": accents.magenta[500],
      "terminal.ansiBrightCyan": accents.cyan[500],
      "terminal.ansiBrightWhite": palette.black,
      "gitDecoration.addedResourceForeground": accents.green[700],
      "gitDecoration.modifiedResourceForeground": accents.blue[700],
      "gitDecoration.deletedResourceForeground": accents.red[700],
      "gitDecoration.untrackedResourceForeground": accents.green[600],
      "notebook.editorBackground": chromeBackground,
      "notebook.cellEditorBackground": paperBackground,
      "notebook.cellBorderColor": palette.base150,
      "notebook.focusedCellBorder": accent[300],
      "notebook.focusedEditorBorder": accent[400],
      "notebook.inactiveFocusedCellBorder": palette.base200,
      "notebook.inactiveSelectedCellBorder": palette.base200,
      "notebook.selectedCellBackground": accent[50],
      "notebookStatusSuccessIcon.foreground": accents.green[600],
      "notebookStatusErrorIcon.foreground": accents.red[600],
    },
    tokenColors: [
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: palette.base500, fontStyle: "italic" },
      },
      {
        scope: ["string", "meta.embedded.assembly"],
        settings: { foreground: accents.green[700] },
      },
      {
        scope: ["constant.numeric", "constant.language", "support.constant"],
        settings: { foreground: accents.yellow[700] },
      },
      {
        scope: ["entity.name.function", "support.function", "variable.function"],
        settings: { foreground: accents.blue[700] },
      },
      {
        scope: ["keyword", "storage", "storage.type"],
        settings: { foreground: accent[700] },
      },
      {
        scope: ["entity.name.type", "entity.name.class", "support.type"],
        settings: { foreground: accents.purple[700] },
      },
      {
        scope: ["variable", "meta.definition.variable.name"],
        settings: { foreground: palette.base900 },
      },
      {
        scope: ["variable.parameter"],
        settings: { foreground: accents.orange[700] },
      },
      {
        scope: ["invalid", "invalid.illegal"],
        settings: { foreground: palette.paper, background: accents.red[600] },
      },
      {
        scope: ["markup.bold"],
        settings: { fontStyle: "bold", foreground: palette.base900 },
      },
      {
        scope: ["markup.italic"],
        settings: { fontStyle: "italic", foreground: palette.base800 },
      },
    ],
    semanticTokenColors: {
      "namespace": accents.purple[700],
      "property": palette.base900,
      "variable.readonly": accents.magenta[700],
      "parameter": accents.orange[700],
      "function": accents.blue[700],
      "method": accents.blue[700],
      "class": accents.purple[700],
      "interface": accents.cyan[700],
      "enum": accents.magenta[700],
      "enumMember": accents.red[700],
      "typeParameter": accents.yellow[700],
      "keyword": accent[700],
      "string": accents.green[700],
      "number": accents.yellow[700],
      "regexp": accents.red[700],
      "operator": palette.base800,
    },
  };
}

function buildGhosttyTheme(accentName, accent) {
  return `palette = 0=${palette.base950}
palette = 1=${accents.red[600]}
palette = 2=${accents.green[600]}
palette = 3=${accents.yellow[600]}
palette = 4=${accents.blue[600]}
palette = 5=${accents.purple[600]}
palette = 6=${accents.cyan[600]}
palette = 7=${palette.base200}
palette = 8=${palette.base500}
palette = 9=${accents.red[500]}
palette = 10=${accents.green[500]}
palette = 11=${accents.yellow[500]}
palette = 12=${accents.blue[500]}
palette = 13=${accents.magenta[500]}
palette = 14=${accents.cyan[500]}
palette = 15=${palette.black}
background = ${accent.canvas}
foreground = ${palette.black}
cursor-color = ${accent[700]}
cursor-text = ${accent.canvas}
selection-background = ${accent[100]}
selection-foreground = ${palette.black}
split-divider-color = ${palette.base150}
window-border = ${palette.base150}
active-border-color = ${accent[300]}
inactive-border-color = ${palette.base150}
`.trimStart();
}

function buildManifest() {
  return {
    name: "iris-theme",
    displayName: "Iris Theme",
    description: "Light VS Code themes and matching Ghostty themes derived from the Iris Beamer palette.",
    version: "0.1.0",
    publisher: "jacksonpetty",
    license: "MIT",
    engines: {
      vscode: "^1.88.0",
    },
    categories: ["Themes"],
    keywords: ["theme", "light", "iris", "ghostty"],
    contributes: {
      themes: Object.entries(accents).map(([accentName, accent]) => ({
        label: `Iris ${accent.label}`,
        uiTheme: "vs",
        path: `./themes/iris-${accentName}-color-theme.json`,
      })),
    },
    scripts: {
      generate: "node tools/generate-themes.js",
    },
  };
}

function buildReadme() {
  const variants = Object.entries(accents)
    .map(([name, accent]) => `- \`Iris ${accent.label}\` (\`${name}\`)`)
    .join("\n");

  return `# Iris Theme

Derived from the palette in \`~/Development/iris-beamer\`, this repo packages Iris as:

- an installable VS Code theme extension with eight light variants
- matching Ghostty theme files

## Variants

${variants}

## Repo Layout

- \`themes/\`: VS Code color themes
- \`ghostty/\`: Ghostty theme files
- \`tools/generate-themes.js\`: shared generator for both outputs

## VS Code

From this repo:

\`\`\`sh
npm install
npx @vscode/vsce package
\`\`\`

That produces a \`.vsix\` you can install with:

\`\`\`sh
code --install-extension iris-theme-0.1.0.vsix
\`\`\`

During development, you can also open this folder in VS Code and run the \`Extensions: Install from VSIX...\` command after packaging.

## Ghostty

Copy any file from \`ghostty/\` into your Ghostty themes directory and point your config at it. For example:

\`\`\`sh
mkdir -p ~/.config/ghostty/themes
cp ghostty/iris-persimmon.conf ~/.config/ghostty/themes/
\`\`\`

Then in \`~/.config/ghostty/config\`:

\`\`\`txt
theme = iris-persimmon
\`\`\`

## Regenerating

If you tweak the palette or mappings:

\`\`\`sh
node tools/generate-themes.js
\`\`\`
`;
}

function main() {
  ensureDir(themesDir);
  ensureDir(ghosttyDir);

  for (const [accentName, accent] of Object.entries(accents)) {
    writeJson(
      path.join(themesDir, `iris-${accentName}-color-theme.json`),
      buildWorkbenchTheme(accentName, accent),
    );
    fs.writeFileSync(
      path.join(ghosttyDir, `iris-${accent.slug}`),
      `${buildGhosttyTheme(accentName, accent)}\n`,
    );
  }

  writeJson(path.join(root, "package.json"), buildManifest());
  fs.writeFileSync(path.join(root, "README.md"), buildReadme());
}

main();
