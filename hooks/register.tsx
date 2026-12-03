import type { Register, ThemeColors, ThemeMessageRule, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Aurora: a northern-lights night by dark, a pastel dawn by light.

const SCENE_NAME = 'aurora'

const made = makeColors({
  label: 'Aurora',
  roles: { accent: '#1fb5c9', danger: '#e5484d', success: '#34b464', warning: '#e0a43a', pro: '#9f6cf0' },
  codeTheme: { dark: 'nord' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#edf0f7',
        'surface-1': '#f2f5fa',
        'surface-2': '#f8f9fd',
        'surface-3': '#f8f9fd',
        'text-primary': '#101a33',
        'text-secondary': '#2f3c5c',
        'text-muted': '#515d7d',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0f1f',
        'surface-1': '#101729',
        'surface-2': '#151d33',
        'surface-3': '#1a233b',
        'text-primary': '#eaf1ff',
        'text-secondary': '#bccae6',
        'text-muted': '#91a0c2',
      },
    },
  },
})

// The four message colors, per mode, added after makeColors (it doesn't take them).
const COLORS: ThemeColors = {
  ...made.theme,
  inputs: {
    light: {
      ...made.theme.inputs.light,
      'bg-user-message': '#d9e8ff',
      'text-user-message': '#0e1730',
      'bg-assistant-message': '#fbfcff',
      'text-assistant-message': '#131b31',
    },
    dark: {
      ...made.theme.inputs.dark,
      'bg-user-message': '#1b2b52',
      'text-user-message': '#eef3ff',
      'bg-assistant-message': '#0f1629',
      'text-assistant-message': '#e6edff',
    },
  },
}

const bubble: ThemeMessageRule = {
  padding: 16,
  shadow: { y: 6, blur: 20, color: '#00000040' },
}

const STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 24 },
  Heading: { color: 'text-accent', fontWeight: 'semibold', letterSpacing: 0.4 },
  UserMessage: {
    ...bubble,
    backgroundColor: 'bg-user-message',
    color: 'text-user-message',
    radius: [20, 20, 6, 20],
    borderColor: 'border-accent',
    borderWidth: 1,
  },
  AssistantMessage: {
    ...bubble,
    backgroundColor: 'bg-assistant-message',
    color: 'text-assistant-message',
    radius: [6, 20, 20, 20],
    borderColor: 'border',
    borderWidth: 1,
  },
  ToolUse: {
    fontFamily: ['code'],
    color: 'text-secondary',
    backgroundColor: 'surface-1',
    borderColor: 'border',
    radius: 10,
    paddingX: 10,
    paddingY: 4,
  },
}

// Quiet polar wind, a low hum, and the odd far-off chime. Plays only once the
// speaker in the desktop app's title bar is turned on.
const SOUND: ThemeSound = {
  ambience: {
    reverb: 0.5,
    layers: [
      { wave: 'pink', drone: true, gain: 0.12, filter: { type: 'lowpass', hz: 420, to: 900 } },
      { wave: 'sine', drone: true, notes: ['A2', 'E3'], gain: 0.05, tremolo: { hz: 0.08, depth: 0.4 } },
      { wave: 'bell', scatter: 0.06, notes: ['E5', 'F#5', 'A5', 'B5', 'C#6'], gain: 0.07, release: 3 },
    ],
  },
  cues: {
    send: { layers: [{ wave: 'triangle', notes: ['A4'], glide: 7, gain: 0.25, release: 0.25 }] },
    tool: { layers: [{ wave: 'sine', notes: ['E6'], gain: 0.08, release: 0.08 }] },
    done: { reverb: 0.4, layers: [{ wave: 'bell', notes: ['E5', 'A5', 'C#6'], step: 0.12, gain: 0.25, release: 1.5 }] },
    ask: { layers: [{ wave: 'bell', notes: ['B5', 'E6'], step: 0.15, gain: 0.25, release: 0.8 }] },
    error: { layers: [{ wave: 'triangle', notes: ['E3', 'C3'], step: 0.18, gain: 0.25, release: 0.5 }] },
    compact: { layers: [{ wave: 'pink', gain: 0.12, attack: 0.3, release: 0.8, filter: { type: 'lowpass', hz: 2000, to: 300 } }] },
    click: { reverb: 0.5, layers: [{ wave: 'bell', notes: ['E5', 'F#5', 'A5', 'B5', 'C#6', 'E6'], gain: 0.2, release: 1.4 }] },
  },
}

const BASE: ThemeSetArgs = {
  colors: COLORS,
  backdrop: { scene: SCENE_NAME, glass: { blur: 20, opacity: 0.55 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = made.problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    // Try the whole look; an older app that lacks `sound` or `style` refuses the
    // whole set, so step down until one takes.
    const attempts: ThemeSetArgs[] = [
      { ...BASE, style: STYLE, sound: SOUND },
      { ...BASE, style: STYLE },
      BASE,
    ]

    for (const look of attempts) {
      try {
        const set = await $.theme.set(look)

        if (!set.isDrawn) {
          $.ui.status(`Aurora: ${set.reason}`)
        }
        break
      } catch (error) {
        $.ui.log(`aurora-look: ${String(error)}`)
      }
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== SCENE_NAME) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Northern lights drifting over a night sky and low hills" isInteractive />
  })
}
