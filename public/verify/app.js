import { KINDS, normalizeCode, verify } from './hash.js'

const form = document.getElementById('form')
const codeInput = document.getElementById('code')
const nameInput = document.getElementById('name')
const result = document.getElementById('result')
const button = form.querySelector('button')

let registryPromise
const loadRegistry = () => (registryPromise ??= fetch('registry.json', { cache: 'no-cache' }).then((r) => {
  if (!r.ok) throw new Error(`registry ${r.status}`)
  return r.json()
}))

const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const detail = (entry) => `<dl>
  <dt>文件</dt><dd>${esc(KINDS[entry.k] ?? entry.k)}</dd>
  <dt>發出日期</dt><dd>${esc(entry.d)}</dd>
  ${entry.s ? `<dt>內容摘要</dt><dd>${esc(entry.s)}</dd>` : ''}
</dl>`

function render(outcome, code) {
  const shown = esc(normalizeCode(code))
  switch (outcome.status) {
    case 'invalid-format':
      return `<div class="card warn"><h2>編號格式不對</h2><p>驗證編號是 6 個字母或數字，請對照文件上的印章再輸入一次。</p></div>`
    case 'not-found':
      return `<div class="card bad"><h2>查無此編號</h2><p>編號 <strong>${shown}</strong> 不在主辦單位的發出紀錄裡。請先確認有沒有看錯字元（例如 2 與 Z），仍然查不到請來信詢問。</p></div>`
    case 'match':
      return `<div class="card ok"><h2>編號與姓名相符</h2><p>這份文件是主辦單位發給這位持有人的。${detail(outcome.entries[0])}<p>若文件上的內容與上面的摘要不同，請來信詢問。</p></div>`
    case 'mismatch':
      return `<div class="card bad"><h2>編號存在，但姓名不符</h2><p>編號 <strong>${shown}</strong> 確實發出過，但不是發給你填的這個姓名。請確認姓名（只填「・」前面的本名），或來信詢問。</p></div>`
    default:
      return outcome.entries.map((e) => `<div class="card ok"><h2>編號有效</h2><p>編號 <strong>${shown}</strong> 是主辦單位發出的。${detail(e)}<p>想確認持有人，請在上方填入文件上的姓名再查一次。</p></div>`).join('')
  }
}

async function run() {
  button.disabled = true
  try {
    const outcome = await verify(await loadRegistry(), codeInput.value, nameInput.value)
    result.innerHTML = render(outcome, codeInput.value)
  } catch {
    result.innerHTML = '<div class="card warn"><h2>暫時無法查詢</h2><p>資料載入失敗，請稍後再試，或來信詢問。</p></div>'
  } finally {
    button.disabled = false
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  run()
})

// A link such as ?c=E2CDV6 (for example from a QR code) fills the form and checks straight away.
const params = new URLSearchParams(location.search)
if (params.get('c')) {
  codeInput.value = normalizeCode(params.get('c'))
  if (params.get('n')) nameInput.value = params.get('n')
  run()
}
