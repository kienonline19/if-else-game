// The parts of CodeMirror 6 the game's code editor uses. build.js bundles this file with esbuild into js/codemirror.js,
// which puts them on the global CM. CodeMirror and Lezer: MIT License, (c) Marijn Haverbeke and others, https://codemirror.net
export { EditorState, EditorSelection, Compartment, Prec, StateEffect, StateField, RangeSet, Text } from '@codemirror/state';
export {
  EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, dropCursor,
  rectangularSelection, crosshairCursor, highlightSpecialChars, Decoration, hoverTooltip, WidgetType,
  GutterMarker, lineNumberMarkers, gutterLineClass,
} from '@codemirror/view';
export {
  defaultKeymap, history, historyKeymap, indentLess, indentMore, selectLine, cursorMatchingBracket,
} from '@codemirror/commands';
export { indentUnit, bracketMatching, indentOnInput, syntaxHighlighting, HighlightStyle } from '@codemirror/language';
export {
  autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap, acceptCompletion, completionStatus,
  selectedCompletion, closeCompletion, startCompletion, insertBracket,
} from '@codemirror/autocomplete';
export { search, searchKeymap, highlightSelectionMatches, openSearchPanel, gotoLine } from '@codemirror/search';
export { linter, setDiagnostics, lintKeymap } from '@codemirror/lint';
export { python } from '@codemirror/lang-python';
export { tags } from '@lezer/highlight';
