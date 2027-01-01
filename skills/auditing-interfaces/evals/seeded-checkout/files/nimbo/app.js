const $ = (id) => document.getElementById(id)
const PROCESSING_FEE = 1.9
let plan = 9

// Countdown shown in the hero
let left = 599
setInterval(() => {
  left = left > 0 ? left - 1 : 599
  $('clock').textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`
}, 1000)

function pick(el, name) {
  document.querySelectorAll('.plan').forEach((p) => p.classList.remove('selected'))
  el.classList.add('selected')
  plan = name === 'solo' ? 4 : 9
  totals()
}

function totals() {
  const care = $('care').checked ? 3 : 0
  $('plan-price').textContent = `$${plan.toFixed(2)}`
  $('care-price').textContent = `$${care.toFixed(2)}`
  $('total').textContent = `$${(plan + care).toFixed(2)}`
}
$('care').addEventListener('change', totals)

$('card').addEventListener('paste', (e) => e.preventDefault())

function toast(msg) {
  $('toast').textContent = msg
  $('toast').classList.add('on')
  setTimeout(() => $('toast').classList.remove('on'), 2000)
}

$('checkout').addEventListener('submit', async (e) => {
  e.preventDefault()
  let ok = true
  for (const id of ['email', 'name', 'card', 'exp', 'cvc']) {
    const empty = !$(id).value.trim()
    $(id).closest('.field').classList.toggle('invalid', empty)
    if (empty) ok = false
  }
  if (!ok) return

  $('pay').disabled = true
  $('pay').textContent = 'Paying…'
  const care = $('care').checked ? 3 : 0
  const amount = plan + care + PROCESSING_FEE
  try {
    const res = await fetch('/api/pay', { method: 'POST', body: JSON.stringify({ amount }) })
    if (!res.ok) throw new Error(`E_PAY_${res.status}`)
    $('upsell').hidden = false
  } catch (err) {
    toast(`Error: ${err.message}`)
  } finally {
    $('pay').disabled = false
    $('pay').textContent = 'Pay now'
  }
})

function acceptUpsell() { fetch('/api/upsell', { method: 'POST' }); $('upsell').hidden = true }
function closeUpsell() { $('upsell').hidden = true }

function removeCard(btn, id) {
  fetch(`/api/cards/${id}`, { method: 'DELETE' })
  btn.closest('li').remove()
}
