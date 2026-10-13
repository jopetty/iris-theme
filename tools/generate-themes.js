#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const themesDir = path.join(root, "themes");
const ghosttyDir = path.join(root, "ghostty");
const zedDir = path.join(root, "zed");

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
    darkCanvas: "#1A1416",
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
    darkCanvas: "#1B1512",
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
    darkCanvas: "#1C1712",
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
    darkCanvas: "#131915",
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
    darkCanvas: "#101918",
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
    darkCanvas: "#10181D",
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
    darkCanvas: "#17141A",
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
    darkCanvas: "#191317",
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

function withAlpha(hex, alpha = "ff") {
  return `${hex}${alpha}`;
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

function buildDarkWorkbenchTheme(accentName, accent) {
  const chromeBackground = accent.darkCanvas;
  const chromeElevated = palette.base950;
  const chromeActive = accent[900];
  const foreground = palette.base100;
  const muted = palette.base400;

  return {
    name: `Iris ${accent.label} Dark`,
    type: "dark",
    semanticHighlighting: true,
    colors: {
      "focusBorder": accent[400],
      "foreground": foreground,
      "errorForeground": accents.red[400],
      "descriptionForeground": palette.base400,
      "icon.foreground": palette.base300,
      "selection.background": accent[900],
      "textLink.foreground": accent[300],
      "textLink.activeForeground": accent[200],
      "textPreformat.foreground": accent[300],
      "textBlockQuote.background": chromeElevated,
      "textBlockQuote.border": accent[700],
      "textCodeBlock.background": chromeBackground,
      "textSeparator.foreground": palette.base800,
      "button.background": accent[600],
      "button.foreground": palette.paper,
      "button.hoverBackground": accent[500],
      "button.secondaryBackground": chromeBackground,
      "button.secondaryForeground": foreground,
      "button.secondaryHoverBackground": chromeActive,
      "dropdown.background": chromeBackground,
      "dropdown.border": palette.base850,
      "dropdown.foreground": foreground,
      "input.background": chromeBackground,
      "input.border": palette.base850,
      "input.foreground": foreground,
      "input.placeholderForeground": muted,
      "inputOption.activeBorder": accent[400],
      "inputValidation.errorBorder": accents.red[500],
      "inputValidation.infoBorder": accents.blue[400],
      "inputValidation.warningBorder": accents.yellow[500],
      "editor.background": chromeBackground,
      "editor.foreground": foreground,
      "editorLineNumber.foreground": palette.base600,
      "editorLineNumber.activeForeground": accent[300],
      "editorCursor.foreground": accent[300],
      "editor.selectionBackground": accent[900],
      "editor.inactiveSelectionBackground": palette.base900,
      "editor.selectionHighlightBackground": palette.base900,
      "editor.wordHighlightBackground": palette.base900,
      "editor.wordHighlightStrongBackground": accent[800],
      "editor.findMatchBackground": accent[800],
      "editor.findMatchHighlightBackground": palette.base900,
      "editor.findRangeHighlightBackground": palette.base900,
      "editor.hoverHighlightBackground": palette.base900,
      "editor.lineHighlightBackground": chromeElevated,
      "editorLineNumber.dimmedForeground": palette.base700,
      "editorIndentGuide.background1": palette.base850,
      "editorIndentGuide.activeBackground1": accent[800],
      "editorWhitespace.foreground": palette.base850,
      "editorBracketMatch.background": palette.base900,
      "editorBracketMatch.border": accent[500],
      "editorOverviewRuler.border": palette.base850,
      "editorGutter.modifiedBackground": accents.blue[500],
      "editorGutter.addedBackground": accents.green[500],
      "editorGutter.deletedBackground": accents.red[500],
      "editorError.foreground": accents.red[400],
      "editorWarning.foreground": accents.yellow[400],
      "editorInfo.foreground": accents.blue[400],
      "editorHint.foreground": accents.cyan[400],
      "editorWidget.background": chromeElevated,
      "editorWidget.border": palette.base850,
      "peekView.border": accent[500],
      "peekViewEditor.background": chromeBackground,
      "peekViewResult.background": chromeElevated,
      "peekViewResult.selectionBackground": accent[900],
      "peekViewTitle.background": chromeElevated,
      "peekViewTitleLabel.foreground": accent[300],
      "peekViewTitleDescription.foreground": muted,
      "activityBar.background": palette.black,
      "activityBar.foreground": foreground,
      "activityBar.inactiveForeground": muted,
      "activityBarBadge.background": accent[500],
      "activityBarBadge.foreground": palette.paper,
      "editorPane.background": chromeBackground,
      "sideBar.background": chromeBackground,
      "sideBar.foreground": foreground,
      "sideBar.border": palette.base850,
      "sideBarSectionHeader.background": chromeBackground,
      "sideBarSectionHeader.foreground": foreground,
      "list.activeSelectionBackground": accent[900],
      "list.activeSelectionForeground": foreground,
      "list.hoverBackground": palette.base900,
      "list.focusBackground": accent[900],
      "list.highlightForeground": accent[300],
      "list.inactiveSelectionBackground": palette.base900,
      "tree.indentGuidesStroke": palette.base850,
      "titleBar.activeBackground": chromeBackground,
      "titleBar.activeForeground": foreground,
      "titleBar.border": palette.base850,
      "window.activeBorder": accent[800],
      "window.inactiveBorder": palette.base850,
      "statusBar.background": palette.black,
      "statusBar.foreground": foreground,
      "statusBar.debuggingBackground": accent[700],
      "statusBar.debuggingForeground": palette.paper,
      "statusBar.noFolderBackground": palette.base950,
      "panel.background": chromeBackground,
      "panel.border": palette.base850,
      "panelTitle.activeForeground": accent[300],
      "panelTitle.inactiveForeground": muted,
      "panelTitle.activeBorder": accent[500],
      "editorGroupHeader.tabsBackground": chromeBackground,
      "editorGroupHeader.tabsBorder": palette.base850,
      "tab.activeBackground": chromeBackground,
      "tab.activeForeground": foreground,
      "tab.inactiveBackground": chromeBackground,
      "tab.inactiveForeground": muted,
      "tab.hoverBackground": chromeElevated,
      "tab.border": palette.base850,
      "editorGroup.emptyBackground": chromeBackground,
      "editorGroupHeader.noTabsBackground": chromeBackground,
      "breadcrumb.background": chromeBackground,
      "minimap.background": chromeBackground,
      "terminal.background": chromeBackground,
      "terminal.foreground": foreground,
      "terminalCursor.foreground": accent[300],
      "terminal.ansiBlack": palette.black,
      "terminal.ansiRed": accents.red[500],
      "terminal.ansiGreen": accents.green[500],
      "terminal.ansiYellow": accents.yellow[500],
      "terminal.ansiBlue": accents.blue[500],
      "terminal.ansiMagenta": accents.purple[500],
      "terminal.ansiCyan": accents.cyan[500],
      "terminal.ansiWhite": palette.base300,
      "terminal.ansiBrightBlack": palette.base600,
      "terminal.ansiBrightRed": accents.red[400],
      "terminal.ansiBrightGreen": accents.green[400],
      "terminal.ansiBrightYellow": accents.yellow[400],
      "terminal.ansiBrightBlue": accents.blue[400],
      "terminal.ansiBrightMagenta": accents.magenta[400],
      "terminal.ansiBrightCyan": accents.cyan[400],
      "terminal.ansiBrightWhite": palette.base100,
      "gitDecoration.addedResourceForeground": accents.green[400],
      "gitDecoration.modifiedResourceForeground": accents.blue[400],
      "gitDecoration.deletedResourceForeground": accents.red[400],
      "gitDecoration.untrackedResourceForeground": accents.green[500],
      "notebook.editorBackground": chromeBackground,
      "notebook.cellEditorBackground": chromeBackground,
      "notebook.cellBorderColor": palette.base850,
      "notebook.focusedCellBorder": accent[500],
      "notebook.focusedEditorBorder": accent[400],
      "notebook.inactiveFocusedCellBorder": palette.base800,
      "notebook.inactiveSelectedCellBorder": palette.base800,
      "notebook.selectedCellBackground": palette.base900,
      "notebookStatusSuccessIcon.foreground": accents.green[400],
      "notebookStatusErrorIcon.foreground": accents.red[400],
    },
    tokenColors: [
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: palette.base500, fontStyle: "italic" },
      },
      {
        scope: ["string", "meta.embedded.assembly"],
        settings: { foreground: accents.green[400] },
      },
      {
        scope: ["constant.numeric", "constant.language", "support.constant"],
        settings: { foreground: accents.yellow[400] },
      },
      {
        scope: ["entity.name.function", "support.function", "variable.function"],
        settings: { foreground: accents.blue[300] },
      },
      {
        scope: ["keyword", "storage", "storage.type"],
        settings: { foreground: accent[300] },
      },
      {
        scope: ["entity.name.type", "entity.name.class", "support.type"],
        settings: { foreground: accents.purple[300] },
      },
      {
        scope: ["variable", "meta.definition.variable.name"],
        settings: { foreground: foreground },
      },
      {
        scope: ["variable.parameter"],
        settings: { foreground: accents.orange[300] },
      },
      {
        scope: ["invalid", "invalid.illegal"],
        settings: { foreground: palette.paper, background: accents.red[600] },
      },
      {
        scope: ["markup.bold"],
        settings: { fontStyle: "bold", foreground: foreground },
      },
      {
        scope: ["markup.italic"],
        settings: { fontStyle: "italic", foreground: palette.base300 },
      },
    ],
    semanticTokenColors: {
      "namespace": accents.purple[300],
      "property": foreground,
      "variable.readonly": accents.magenta[300],
      "parameter": accents.orange[300],
      "function": accents.blue[300],
      "method": accents.blue[300],
      "class": accents.purple[300],
      "interface": accents.cyan[300],
      "enum": accents.magenta[300],
      "enumMember": accents.red[300],
      "typeParameter": accents.yellow[300],
      "keyword": accent[300],
      "string": accents.green[400],
      "number": accents.yellow[400],
      "regexp": accents.red[300],
      "operator": palette.base300,
    },
  };
}

function buildGhosttyTheme(accentName, accent, mode = "light") {
  if (mode === "dark") {
    return `palette = 0=${palette.black}
palette = 1=${accents.red[500]}
palette = 2=${accents.green[500]}
palette = 3=${accents.yellow[500]}
palette = 4=${accents.blue[500]}
palette = 5=${accents.purple[500]}
palette = 6=${accents.cyan[500]}
palette = 7=${palette.base300}
palette = 8=${palette.base600}
palette = 9=${accents.red[400]}
palette = 10=${accents.green[400]}
palette = 11=${accents.yellow[400]}
palette = 12=${accents.blue[400]}
palette = 13=${accents.magenta[400]}
palette = 14=${accents.cyan[400]}
palette = 15=${palette.base100}
background = ${accent.darkCanvas}
foreground = ${palette.base100}
cursor-color = ${accent[300]}
cursor-text = ${accent.darkCanvas}
selection-background = ${accent[900]}
selection-foreground = ${palette.base100}
split-divider-color = ${palette.base850}
`.trimStart();
  }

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
`.trimStart();
}

function buildZedThemeStyle(accentName, accent, mode = "light") {
  if (mode === "dark") {
    const background = accent.darkCanvas;
    const surface = palette.base950;
    const hover = palette.base900;
    const active = accent[900];
    const foreground = palette.base100;
    const muted = palette.base400;

    return {
      accents: [withAlpha(accent[400]), withAlpha(accents.blue[400]), withAlpha(accents.green[400])],
      background: withAlpha(background),
      "background.appearance": "opaque",
      border: withAlpha(palette.base850),
      "border.disabled": withAlpha(palette.base850),
      "border.focused": withAlpha(accent[400]),
      "border.selected": withAlpha(accent[500]),
      "border.transparent": "#00000000",
      "border.variant": withAlpha(palette.base800),
      conflict: withAlpha(accents.yellow[400]),
      "conflict.background": withAlpha(accents.yellow[900], "33"),
      "conflict.border": withAlpha(accents.yellow[800]),
      created: withAlpha(accents.green[400]),
      "created.background": withAlpha(accents.green[900], "33"),
      "created.border": withAlpha(accents.green[800]),
      deleted: withAlpha(accents.red[400]),
      "deleted.background": withAlpha(accents.red[900], "33"),
      "deleted.border": withAlpha(accents.red[800]),
      "drop_target.background": withAlpha(accent[500], "55"),
      "editor.active_line.background": withAlpha(surface, "cc"),
      "editor.active_line_number": withAlpha(accent[300]),
      "editor.active_wrap_guide": withAlpha(accent[800]),
      "editor.background": withAlpha(background),
      "editor.document_highlight.bracket_background": withAlpha(palette.base900),
      "editor.document_highlight.read_background": withAlpha(palette.base900),
      "editor.document_highlight.write_background": withAlpha(accent[800], "66"),
      "editor.foreground": withAlpha(foreground),
      "editor.gutter.background": withAlpha(background),
      "editor.highlighted_line.background": withAlpha(surface),
      "editor.indent_guide": withAlpha(palette.base850),
      "editor.indent_guide_active": withAlpha(accent[800]),
      "editor.invisible": withAlpha(palette.base700),
      "editor.line_number": withAlpha(palette.base600),
      "editor.subheader.background": withAlpha(surface),
      "editor.wrap_guide": withAlpha(palette.base850, "55"),
      "element.active": withAlpha(active),
      "element.background": withAlpha(background),
      "element.disabled": withAlpha(background),
      "element.hover": withAlpha(hover),
      "element.selected": withAlpha(active),
      "elevated_surface.background": withAlpha(surface),
      error: withAlpha(accents.red[400]),
      "error.background": withAlpha(accents.red[900], "33"),
      "error.border": withAlpha(accents.red[800]),
      "ghost_element.active": withAlpha(active),
      "ghost_element.background": "#00000000",
      "ghost_element.disabled": "#00000000",
      "ghost_element.hover": withAlpha(surface),
      "ghost_element.selected": withAlpha(active),
      hidden: withAlpha(muted),
      "hidden.background": withAlpha(palette.base900, "33"),
      "hidden.border": withAlpha(palette.base850),
      hint: withAlpha(accents.cyan[400]),
      "hint.background": withAlpha(accents.cyan[900], "33"),
      "hint.border": withAlpha(accents.cyan[800]),
      icon: withAlpha(palette.base300),
      "icon.accent": withAlpha(accent[300]),
      "icon.disabled": withAlpha(muted),
      "icon.muted": withAlpha(muted),
      "icon.placeholder": withAlpha(muted),
      ignored: withAlpha(muted),
      "ignored.background": withAlpha(palette.base900, "33"),
      "ignored.border": withAlpha(palette.base850),
      info: withAlpha(accents.blue[400]),
      "info.background": withAlpha(accents.blue[900], "33"),
      "info.border": withAlpha(accents.blue[800]),
      "link_text.hover": withAlpha(accent[200]),
      modified: withAlpha(accents.blue[400]),
      "modified.background": withAlpha(accents.blue[900], "33"),
      "modified.border": withAlpha(accents.blue[800]),
      "pane.focused_border": withAlpha(accent[500]),
      "pane_group.border": withAlpha(palette.base850),
      "panel.background": withAlpha(background),
      "panel.focused_border": withAlpha(accent[500]),
      "panel.indent_guide": withAlpha(palette.base850),
      "panel.indent_guide_active": withAlpha(accent[800]),
      "panel.indent_guide_hover": withAlpha(accent[700]),
      players: [
        { cursor: withAlpha(accent[300]), background: withAlpha(accent[300]), selection: withAlpha(accent[400], "3d") },
        { cursor: withAlpha(accents.blue[400]), background: withAlpha(accents.blue[400]), selection: withAlpha(accents.blue[400], "3d") },
        { cursor: withAlpha(accents.green[400]), background: withAlpha(accents.green[400]), selection: withAlpha(accents.green[400], "3d") },
        { cursor: withAlpha(accents.magenta[400]), background: withAlpha(accents.magenta[400]), selection: withAlpha(accents.magenta[400], "3d") },
      ],
      predictive: withAlpha(palette.base500),
      "predictive.background": withAlpha(palette.base900, "33"),
      "predictive.border": withAlpha(palette.base800),
      renamed: withAlpha(accents.magenta[300]),
      "renamed.background": withAlpha(accents.magenta[900], "33"),
      "renamed.border": withAlpha(accents.magenta[800]),
      "scrollbar.thumb.background": withAlpha(palette.base700, "66"),
      "scrollbar.thumb.border": withAlpha(palette.base850),
      "scrollbar.thumb.hover_background": withAlpha(palette.base600),
      "scrollbar.track.background": "#00000000",
      "scrollbar.track.border": withAlpha(background),
      "search.match_background": withAlpha(accent[800], "99"),
      "status_bar.background": withAlpha(palette.black),
      success: withAlpha(accents.green[400]),
      "success.background": withAlpha(accents.green[900], "33"),
      "success.border": withAlpha(accents.green[800]),
      "surface.background": withAlpha(background),
      "tab.active_background": withAlpha(surface),
      "tab.inactive_background": withAlpha(background),
      "tab_bar.background": withAlpha(background),
      "terminal.ansi.background": withAlpha(background),
      "terminal.ansi.black": withAlpha(palette.black),
      "terminal.ansi.blue": withAlpha(accents.blue[500]),
      "terminal.ansi.bright_black": withAlpha(palette.base600),
      "terminal.ansi.bright_blue": withAlpha(accents.blue[400]),
      "terminal.ansi.bright_cyan": withAlpha(accents.cyan[400]),
      "terminal.ansi.bright_green": withAlpha(accents.green[400]),
      "terminal.ansi.bright_magenta": withAlpha(accents.magenta[400]),
      "terminal.ansi.bright_red": withAlpha(accents.red[400]),
      "terminal.ansi.bright_white": withAlpha(palette.base100),
      "terminal.ansi.bright_yellow": withAlpha(accents.yellow[400]),
      "terminal.ansi.cyan": withAlpha(accents.cyan[500]),
      "terminal.ansi.dim_black": withAlpha(palette.base850),
      "terminal.ansi.dim_blue": withAlpha(accents.blue[700]),
      "terminal.ansi.dim_cyan": withAlpha(accents.cyan[700]),
      "terminal.ansi.dim_green": withAlpha(accents.green[700]),
      "terminal.ansi.dim_magenta": withAlpha(accents.purple[700]),
      "terminal.ansi.dim_red": withAlpha(accents.red[700]),
      "terminal.ansi.dim_white": withAlpha(palette.base500),
      "terminal.ansi.dim_yellow": withAlpha(accents.yellow[700]),
      "terminal.ansi.green": withAlpha(accents.green[500]),
      "terminal.ansi.magenta": withAlpha(accents.purple[500]),
      "terminal.ansi.red": withAlpha(accents.red[500]),
      "terminal.ansi.white": withAlpha(palette.base300),
      "terminal.ansi.yellow": withAlpha(accents.yellow[500]),
      "terminal.background": withAlpha(background),
      "terminal.bright_foreground": withAlpha(foreground),
      "terminal.dim_foreground": withAlpha(palette.base500),
      "terminal.foreground": withAlpha(foreground),
      text: withAlpha(foreground),
      "text.accent": withAlpha(accent[300]),
      "text.disabled": withAlpha(muted),
      "text.muted": withAlpha(muted),
      "text.placeholder": withAlpha(palette.base500),
      "title_bar.background": withAlpha(background),
      "title_bar.inactive_background": withAlpha(surface),
      "toolbar.background": withAlpha(surface),
      unreachable: withAlpha(palette.base400),
      "unreachable.background": withAlpha(palette.base900, "33"),
      "unreachable.border": withAlpha(palette.base850),
      warning: withAlpha(accents.yellow[400]),
      "warning.background": withAlpha(accents.yellow[900], "33"),
      "warning.border": withAlpha(accents.yellow[800]),
      syntax: {
        attribute: { color: withAlpha(accents.blue[300]) },
        boolean: { color: withAlpha(accents.yellow[400]) },
        comment: { color: withAlpha(palette.base500), font_style: "italic" },
        "comment.doc": { color: withAlpha(palette.base400), font_style: "italic" },
        constant: { color: withAlpha(accents.yellow[400]) },
        constructor: { color: withAlpha(accents.blue[300]) },
        embedded: { color: withAlpha(foreground) },
        emphasis: { color: withAlpha(accents.blue[300]) },
        "emphasis.strong": { color: withAlpha(accents.red[300]), font_weight: 700 },
        enum: { color: withAlpha(accents.magenta[300]) },
        function: { color: withAlpha(accents.blue[300]) },
        hint: { color: withAlpha(accents.cyan[400]) },
        keyword: { color: withAlpha(accent[300]) },
        label: { color: withAlpha(accents.blue[300]) },
        link_text: { color: withAlpha(accents.blue[300]), font_style: "normal" },
        link_uri: { color: withAlpha(accents.cyan[300]) },
        namespace: { color: withAlpha(accents.purple[300]) },
        number: { color: withAlpha(accents.yellow[400]) },
        operator: { color: withAlpha(palette.base300) },
        predictive: { color: withAlpha(palette.base500), font_style: "italic" },
        preproc: { color: withAlpha(accent[300]) },
        primary: { color: withAlpha(foreground) },
        property: { color: withAlpha(foreground) },
        punctuation: { color: withAlpha(palette.base300) },
        "punctuation.bracket": { color: withAlpha(palette.base300) },
        "punctuation.delimiter": { color: withAlpha(palette.base300) },
        "punctuation.list_marker": { color: withAlpha(accents.red[300]) },
        "punctuation.markup": { color: withAlpha(accents.red[300]) },
        "punctuation.special": { color: withAlpha(accents.orange[300]) },
        selector: { color: withAlpha(accents.yellow[400]) },
        "selector.pseudo": { color: withAlpha(accents.blue[300]) },
        string: { color: withAlpha(accents.green[400]) },
        "string.escape": { color: withAlpha(palette.base400) },
        "string.regex": { color: withAlpha(accents.red[300]) },
        "string.special": { color: withAlpha(accents.yellow[400]) },
        "string.special.symbol": { color: withAlpha(accents.yellow[400]) },
        tag: { color: withAlpha(accents.blue[300]) },
        "text.literal": { color: withAlpha(accents.green[400]) },
        title: { color: withAlpha(accents.red[300]) },
        type: { color: withAlpha(accents.purple[300]) },
        variable: { color: withAlpha(foreground) },
        "variable.special": { color: withAlpha(accents.magenta[300]) },
        variant: { color: withAlpha(accents.blue[300]) },
      },
    };
  }

  const background = accent.canvas;
  const surface = accent[50];
  const hover = accent[50];
  const active = accent[100];
  const foreground = palette.black;
  const muted = palette.base700;

  return {
    accents: [withAlpha(accent[500]), withAlpha(accents.blue[500]), withAlpha(accents.green[500])],
    background: withAlpha(background),
    "background.appearance": "opaque",
    border: withAlpha(palette.base200),
    "border.disabled": withAlpha(palette.base150),
    "border.focused": withAlpha(accent[300]),
    "border.selected": withAlpha(accent[400]),
    "border.transparent": "#00000000",
    "border.variant": withAlpha(palette.base150),
    conflict: withAlpha(accents.yellow[600]),
    "conflict.background": withAlpha(accents.yellow[100], "99"),
    "conflict.border": withAlpha(accents.yellow[300]),
    created: withAlpha(accents.green[600]),
    "created.background": withAlpha(accents.green[100], "99"),
    "created.border": withAlpha(accents.green[300]),
    deleted: withAlpha(accents.red[600]),
    "deleted.background": withAlpha(accents.red[100], "99"),
    "deleted.border": withAlpha(accents.red[300]),
    "drop_target.background": withAlpha(accent[200], "80"),
    "editor.active_line.background": withAlpha(accent[50]),
    "editor.active_line_number": withAlpha(accent[600]),
    "editor.active_wrap_guide": withAlpha(accent[200]),
    "editor.background": withAlpha(background),
    "editor.document_highlight.bracket_background": withAlpha(accent[50]),
    "editor.document_highlight.read_background": withAlpha(accent[50]),
    "editor.document_highlight.write_background": withAlpha(accent[100], "aa"),
    "editor.foreground": withAlpha(foreground),
    "editor.gutter.background": withAlpha(background),
    "editor.highlighted_line.background": withAlpha(accent[50]),
    "editor.indent_guide": withAlpha(palette.base100),
    "editor.indent_guide_active": withAlpha(accent[200]),
    "editor.invisible": withAlpha(palette.base300),
    "editor.line_number": withAlpha(palette.base400),
    "editor.subheader.background": withAlpha(surface),
    "editor.wrap_guide": withAlpha(palette.base150),
    "element.active": withAlpha(active),
    "element.background": withAlpha(surface),
    "element.disabled": withAlpha(surface),
    "element.hover": withAlpha(hover),
    "element.selected": withAlpha(active),
    "elevated_surface.background": withAlpha(surface),
    error: withAlpha(accents.red[600]),
    "error.background": withAlpha(accents.red[50], "cc"),
    "error.border": withAlpha(accents.red[200]),
    "ghost_element.active": withAlpha(active),
    "ghost_element.background": "#00000000",
    "ghost_element.disabled": "#00000000",
    "ghost_element.hover": withAlpha(hover),
    "ghost_element.selected": withAlpha(active),
    hidden: withAlpha(palette.base500),
    "hidden.background": withAlpha(palette.base50, "99"),
    "hidden.border": withAlpha(palette.base150),
    hint: withAlpha(accents.cyan[700]),
    "hint.background": withAlpha(accents.cyan[50], "cc"),
    "hint.border": withAlpha(accents.cyan[200]),
    icon: withAlpha(palette.base800),
    "icon.accent": withAlpha(accent[700]),
    "icon.disabled": withAlpha(palette.base500),
    "icon.muted": withAlpha(palette.base700),
    "icon.placeholder": withAlpha(palette.base600),
    ignored: withAlpha(palette.base500),
    "ignored.background": withAlpha(palette.base50, "99"),
    "ignored.border": withAlpha(palette.base150),
    info: withAlpha(accents.blue[600]),
    "info.background": withAlpha(accents.blue[50], "cc"),
    "info.border": withAlpha(accents.blue[200]),
    "link_text.hover": withAlpha(accent[800]),
    modified: withAlpha(accents.blue[600]),
    "modified.background": withAlpha(accents.blue[50], "cc"),
    "modified.border": withAlpha(accents.blue[200]),
    "pane.focused_border": withAlpha(accent[400]),
    "pane_group.border": withAlpha(palette.base150),
    "panel.background": withAlpha(surface),
    "panel.focused_border": withAlpha(accent[400]),
    "panel.indent_guide": withAlpha(palette.base150),
    "panel.indent_guide_active": withAlpha(accent[200]),
    "panel.indent_guide_hover": withAlpha(accent[300]),
    players: [
      { cursor: withAlpha(accent[700]), background: withAlpha(accent[700]), selection: withAlpha(accent[400], "3d") },
      { cursor: withAlpha(accents.blue[600]), background: withAlpha(accents.blue[600]), selection: withAlpha(accents.blue[400], "3d") },
      { cursor: withAlpha(accents.green[600]), background: withAlpha(accents.green[600]), selection: withAlpha(accents.green[400], "3d") },
      { cursor: withAlpha(accents.magenta[600]), background: withAlpha(accents.magenta[600]), selection: withAlpha(accents.magenta[400], "3d") },
    ],
    predictive: withAlpha(palette.base500),
    "predictive.background": withAlpha(palette.base50, "99"),
    "predictive.border": withAlpha(palette.base150),
    renamed: withAlpha(accents.magenta[700]),
    "renamed.background": withAlpha(accents.magenta[50], "cc"),
    "renamed.border": withAlpha(accents.magenta[200]),
    "scrollbar.thumb.background": withAlpha(palette.base300, "88"),
    "scrollbar.thumb.border": withAlpha(palette.base150),
    "scrollbar.thumb.hover_background": withAlpha(palette.base400),
    "scrollbar.track.background": "#00000000",
    "scrollbar.track.border": withAlpha(background),
    "search.match_background": withAlpha(accent[200], "bb"),
    "status_bar.background": withAlpha(surface),
    success: withAlpha(accents.green[600]),
    "success.background": withAlpha(accents.green[50], "cc"),
    "success.border": withAlpha(accents.green[200]),
    "surface.background": withAlpha(surface),
    "tab.active_background": withAlpha(background),
    "tab.inactive_background": withAlpha(surface),
    "tab_bar.background": withAlpha(surface),
    "terminal.ansi.background": withAlpha(background),
    "terminal.ansi.black": withAlpha(palette.base950),
    "terminal.ansi.blue": withAlpha(accents.blue[600]),
    "terminal.ansi.bright_black": withAlpha(palette.base500),
    "terminal.ansi.bright_blue": withAlpha(accents.blue[500]),
    "terminal.ansi.bright_cyan": withAlpha(accents.cyan[500]),
    "terminal.ansi.bright_green": withAlpha(accents.green[500]),
    "terminal.ansi.bright_magenta": withAlpha(accents.magenta[500]),
    "terminal.ansi.bright_red": withAlpha(accents.red[500]),
    "terminal.ansi.bright_white": withAlpha(palette.black),
    "terminal.ansi.bright_yellow": withAlpha(accents.yellow[500]),
    "terminal.ansi.cyan": withAlpha(accents.cyan[600]),
    "terminal.ansi.dim_black": withAlpha(palette.base600),
    "terminal.ansi.dim_blue": withAlpha(accents.blue[700]),
    "terminal.ansi.dim_cyan": withAlpha(accents.cyan[700]),
    "terminal.ansi.dim_green": withAlpha(accents.green[700]),
    "terminal.ansi.dim_magenta": withAlpha(accents.purple[700]),
    "terminal.ansi.dim_red": withAlpha(accents.red[700]),
    "terminal.ansi.dim_white": withAlpha(palette.base400),
    "terminal.ansi.dim_yellow": withAlpha(accents.yellow[700]),
    "terminal.ansi.green": withAlpha(accents.green[600]),
    "terminal.ansi.magenta": withAlpha(accents.purple[600]),
    "terminal.ansi.red": withAlpha(accents.red[600]),
    "terminal.ansi.white": withAlpha(palette.base200),
    "terminal.ansi.yellow": withAlpha(accents.yellow[600]),
    "terminal.background": withAlpha(background),
    "terminal.bright_foreground": withAlpha(foreground),
    "terminal.dim_foreground": withAlpha(palette.base600),
    "terminal.foreground": withAlpha(foreground),
    text: withAlpha(foreground),
    "text.accent": withAlpha(accent[700]),
    "text.disabled": withAlpha(palette.base600),
    "text.muted": withAlpha(muted),
    "text.placeholder": withAlpha(palette.base600),
    "title_bar.background": withAlpha(surface),
    "title_bar.inactive_background": withAlpha(surface),
    "toolbar.background": withAlpha(surface),
    unreachable: withAlpha(palette.base600),
    "unreachable.background": withAlpha(palette.base50, "99"),
    "unreachable.border": withAlpha(palette.base150),
    warning: withAlpha(accents.yellow[600]),
    "warning.background": withAlpha(accents.yellow[50], "cc"),
    "warning.border": withAlpha(accents.yellow[200]),
    syntax: {
      attribute: { color: withAlpha(accents.blue[700]) },
      boolean: { color: withAlpha(accents.yellow[700]) },
      comment: { color: withAlpha(palette.base500), font_style: "italic" },
      "comment.doc": { color: withAlpha(palette.base600), font_style: "italic" },
      constant: { color: withAlpha(accents.yellow[700]) },
      constructor: { color: withAlpha(accents.blue[700]) },
      embedded: { color: withAlpha(foreground) },
      emphasis: { color: withAlpha(accents.blue[700]) },
      "emphasis.strong": { color: withAlpha(accents.red[700]), font_weight: 700 },
      enum: { color: withAlpha(accents.magenta[700]) },
      function: { color: withAlpha(accents.blue[700]) },
      hint: { color: withAlpha(accents.cyan[700]) },
      keyword: { color: withAlpha(accent[700]) },
      label: { color: withAlpha(accents.blue[700]) },
      link_text: { color: withAlpha(accents.blue[700]), font_style: "normal" },
      link_uri: { color: withAlpha(accents.cyan[700]) },
      namespace: { color: withAlpha(accents.purple[700]) },
      number: { color: withAlpha(accents.yellow[700]) },
      operator: { color: withAlpha(palette.base800) },
      predictive: { color: withAlpha(palette.base500), font_style: "italic" },
      preproc: { color: withAlpha(accent[700]) },
      primary: { color: withAlpha(foreground) },
      property: { color: withAlpha(foreground) },
      punctuation: { color: withAlpha(palette.base800) },
      "punctuation.bracket": { color: withAlpha(palette.base800) },
      "punctuation.delimiter": { color: withAlpha(palette.base800) },
      "punctuation.list_marker": { color: withAlpha(accents.red[700]) },
      "punctuation.markup": { color: withAlpha(accents.red[700]) },
      "punctuation.special": { color: withAlpha(accents.orange[700]) },
      selector: { color: withAlpha(accents.yellow[700]) },
      "selector.pseudo": { color: withAlpha(accents.blue[700]) },
      string: { color: withAlpha(accents.green[700]) },
      "string.escape": { color: withAlpha(palette.base600) },
      "string.regex": { color: withAlpha(accents.red[700]) },
      "string.special": { color: withAlpha(accents.yellow[700]) },
      "string.special.symbol": { color: withAlpha(accents.yellow[700]) },
      tag: { color: withAlpha(accents.blue[700]) },
      "text.literal": { color: withAlpha(accents.green[700]) },
      title: { color: withAlpha(accents.red[700]) },
      type: { color: withAlpha(accents.purple[700]) },
      variable: { color: withAlpha(foreground) },
      "variable.special": { color: withAlpha(accents.magenta[700]) },
      variant: { color: withAlpha(accents.blue[700]) },
    },
  };
}

function buildZedThemeFamily() {
  return {
    $schema: "https://zed.dev/schema/themes/v0.2.0.json",
    name: "Iris Theme",
    author: "jacksonpetty",
    themes: Object.entries(accents).flatMap(([accentName, accent]) => [
      {
        name: `Iris ${accent.label}`,
        appearance: "light",
        style: buildZedThemeStyle(accentName, accent, "light"),
      },
      {
        name: `Iris ${accent.label} Dark`,
        appearance: "dark",
        style: buildZedThemeStyle(accentName, accent, "dark"),
      },
    ]),
  };
}

function buildManifest() {
  return {
    name: "iris-theme",
    displayName: "Iris Theme",
    description: "Light and dark VS Code themes with matching Ghostty and Zed themes derived from the Iris Beamer palette.",
    version: "0.1.0",
    publisher: "jacksonpetty",
    license: "MIT",
    repository: {
      type: "git",
      url: "https://github.com/jopetty/iris-theme.git",
    },
    engines: {
      vscode: "^1.88.0",
    },
    categories: ["Themes"],
    keywords: ["theme", "light", "dark", "iris", "ghostty", "zed"],
    contributes: {
      themes: Object.entries(accents).flatMap(([accentName, accent]) => [
        {
          label: `Iris ${accent.label}`,
          uiTheme: "vs",
          path: `./themes/iris-${accentName}-color-theme.json`,
        },
        {
          label: `Iris ${accent.label} Dark`,
          uiTheme: "vs-dark",
          path: `./themes/iris-${accentName}-dark-color-theme.json`,
        },
      ]),
    },
    scripts: {
      generate: "node tools/generate-themes.js",
    },
  };
}

function buildReadme() {
  const variants = Object.entries(accents)
    .map(
      ([name, accent]) =>
        `- \`Iris ${accent.label}\` / \`Iris ${accent.label} Dark\` (\`${name}\`)`,
    )
    .join("\n");

  return `# Iris Theme

Derived from the palette in \`~/Development/iris-beamer\`, this repo packages Iris as:

- an installable VS Code theme extension with eight light variants
- eight matching dark variants
- matching Ghostty theme files for both light and dark mode
- a Zed theme family covering all light and dark variants

## Variants

${variants}

## Repo Layout

- \`themes/\`: VS Code color themes
- \`ghostty/\`: Ghostty theme files
- \`zed/\`: Zed theme family JSON
- \`tools/generate-themes.js\`: shared generator for both outputs

## VS Code

From this repo:

\`\`\`sh
npm install
npx @vscode/vsce package
\`\`\`

Or use the helper:

\`\`\`sh
./scripts/install-vscode.sh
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
cp ghostty/* ~/.config/ghostty/themes/
\`\`\`

Or use the helper:

\`\`\`sh
./scripts/install-ghostty.sh
\`\`\`

Then in \`~/.config/ghostty/config\`:

\`\`\`txt
theme = iris-persimmon
\`\`\`

Or for the dark variant:

\`\`\`txt
theme = iris-persimmon-dark
\`\`\`

Or to switch automatically with system light/dark mode:

\`\`\`txt
theme = light:iris-persimmon,dark:iris-persimmon-dark
\`\`\`

## Zed

Copy \`zed/iris.json\` into your Zed themes directory. For example:

\`\`\`sh
mkdir -p ~/.config/zed/themes
cp zed/iris.json ~/.config/zed/themes/
\`\`\`

Then select any of the Iris variants from Zed's theme picker, such as \`Iris Persimmon\` or \`Iris Persimmon Dark\`.

## Regenerating

If you tweak the palette or mappings:

\`\`\`sh
node tools/generate-themes.js
\`\`\`

## TODO

- Tune token contrast and accent balance in the dark themes, especially for comments, keywords, function names, and semantic token coverage.
- Refine VS Code surface hierarchy for notebooks and workbench chrome, including inactive tabs, sticky headers, cell toolbars, panels, and peek views.
- Improve Ghostty palette tuning for both light and dark variants, especially ANSI balance, cursor visibility, and selection contrast.
- Add screenshots and preview assets for all theme variants.
- Add a more polished release workflow for regenerating themes, packaging the VS Code extension, installing Ghostty themes, and syncing the Zed theme family.
- Formalize the palette model further so each variant has explicit surface, hover, active, border, and muted-text roles instead of relying on a smaller set of derived values.
`;
}

function main() {
  ensureDir(themesDir);
  ensureDir(ghosttyDir);
  ensureDir(zedDir);

  for (const [accentName, accent] of Object.entries(accents)) {
    writeJson(
      path.join(themesDir, `iris-${accentName}-color-theme.json`),
      buildWorkbenchTheme(accentName, accent),
    );
    writeJson(
      path.join(themesDir, `iris-${accentName}-dark-color-theme.json`),
      buildDarkWorkbenchTheme(accentName, accent),
    );
    fs.writeFileSync(
      path.join(ghosttyDir, `iris-${accent.slug}`),
      `${buildGhosttyTheme(accentName, accent, "light")}\n`,
    );
    fs.writeFileSync(
      path.join(ghosttyDir, `iris-${accent.slug}-dark`),
      `${buildGhosttyTheme(accentName, accent, "dark")}\n`,
    );
  }

  writeJson(path.join(zedDir, "iris.json"), buildZedThemeFamily());
  writeJson(path.join(root, "package.json"), buildManifest());
  fs.writeFileSync(path.join(root, "README.md"), buildReadme());
}

main();
