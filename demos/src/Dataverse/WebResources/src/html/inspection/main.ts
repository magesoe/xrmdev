const button = document.querySelector<HTMLButtonElement>('#capture')!;
const input = document.querySelector('input')!;
const network = document.getElementById('network')!;
const positionLabel = document.getElementById('location')!;
const cacheLabel = document.getElementById('cache')!;

const zoom = document.getElementById('zoom')!;
const dialog = document.querySelector('dialog')!;
const preview = document.getElementById('preview')!;
const detail = document.getElementById('detail')!;
const swap = document.getElementById('swap')!;
const caption = document.getElementById('caption')!;
const address = document.getElementById('address')!;

function showPhoto(visible: boolean): void {
  preview.classList.toggle('map', !visible);
  zoom.setAttribute('aria-label', visible ? 'Enlarge photograph' : 'Enlarge site map');
  address.hidden = visible;
  caption.hidden = !visible;
  caption.textContent = 'Preview · Not saved';
  swap.textContent = visible ? 'Show map' : 'Show photo';
}

swap.addEventListener('click', () => showPhoto(!address.hidden));
zoom.addEventListener('click', () => {
  if (address.hidden && preview.firstChild) detail.append(preview.firstChild);
  dialog.showModal();
});
dialog.addEventListener('close', () => {
  if (detail.firstChild) preview.append(detail.firstChild);
});
dialog.addEventListener('click', () => dialog.close());

function showNetwork(): void {
  network.classList.toggle('off', !navigator.onLine);
  network.textContent = navigator.onLine ? 'Online' : 'Offline';
}

showNetwork();
window.addEventListener('online', showNetwork);
window.addEventListener('offline', showNetwork);
button.addEventListener('click', () => input.click());
input.addEventListener('change', () => {
  const file = input.files?.item(0);
  if (!file) return;
  document.getElementById('error')!.textContent = '';
  const image = new Image();
  image.alt = 'Inspection preview';
  image.onload = () => {
    URL.revokeObjectURL(image.src);
    preview.replaceChildren(image);
    swap.hidden = false;
    showPhoto(true);
    document.getElementById('action')!.textContent = 'Retake';
  };
  image.onerror = () => {
    URL.revokeObjectURL(image.src);
    document.getElementById('error')!.textContent = 'Can’t open image · Try again';
  };
  image.src = URL.createObjectURL(file);
  input.value = '';
});
navigator.geolocation.getCurrentPosition(({coords}) => {
  positionLabel.textContent = `${Math.abs(coords.latitude).toFixed(5)}° ${coords.latitude < 0 ? 'S' : 'N'}  ${Math.abs(coords.longitude).toFixed(5)}° ${coords.longitude < 0 ? 'W' : 'E'}`;
}, () => {
  positionLabel.textContent = 'Location unavailable';
}, {timeout: 10000});

function icon(size: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(size / 100, size / 100);
  ctx.fillStyle = '#ff6036';
  ctx.fillRect(0, 0, 100, 100);
  ctx.strokeStyle = '#faf8f3';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(50, 50, 23, 0, Math.PI * 2);
  ctx.stroke();
  return canvas.toDataURL();
}

const touchIcon = document.createElement('link');
touchIcon.rel = 'apple-touch-icon';
touchIcon.href = icon(180);
document.head.append(touchIcon);
const manifest = document.createElement('link');
manifest.rel = 'manifest';
manifest.href = `data:application/manifest+json,${encodeURIComponent(JSON.stringify({
  icons: [192, 512].map(size => ({src: icon(size), sizes: `${size}x${size}`, type: 'image/png'})),
  name: 'Field Lens', start_url: location.href, display: 'standalone', scope: new URL('.', location.href).href
}))}`;
document.head.append(manifest);

async function register(): Promise<void> {
  try {
    await navigator.serviceWorker.register('./worker.js', {updateViaCache: 'none'});
    const registration = await navigator.serviceWorker.ready;
    window.addEventListener('online', () => {
      registration.update().catch(() => {
        cacheLabel.textContent = 'Using offline copy';
      });
    });
    cacheLabel.textContent = 'Offline copy ready';
  } catch {
    cacheLabel.textContent = 'Offline copy unavailable';
  }
}

void register();
