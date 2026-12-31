// Barreur des Antilles : ajoute au garage du site les bateaux du jeu qui n'y sont pas encore.
// Ce fichier et bateaux.json sont refaits à chaque mise à jour du jeu.
async function chargerBateaux() {
  const r = await fetch('https://dav972.github.io/simulateur-bateau-updates/bateaux.json', {cache: 'no-cache'});
  if (!r.ok) throw new Error('bateaux.json : ' + r.status);
  return (await r.json()).bateaux;
}
async function afficherBateaux(ou = '.garage') {
  const garage = document.querySelector(ou);
  if (!garage) return;
  const deja = new Set([...garage.querySelectorAll('h3')].map(e => e.textContent.trim()));
  for (const b of await chargerBateaux()) {
    if (deja.has(b.nom)) continue; // celui-là a déjà sa fiche sur le site
    const a = document.createElement('article');
    a.className = 'bateau';
    a.innerHTML = '<img width="1200" height="811" loading="lazy"><h3></h3><p></p><dl></dl>';
    const photo = a.querySelector('img');
    photo.src = b.photo;
    photo.alt = b.nom + ' dans le jeu';
    a.querySelector('h3').textContent = b.nom;
    a.querySelector('p').textContent = b.texte;
    const moteur = m => (m.nombre > 1 || !/^Turbine/.test(m.nom) ? m.nombre + ' × ' : '') + m.nom;
    for (const [nom, valeur] of [['Longueur', b.longueur], ['Motorisation', b.moteurs.map(moteur).join(', ')]]) {
      const d = document.createElement('div');
      d.innerHTML = '<dt></dt><dd></dd>';
      d.firstChild.textContent = nom;
      d.lastChild.textContent = valeur;
      a.querySelector('dl').append(d);
    }
    garage.append(a);
  }
}
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => afficherBateaux().catch(console.warn));
else afficherBateaux().catch(console.warn);
