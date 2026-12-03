import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

test('the whole look is accepted on the first try, sound and style included', async ($, on) => {
  const seen: ThemeSetArgs[] = []
  const logs: string[] = []

  on('theme.set', (_, e) => {
    seen.push(e)

    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('ui.log', (_, e) => {
    logs.push(JSON.stringify(e))

    return { value: undefined }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(logs).toEqual([])
  expect(seen.length).toBe(1)
  expect(seen[0]?.sound).toBeDefined()
  expect(seen[0]?.style).toBeDefined()
  expect(seen[0]?.backdrop).toEqual({ scene: 'aurora', glass: { blur: 20, opacity: 0.55 } })
})

const BACKDROP = {
  plugin: 'aurora-look',
  component: 'Backdrop',
  requestId: 'backdrop',
  props: { scene: 'aurora', plugin: 'aurora-look', glass: false },
} as const

test('the backdrop draws the aurora scene on desktop and mobile', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...BACKDROP, surface })
    const svg = await ui.find({ type: 'Svg' })

    expect(svg).toBeDefined()
    await ui.unmount()
  }
})
