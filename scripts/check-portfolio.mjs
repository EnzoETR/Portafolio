import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const load = file => readFile(new URL(file, dist), 'utf8')
const documents = new Map()

// Leer el resultado sin ejecutar React ni contar el texto de los metadatos.
for (const file of ['index.html', 'cv.html']) {
  const html = await load(file)
  const [, json] = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s) ?? []
  assert.ok(json, 'Faltan los datos estructurados en ' + file)
  const { mainEntity, hasPart } = JSON.parse(json)
  const body = html.split('<body>')[1].split('</body>')[0]
  const text = body.replaceAll(/<!--.*?-->/gs, '').replaceAll(/<[^>]+>/g, ' ').replaceAll(/\s+/g, ' ')
  assert.equal(body.match(/<h1\b/g)?.length, 1)
  assert.equal(body.match(/<article\b/g)?.length, hasPart.length)
  assert.equal(hasPart[0].name, 'Planificador docente con IA')
  for (const value of [mainEntity.name, mainEntity.email, mainEntity.telephone, mainEntity.alumniOf.name,
    'Tecnólogo en Informática', 'Egreso en 2026', 'Título pendiente de expedición',
    'Bachillerato completo', '2023', ...mainEntity.knowsLanguage,
    ...mainEntity.knowsAbout]) {
    assert.ok(text.includes(value), file + ' no muestra ' + value)
  }
  assert.ok(mainEntity.description.includes('Título pendiente de expedición'))
  for (const project of hasPart) {
    const id = project['@id'].slice(1)
    const article = body.split('<article id="' + id + '"')[1]?.split('</article>')[0]
    assert.ok(article, 'Falta la ficha de ' + id)
    const content = article.replaceAll(/<!--.*?-->/gs, '')
    for (const value of [project.name, project.description, ...project.keywords]) {
      assert.ok(content.includes(value), file + ' tiene una ficha incompleta de ' + id)
    }
  }
  assert.match(body, /href="\.\/CV-Enzo-Torres\.pdf"/)
  assert.doesNotMatch(html, /\/src\/|localhost|ley-del-desierto|juego-impostor/i)
  documents.set(file, html)
}

for (const [file, html] of documents) {
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(ref, 'https://example.org/' + file)
    if (url.origin !== 'https://example.org') continue
    const target = url.pathname.slice(1) || 'index.html'
    if (url.hash) assert.ok(documents.get(target)?.includes('id="' + url.hash.slice(1) + '"'), ref)
    else if (!documents.has(target)) {
      const data = await readFile(new URL(target, dist))
      assert.ok(data.length, ref)
      if (target.endsWith('.pdf')) assert.equal(data.toString('ascii', 0, 5), '%PDF-')
    }
  }
}
console.log('Portafolio y CV verificados sin JavaScript. Enlaces locales y PDF disponibles.')
