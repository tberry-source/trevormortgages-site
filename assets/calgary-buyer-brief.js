const form = document.getElementById('signup');
const statusText = document.getElementById('status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('button');
  button.disabled = true;
  let saved = false;
  statusText.textContent = 'Saving your subscription…';
  try {
    const response = await fetch('https://trevor-mortgages-preview-20260720.trevorberry4.chatgpt.site/api/calgary-buyer-brief/subscribe', {
      method: 'POST', headers: {'Content-Type':'application/json'}, signal: AbortSignal.timeout(11000),
      body: JSON.stringify({
        email: form.elements.email.value, website: form.elements.website.value,
        consent: document.getElementById('terms').textContent,
        source: new URLSearchParams(location.search).get('via') === 'realtor' ? 'realtor' : 'buyer-brief',
      }),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || '');
    saved = true;
    statusText.textContent = 'You’re subscribed. Look for the next Calgary Buyer Brief in your inbox.';
    button.textContent = 'Subscribed';
  } catch (error) {
    statusText.textContent = 'We couldn’t confirm your signup. Try again or use the email link below.';
  } finally {button.disabled = saved;}
});
async function displayRate() {
  try {
    const response = await fetch('https://trevor-mortgages-preview-20260720.trevorberry4.chatgpt.site/api/calgary-buyer-brief/rate?series=V80691335', {signal: AbortSignal.timeout(12000)});
    if (!response.ok) return;
    const {rate, date} = await response.json();
    const label = new Intl.DateTimeFormat('en-CA', {month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
    document.getElementById('posted').textContent = 'As of '+label+', the typical five-year conventional mortgage rate posted by Canada’s six major banks was '+rate.toFixed(2)+'%. Your own offer can differ.';
  } catch { /* The link to the Bank’s current publication remains available. */ }
}
displayRate();

// Expand both the track and lesson when a Realtor shares a question directly.
function revealLinkedLesson() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target || !target.matches('.track-group, .question')) return;
  const track = target.closest('.track-group');
  if (track) track.open = true;
  target.open = true;
  target.scrollIntoView({block: 'start'});
}
window.addEventListener('hashchange', revealLinkedLesson);
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (link.hash === location.hash) revealLinkedLesson();
  });
});
revealLinkedLesson();
