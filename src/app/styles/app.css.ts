import { createGlobalTheme, globalStyle, keyframes, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

export const vars = createGlobalTheme(':root', {
  color: {
    bg: '#0a1117',
    bgElevated: '#111d27',
    bgCanvas: '#081018',
    border: '#213241',
    text: '#e6eef7',
    textMuted: '#96a8ba',
    accent: '#4fd1c5',
    accent2: '#f7c873',
  },
  role: {
    base: '#3a5268',
    compare: '#74b9ff',
    swap: '#ff7f50',
    pivot: '#ffd166',
    range: '#5c6f87',
    done: '#2ecc71',
  },
})

globalStyle('*', { boxSizing: 'border-box' })

globalStyle('body', {
  margin: 0,
  color: vars.color.text,
  background:
    'radial-gradient(circle at 20% 10%, #1a2a37 0%, transparent 30%), radial-gradient(circle at 80% 90%, #17232f 0%, transparent 25%), #0a1117',
  fontFamily: "'Segoe UI', 'Pretendard', 'Noto Sans KR', sans-serif",
})

globalStyle('a', {
  color: 'inherit',
  textDecoration: 'none',
})

globalStyle('input, select, button', {
  color: vars.color.text,
  border: `1px solid ${vars.color.border}`,
  borderRadius: 8,
  background: '#10212c',
  padding: '7px 9px',
})

export const appShell = style({ minHeight: '100vh' })

export const topNav = style({
  position: 'sticky',
  top: 0,
  zIndex: 10,
  backdropFilter: 'blur(8px)',
  background: 'rgb(10 17 23 / 85%)',
  borderBottom: `1px solid ${vars.color.border}`,
})

export const topNavInner = style({
  maxWidth: 1680,
  margin: '0 auto',
  padding: '18px 32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  '@media': {
    '(max-width: 900px)': {
      padding: '14px 16px',
      flexWrap: 'wrap',
    },
  },
})

export const brand = style({
  margin: 0,
  fontSize: 20,
  letterSpacing: 0.4,
  '@media': {
    '(min-width: 1280px)': {
      fontSize: 22,
    },
    '(max-width: 600px)': {
      fontSize: 17,
    },
  },
})

export const topLinks = style({
  display: 'flex',
  gap: 8,
  '@media': {
    '(max-width: 600px)': {
      gap: 6,
      width: '100%',
    },
  },
})

export const topLink = recipe({
  base: {
    padding: '8px 12px',
    borderRadius: 8,
    color: vars.color.textMuted,
    '@media': {
      '(max-width: 600px)': {
        padding: '7px 10px',
        fontSize: 13,
      },
    },
  },
  variants: {
    active: {
      true: {
        color: vars.color.text,
        background: vars.color.bgElevated,
      },
      false: {},
    },
  },
})

export const pageContent = style({
  maxWidth: 1680,
  margin: '0 auto',
  padding: '28px 32px 42px',
  '@media': {
    '(max-width: 900px)': {
      padding: '18px 16px 28px',
    },
  },
})

export const panel = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: 14,
  background: 'linear-gradient(180deg, rgb(17 29 39 / 92%), rgb(12 22 30 / 94%))',
  padding: 18,
})

export const homePage = style({
  minHeight: 'calc(100vh - 130px)',
  display: 'grid',
  alignContent: 'center',
  gap: 14,
})

export const eyebrow = style({
  margin: 0,
  textTransform: 'uppercase',
  color: vars.color.accent,
  letterSpacing: 1.6,
  fontSize: 12,
})

export const heroTitle = style({
  margin: 0,
  fontSize: 'clamp(32px, 7.2vw, 46px)',
  lineHeight: 1.1,
  '@media': {
    '(min-width: 1280px)': {
      fontSize: 'clamp(40px, 4.5vw, 68px)',
    },
    '(max-width: 600px)': {
      fontSize: 28,
      lineHeight: 1.2,
    },
  },
})

export const heroSubtitle = style({
  margin: 0,
  maxWidth: 720,
  fontSize: 16,
  lineHeight: 1.55,
  color: vars.color.textMuted,
  '@media': {
    '(min-width: 1280px)': {
      maxWidth: 920,
      fontSize: 18,
    },
    '(max-width: 600px)': {
      fontSize: 14,
      lineHeight: 1.45,
    },
  },
})

export const button = recipe({
  base: {
    borderRadius: 10,
    border: `1px solid ${vars.color.border}`,
    background: '#152633',
    color: vars.color.text,
    padding: '10px 14px',
    fontSize: 15,
    cursor: 'pointer',
    '@media': {
      '(min-width: 1280px)': {
        padding: '12px 18px',
        fontSize: 16,
      },
      '(max-width: 600px)': {
        padding: '8px 12px',
        fontSize: 13,
      },
    },
  },
  variants: {
    tone: {
      default: {},
      primary: {
        background: 'linear-gradient(90deg, #1f7a8c, #2e9b8f)',
        border: 'none',
      },
    },
  },
  defaultVariants: {
    tone: 'default',
  },
})

export const sortingListPage = style({
  display: 'grid',
  gap: 16,
})

export const pageTitle = style({ margin: 0 })
export const pageSubtitle = style({
  margin: 0,
  color: vars.color.textMuted,
  fontSize: 15,
  '@media': {
    '(min-width: 1280px)': {
      fontSize: 17,
    },
  },
})

export const algoCardGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: 14,
})

export const algoCard = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: 12,
  background: '#13212c',
  padding: 18,
  display: 'grid',
  gap: 10,
  '@media': {
    '(max-width: 600px)': {
      padding: 14,
      gap: 8,
    },
  },
})

globalStyle(`${algoCard} h3, ${algoCard} p`, { margin: 0 })
globalStyle(`${algoCard} p`, { color: vars.color.textMuted, fontSize: 14 })
globalStyle(`${algoCard} h3`, { fontSize: 24 })
globalStyle(`${algoCard} p`, { color: vars.color.textMuted, fontSize: 16, lineHeight: 1.45 })
globalStyle(`${algoCard} h3`, {
  '@media': {
    '(max-width: 600px)': {
      fontSize: 20,
    },
  },
})
globalStyle(`${algoCard} p`, {
  '@media': {
    '(max-width: 600px)': {
      fontSize: 14,
      lineHeight: 1.4,
    },
  },
})

export const playgroundPage = style({
  display: 'grid',
  gap: 12,
})

export const playgroundHeader = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 18,
  alignItems: 'flex-start',
  '@media': {
    '(max-width: 900px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: 12,
    },
  },
})

globalStyle(`${playgroundHeader} h2, ${playgroundHeader} p`, { margin: 0 })
globalStyle(`${playgroundHeader} p + p`, { marginTop: 6 })

export const muted = style({ color: vars.color.textMuted })
globalStyle(`${playgroundHeader} h2`, { fontSize: 34 })
globalStyle(`${playgroundHeader} p`, { fontSize: 16 })
globalStyle(`${playgroundHeader} h2`, {
  '@media': {
    '(max-width: 600px)': {
      fontSize: 24,
    },
  },
})
globalStyle(`${playgroundHeader} p`, {
  '@media': {
    '(max-width: 600px)': {
      fontSize: 14,
    },
  },
})

export const algoSwitch = style({
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  '@media': {
    '(max-width: 900px)': {
      justifyContent: 'flex-start',
    },
  },
})

export const pill = recipe({
  base: {
    border: `1px solid ${vars.color.border}`,
    borderRadius: 999,
    padding: '8px 12px',
    background: '#152430',
    fontSize: 13,
    '@media': {
      '(min-width: 1280px)': {
        padding: '10px 16px',
        fontSize: 15,
      },
    },
  },
  variants: {
    active: {
      true: {
        borderColor: '#2e9b8f',
        color: '#d7fff0',
      },
      false: {},
    },
  },
})

export const playgroundGrid = style({
  display: 'grid',
  gridTemplateColumns: '1.1fr 2fr 1.2fr',
  gap: 12,
  '@media': {
    '(max-width: 1180px)': {
      gridTemplateColumns: '1fr',
    },
  },
})

export const codePanel = style({
  minHeight: 470,
  '@media': {
    '(min-width: 1280px)': {
      minHeight: 560,
    },
  },
})
export const codeBlock = style({
  margin: 0,
  overflow: 'auto',
  fontSize: 13,
  lineHeight: 1.5,
  '@media': {
    '(min-width: 1280px)': {
      fontSize: 15,
      lineHeight: 1.6,
    },
    '(max-width: 600px)': {
      fontSize: 12,
      lineHeight: 1.4,
    },
  },
})

export const codeLine = recipe({
  base: {
    display: 'grid',
    gridTemplateColumns: '30px 1fr',
    gap: 10,
    padding: '2px 6px',
    borderRadius: 6,
  },
  variants: {
    active: {
      true: { background: 'rgb(79 209 197 / 18%)' },
      false: {},
    },
  },
})

export const lineNo = style({
  color: vars.color.textMuted,
  textAlign: 'right',
})

export const canvasPanel = style({
  minHeight: 470,
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    '(min-width: 1280px)': {
      minHeight: 560,
    },
    '(max-width: 600px)': {
      minHeight: 420,
    },
  },
})

export const canvasSurface = style({
  width: '100%',
  height: 400,
  border: `1px solid ${vars.color.border}`,
  borderRadius: 10,
  '@media': {
    '(min-width: 1280px)': {
      height: 500,
    },
    '(max-width: 1180px)': {
      height: 340,
    },
  },
})

export const treeCanvasWrap = style({
  width: '100%',
  height: 400,
  border: `1px solid ${vars.color.border}`,
  borderRadius: 10,
  background: vars.color.bgCanvas,
  overflow: 'auto',
  '@media': {
    '(min-width: 1280px)': {
      height: 500,
    },
    '(max-width: 1180px)': {
      height: 340,
    },
    '(max-width: 600px)': {
      height: 260,
    },
  },
})

export const treeCanvas = style({
  width: '100%',
  minWidth: 0,
  minHeight: 260,
  display: 'block',
  '@media': {
    '(max-width: 900px)': {
      minHeight: 220,
    },
  },
})

export const treeEdge = style({
  stroke: vars.color.border,
  strokeWidth: 2,
})

const pulseActive = keyframes({
  '0%': { transform: 'scale(1)', opacity: 0.92 },
  '50%': { transform: 'scale(1.08)', opacity: 1 },
  '100%': { transform: 'scale(1)', opacity: 0.92 },
})

const pulseInsert = keyframes({
  '0%': { transform: 'scale(1)', filter: 'brightness(1)' },
  '45%': { transform: 'scale(1.12)', filter: 'brightness(1.2)' },
  '100%': { transform: 'scale(1)', filter: 'brightness(1)' },
})

export const treeNode = style({
  fill: vars.role.base,
  stroke: vars.color.border,
  strokeWidth: 2,
})

export const treeNodeRoot = style({
  fill: vars.role.compare,
  stroke: vars.color.border,
  strokeWidth: 2,
})

export const treeNodeVisited = style({
  fill: '#3f6481',
  transition: 'fill 140ms ease',
})

export const treeNodeActive = style({
  fill: vars.role.pivot,
  transformOrigin: 'center',
  animation: `${pulseActive} 820ms ease-in-out infinite`,
})

export const treeNodeInserted = style({
  fill: vars.role.done,
  transformOrigin: 'center',
  animation: `${pulseInsert} 680ms ease-out 2`,
})

export const treeNodeText = style({
  fill: vars.color.text,
  fontSize: 12,
  textAnchor: 'middle',
  dominantBaseline: 'central',
  fontWeight: 600,
})

export const inspectorPanel = style({
  minHeight: 470,
  '@media': {
    '(min-width: 1280px)': {
      minHeight: 560,
    },
    '(max-width: 600px)': {
      minHeight: 360,
    },
  },
})
export const inspectorGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 8,
  marginBottom: 12,
})

export const messageCard = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: 10,
  padding: 12,
  marginBottom: 10,
  background: '#111f2a',
  '@media': {
    '(max-width: 600px)': {
      padding: 10,
    },
  },
})

export const messageLabel = style({
  margin: '0 0 6px',
  color: vars.color.accent2,
  fontSize: 12,
  letterSpacing: 0.4,
  '@media': {
    '(min-width: 1280px)': {
      fontSize: 13,
    },
  },
})

export const logs = style({})
globalStyle(`${logs} ul`, {
  margin: 0,
  paddingLeft: 16,
  display: 'grid',
  gap: 6,
  color: vars.color.textMuted,
  fontSize: 13,
})
globalStyle(`${messageCard} p, ${logs} p`, { margin: 0 })

export const controlBar = style({
  display: 'grid',
  gap: 12,
})

export const controlRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  flexWrap: 'wrap',
  '@media': {
    '(max-width: 900px)': {
      alignItems: 'flex-start',
    },
  },
})

export const controlRowMulti = style({
  display: 'flex',
})

export const inlineLabel = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
})

globalStyle(`${controlRow} input[type='range']`, { width: 220 })
globalStyle(`${controlRowMulti} ${inlineLabel}`, { marginRight: 6 })
globalStyle(`${controlRow} span`, { fontSize: 15 })
globalStyle(`${controlRow} ${inlineLabel}`, {
  flexWrap: 'wrap',
})
