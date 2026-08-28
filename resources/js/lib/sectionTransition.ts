const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function goToSection(hash: string) {
    const id = hash.replace('#', '');
    if (!id) return;

    const target = document.getElementById(id) ?? (id === 'organigramme' ? document.getElementById('team') : null);
    if (!target) return;

    const overlay = document.getElementById('section-transition');
    overlay?.classList.add('is-active');
    await wait(160);

    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    window.dispatchEvent(new CustomEvent('crict:hash-nav', { detail: id }));

    await wait(40);
    overlay?.classList.remove('is-active');
}
