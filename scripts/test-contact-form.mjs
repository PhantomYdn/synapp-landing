import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

const source = readFileSync('src/services/contactForm.service.ts', 'utf8')
  .replace('import.meta.env.VITE_GOOGLE_SCRIPT_URL', 'undefined')
const code = ts.transpileModule(source, { compilerOptions: {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022,
} }).outputText
const { submitContactForm, validateContactForm } = await import(
  `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`
)
const payload = { name: ' Test ', email: 'test@example.com', company: 'Example', message: 'Local test only', deployment: 'On-premise' }
let request
let calls = 0
globalThis.fetch = async (_url, options) => {
  calls++
  request = options
  return { type: 'opaque', status: 0, ok: false }
}
assert.deepEqual(validateContactForm(payload), {})
assert.ok(validateContactForm({ ...payload, deployment: 'Invalid' }).deployment)
assert.ok(validateContactForm({ ...payload, deployment: '' }).deployment === undefined)
const result = await submitContactForm(payload)
assert.equal(result.status, 'unconfirmed')
assert.match(result.message, /delivery could not be confirmed/)
assert.equal(JSON.parse(request.body).deployment, 'On-premise')
assert.equal(JSON.parse(request.body).name, 'Test')
assert.equal(request.mode, 'no-cors')
assert.equal((await submitContactForm({ ...payload, _hp: 'spam' })).status, 'ignored')
assert.equal(calls, 1)
globalThis.fetch = async () => { throw new Error('offline') }
await assert.rejects(submitContactForm(payload), /Could not reach/)
globalThis.fetch = async () => { throw new DOMException('timeout', 'AbortError') }
await assert.rejects(submitContactForm(payload), /too long/)

// Exercise the actual Apps Script without contacting Google or creating leads.
const rows = []
const context = vm.createContext({
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getActiveSheet: () => ({ appendRow: row => rows.push(row) }) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: text => ({ setMimeType: () => JSON.parse(text) }) },
  Logger: { log() {} },
})
vm.runInContext(readFileSync('google-apps-script/Code.gs', 'utf8'), context)
assert.equal(context.doPost({ postData: { contents: JSON.stringify(payload) } }).success, true)
assert.equal(rows[0].length, 10)
assert.equal(rows[0][9], 'On-premise')
assert.equal(rows[0][6], payload.message)
assert.equal(context.doPost({ postData: { contents: '{}' } }).success, false)
assert.equal(rows.length, 1)
assert.equal(context.sanitize_('=IMPORTXML("test")')[0], "'")
console.log('Contact form: opaque delivery, validation, failures, honeypot and sheet column tests passed.')
