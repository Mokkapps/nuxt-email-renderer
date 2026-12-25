import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { cp, mkdtemp, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'

const repoDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const nuxtVersion = process.env.EMAIL_TEST_NUXT || '4.7.1'
// Dev-only endpoints the DevTools client calls.
const devApi = '/__nuxt-email-renderer/api/templates'
const goldenDir = join(repoDir, 'compatibility/golden')
const updateGolden = process.env.UPDATE_GOLDEN === 'true'
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
let fixtureDir

function start(command, args, options = {}) {
  // Node only runs Windows batch files such as npm.cmd through a shell
  // (CVE-2024-27980), which needs arguments with spaces quoted.
  const shell = command.endsWith('.cmd')
  const child = spawn(command, shell ? args.map(arg => /\s/.test(arg) ? `"${arg}"` : arg) : args, {
    cwd: fixtureDir,
    shell,
    detached: process.platform !== 'win32',
    stdio: ['ignore', 'pipe', 'pipe'],
    ...options,
    env: { ...process.env, NO_COLOR: '1', ...options.env },
  })
  let output = ''
  let stdout = ''
  child.stdout.on('data', (chunk) => {
    stdout += chunk
    output += chunk
  })
  child.stderr.on('data', chunk => output += chunk)
  // Attach immediately so a missing executable cannot become an unhandled error.
  const finished = new Promise((resolve, reject) => {
    child.once('error', reject)
    child.once('close', (code, signal) => resolve({ code, signal }))
  })
  finished.catch(() => {})
  return { child, finished, output: () => output, stdout: () => stdout }
}

async function stop(running) {
  if (!running.child.pid || running.child.exitCode !== null || running.child.signalCode !== null) return
  // Nuxt dev starts worker processes; terminate the whole group as well.
  if (process.platform === 'win32') {
    const killer = spawn('taskkill', ['/pid', String(running.child.pid), '/T', '/F'])
    await once(killer, 'exit')
  }
  else {
    try {
      process.kill(-running.child.pid, 'SIGKILL')
    }
    catch (error) {
      if (error.code !== 'ESRCH') throw error
    }
  }
  await running.finished
}

async function run(command, args, { timeout = 240_000, ...options } = {}) {
  const running = start(command, args, options)
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    void stop(running)
  }, timeout)
  try {
    const { code } = await running.finished
    const reason = timedOut ? `timed out after ${timeout / 1000}s` : 'failed'
    assert.equal(code, 0, `${command} ${args.join(' ')} ${reason}:\n${running.output()}`)
    return running.stdout()
  }
  finally {
    clearTimeout(timer)
    await stop(running)
  }
}

async function freePort() {
  const server = createServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const { port } = server.address()
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  return port
}

async function waitForServer(url, running) {
  const deadline = Date.now() + 90_000
  while (Date.now() < deadline) {
    assert.equal(running.child.exitCode, null, running.output())
    try {
      // Nuxt 5 serves a 503 loading screen before its server is ready. Retry
      // that response only; a rendering error (500) must fail the assertions.
      const response = await fetch(url, { signal: AbortSignal.timeout(1000) })
      await response.body?.cancel()
      if (response.status === 503) {
        await delay(200)
        continue
      }
      return
    }
    catch {
      await delay(200)
    }
  }
  assert.fail(`Server did not start at ${url}:\n${running.output()}`)
}

before(async () => {
  // Windows runners report the temp directory as an 8.3 short path (RUNNER~1).
  // Vite's server.fs.allow holds the long path and denies files under the short one.
  fixtureDir = await realpath(await mkdtemp(join(tmpdir(), 'nuxt-email-pipeline-')))
  await cp(join(repoDir, 'compatibility/fixture'), fixtureDir, { recursive: true })
  if (nuxtVersion.startsWith('5.')) {
    const plugin = join(fixtureDir, 'server/plugins/preview-props.ts')
    await writeFile(plugin, `import { definePlugin as defineNitroPlugin } from 'nitro'\n${await readFile(plugin, 'utf8')}`)
  }
  const packOutput = await run(npm, ['pack', '--ignore-scripts', '--json', '--pack-destination', fixtureDir], { cwd: repoDir })
  const [{ filename }] = JSON.parse(packOutput)
  await writeFile(join(fixtureDir, 'package.json'), JSON.stringify({
    name: 'email-build-pipeline-fixture',
    private: true,
    type: 'module',
    dependencies: {
      'nuxt': nuxtVersion,
      ...nuxtVersion.startsWith('5.') && {
        'nitro': '3.0.261211-rc',
        'vue-router': '^5.5.1',
      },
      'nuxt-email-renderer': `file:./${filename}`,
      'vue': '^3.5.34',
      'typescript': '^5.9.3',
      'vue-tsc': '^3.3.1',
      '@types/node': '^24.0.0',
    },
  }, null, 2))
  // A cold install on Windows runners takes close to four minutes.
  await run(npm, ['install', '--no-audit', '--no-fund'], { timeout: 600_000 })
}, { timeout: 660_000 })

after(async () => {
  if (fixtureDir) await rm(fixtureDir, { recursive: true, force: true })
})

/** Compare against a checked-in file so every unintended output change fails. */
async function assertGolden(name, actual) {
  const file = join(goldenDir, name)
  if (updateGolden) {
    await writeFile(file, actual)
    return
  }
  const expected = await readFile(file, 'utf8')
  assert.equal(actual, expected, `${name} differs from the golden file. Run with UPDATE_GOLDEN=true if the change is intended.`)
}

async function checkTypes() {
  await run(process.execPath, [join(fixtureDir, 'node_modules/nuxt/bin/nuxt.mjs'), 'prepare'])
  await run(process.execPath, [join(fixtureDir, 'node_modules/vue-tsc/bin/vue-tsc.js'), '-b', '--noEmit'])
}

test(`${nuxtVersion}: types`, { timeout: 300_000 }, checkTypes)

test(`${nuxtVersion}: types without typedTemplates`, { timeout: 300_000 }, async () => {
  const config = join(fixtureDir, 'nuxt.config.ts')
  const typedEmails = join(fixtureDir, 'server/utils/typed-emails.ts')
  const [configSource, typedEmailsSource] = await Promise.all([readFile(config, 'utf8'), readFile(typedEmails, 'utf8')])
  try {
    await writeFile(config, configSource.replace('typedTemplates: true', 'typedTemplates: false'))
    // Every call must be accepted, including those the typed variant rejects.
    await writeFile(typedEmails, typedEmailsSource.replace(/^.*(?:@ts-expect-error|<typeof WelcomeEmail>|import type).*\n/gm, ''))
    await checkTypes()
  }
  finally {
    await Promise.all([writeFile(config, configSource), writeFile(typedEmails, typedEmailsSource)])
  }
})

// Prerendering an empty app fails on Nuxt 4.1/4.2 with today's transitive
// dependencies (`[unstorage] Invalid key`), so CI skips it for the lowest version.
const modes = process.env.EMAIL_TEST_MODES?.split(',') ?? ['development', 'production', 'prerender']

for (const mode of modes) {
  test(`${nuxtVersion}: ${mode}`, { timeout: 300_000 }, async (t) => {
    const port = await freePort()
    const url = `http://127.0.0.1:${port}`
    const cli = join(fixtureDir, 'node_modules/nuxt/bin/nuxt.mjs')
    const env = {
      ...process.env,
      EMAIL_TEST_PRERENDER: String(mode === 'prerender'),
      NITRO_PORT: String(port),
      NITRO_HOST: '127.0.0.1',
    }

    if (mode !== 'development') {
      // Remove generated output so the preceding mode cannot mask a failure.
      await rm(join(fixtureDir, '.nuxt'), { recursive: true, force: true })
      await rm(join(fixtureDir, '.output'), { recursive: true, force: true })
      await run(process.execPath, [cli, 'build'], { env })
    }

    if (mode === 'prerender') {
      const html = await readFile(join(fixtureDir, '.output/public/index.html'), 'utf8')
      assert.ok(html.includes('Email build pipeline'), 'Missing prerendered page')
      assert.match(html, /Welcome to Acme &amp; Co/, 'Prerendering must call the email endpoint successfully')
    }

    const server = start(process.execPath, mode === 'development'
      ? [cli, 'dev', '--host', '127.0.0.1', '--port', String(port)]
      : [join(fixtureDir, '.output/server/index.mjs')], { env })
    try {
      await waitForServer(url, server)
      const page = await fetch(url, { signal: AbortSignal.timeout(30_000) })
      assert.equal(page.status, 200, server.output())
      const pageHtml = await page.text()
      assert.match(pageHtml, /Application whitespace<\/p>/, 'Application components must keep their default whitespace handling')
      assert.match(pageHtml, /Imported email: Welcome/, 'Application code must be able to import email templates')
      if (mode !== 'development') {
        const assetsDir = join(fixtureDir, '.output/public/_nuxt')
        const css = await Promise.all((await readdir(assetsDir))
          .filter(file => file.endsWith('.css'))
          .map(file => readFile(join(assetsDir, file), 'utf8')))
        const styles = [pageHtml, ...css].join('\n')
        assert.match(styles, /\.email-import-probe\[data-v-\w+\]/, 'Missing scoped application style')
        assert.doesNotMatch(styles, /\.email-import-probe(?:\[data-v-\w+\]){2}/, 'Application styles must be scoped once')
      }
      const response = await fetch(`${url}/api/email`, {
        headers: { accept: 'application/json' },
        signal: AbortSignal.timeout(30_000),
      })
      const body = await response.text()
      assert.equal(response.status, 200, `${body}\n${server.output()}`)
      const email = JSON.parse(body)

      await t.test('renders HTML and captures the decoded subject', () => {
        assert.equal(email.subject, 'Welcome to Acme & Co')
        assert.match(email.html, /^<!DOCTYPE html/)
        assert.match(email.html, /alt="Pipeline logo"/)
      })
      await t.test('preserves literal and inter-element whitespace', () => {
        assert.match(email.html, /Hello {3}pipeline<\/p>/)
        assert.match(email.html, /First<\/a> <a[^>]*>Second<\/a>/)
      })
      await t.test('embeds the SVG as a base64 data URL', async () => {
        const svg = await readFile(join(fixtureDir, 'app/emails/assets/logo.svg'))
        assert.ok(email.html.includes(`data:image/svg+xml;base64,${svg.toString('base64')}`))
      })
      await t.test('embeds inline CSS in the email style element', () => {
        assert.match(email.html, /<style data-id="__nuxt-email-style">[^<]*--email-pipeline-color:\s*#123456;/)
      })
      await t.test('embeds CSS imported without ?inline', async () => {
        const response = await fetch(`${url}/api/plain-css`, { headers: { accept: 'application/json' } })
        const body = await response.text()
        assert.equal(response.status, 200, `${body}\n${server.output()}`)
        assert.match(JSON.parse(body).html, /<style data-id="__nuxt-email-style">[^<]*--email-plain-css-color:\s*#654321;/)
      })
      await t.test('renders the same HTML as the golden file', async () => {
        // The dev server keeps one extra space after the doctype.
        await assertGolden(mode === 'development' ? 'Welcome.dev.html' : 'Welcome.html', email.html)
      })
      await t.test('renders plain text', async () => {
        const plain = await fetch(`${url}/api/plain`, { headers: { accept: 'application/json' } })
        assert.equal(plain.status, 200, server.output())
        await assertGolden('Welcome.txt', JSON.stringify(await plain.json(), null, 2) + '\n')
      })
      if (mode === 'development') {
        await t.test('lists templates through the dev API', async () => {
          const response = await fetch(`${url}${devApi}`, { headers: { accept: 'application/json' } })
          assert.equal(response.status, 200, server.output())
          assert.deepEqual(await response.json(), [
            { name: 'PlainCss', filename: 'PlainCss.vue', displayName: 'Plain Css' },
            { name: 'Welcome', filename: 'Welcome.vue', displayName: 'Welcome' },
          ])
        })
        await t.test('renders a preview through the dev API', async () => {
          const response = await fetch(`${url}/__nuxt-email-renderer/api/render`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ name: 'Welcome' }),
          })
          assert.equal(response.status, 200, server.output())
          assert.equal((await response.json()).subject, `Preview ${email.subject}`)
        })
        await t.test('serves the DevTools client', async () => {
          const response = await fetch(`${url}/__nuxt-email-renderer/`, { signal: AbortSignal.timeout(30_000) })
          const body = await response.text()
          assert.equal(response.status, 200, `${body}\n${server.output()}`)
          assert.match(body, /<div id="__nuxt"/)
        })
      }
      else {
        await t.test('does not register the dev API', async () => {
          const response = await fetch(`${url}${devApi}`, { headers: { accept: 'application/json' } })
          await response.body?.cancel()
          // Without pages, unknown routes render app.vue, so check for the JSON API response.
          assert.doesNotMatch(response.headers.get('content-type') ?? '', /json/)
        })
      }
    }
    finally {
      await stop(server)
    }
  })
}
