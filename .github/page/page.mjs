// Keeps the CurseForge page in step with this repository: summary, description and gallery.
//
//   node .github/page/page.mjs            says what would change, and touches nothing
//   node .github/page/page.mjs --apply    does it
//
// Needs CURSEFORGE_TOKEN and CURSEFORGE_PROJECT_ID. It speaks through CurseForge's own tool, @curseforge/authors-console-mcp.
// What the page says is in summary.txt, description.md and gallery.json, next to this file. The log is public: no raw answers in here.
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const APPLY = process.argv.includes('--apply');
const TOKEN = (process.env.CURSEFORGE_TOKEN ?? '').trim();
const PROJECT = Number((process.env.CURSEFORGE_PROJECT_ID ?? '').trim());
const SLUG = 'skafander';
// The console can answer with an old copy for a while after a change
const LOOKS = Number(process.env.PAGE_LOOKS ?? '12');
const PAUSE = Number(process.env.PAGE_PAUSE ?? '5000');

const wait = (time) => new Promise((done) => setTimeout(done, time));
const text = async (name) => (await readFile(join(HERE, name), 'utf8')).replaceAll('\r\n', '\n').trim();

function stop(message) {
  console.log(`::error::${TOKEN ? String(message).replaceAll(TOKEN, '***') : message}`);
  process.exit(1);
}

async function connect() {
  const server = createRequire(import.meta.url).resolve('@curseforge/authors-console-mcp/package.json');
  const environment = { PATH: process.env.PATH ?? '', AUTHORS_CONSOLE_API_TOKEN: TOKEN };
  if (process.env.AUTHORS_CONSOLE_URL) {
    environment.AUTHORS_CONSOLE_URL = process.env.AUTHORS_CONSOLE_URL;
  }
  const client = new Client({ name: 'skafander-page', version: '1.0.0' });
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: [join(dirname(server), 'dist/index.js')],
    env: environment,
    stderr: 'ignore',
  }));
  return client;
}

async function ask(client, name, values) {
  const answer = await client.callTool({ name, arguments: { projectId: PROJECT, ...values } }, undefined, { timeout: 120_000 });
  const said = answer.content?.[0]?.text ?? '';
  if (answer.isError) {
    throw new Error(`${name}: ${said.slice(0, 400)}`);
  }
  return said ? JSON.parse(said) : null;
}

/** The summary is saved with the whole General tab: everything else goes back exactly as it was read. */
async function summary(client, project) {
  const wanted = await text('summary.txt');
  if (wanted.length > 250) {
    stop(`The summary is ${wanted.length} characters long, CurseForge takes 250`);
  }
  if (project.summary === wanted) {
    console.log('summary: already right');
    return;
  }
  console.log(`summary: ${APPLY ? 'changing' : 'would change'} to «${wanted}»`);
  const kept = {
    name: project.name,
    slug: project.slug,
    mainCategoryId: project.primaryCategoryId,
    additionalCategoryIds: project.subCategoryIds,
    allowComments: project.allowComments,
    unlisted: project.unlisted,
    wikiUrl: project.wikiUrl ?? '',
    avatarUrl: project.avatarUrl ?? '',
    enableProjectPages: project.enableProjectPages,
    donationTypeId: project.donationTypeId > 0 ? project.donationTypeId : null,
    donationIdentifier: project.donationIdentifier ?? '',
    socialLinks: project.socialLinks,
  };
  const missing = Object.entries(kept).filter(([, value]) => value === undefined || (value === null)).map(([name]) => name).filter((name) => name !== 'donationTypeId');
  if (missing.length) {
    console.log(`::warning::The summary stays as it is: the console did not say ${missing.join(', ')}`);
    return;
  }
  if (APPLY) {
    await ask(client, 'update_project_details', { ...kept, summary: wanted });
  }
}

async function description(client) {
  const wanted = await text('description.md');
  const { html } = await ask(client, 'preview_markdown', { text: wanted, projectId: undefined });
  const now = await ask(client, 'get_project_description');
  const bare = (words) => String(words ?? '').replace(/\s+/g, ' ').trim();
  if (bare(now.description) === bare(html)) {
    console.log('description: already right');
    return;
  }
  const shown = [...wanted.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g), ...wanted.matchAll(/<iframe[^>]* src="([^"]+)"/g)].map(([, address]) => address);
  const lost = shown.filter((address) => !html.includes(address));
  if (lost.length) {
    stop(`CurseForge drops these pictures or films from the description: ${lost.join(', ')}`);
  }
  console.log(`description: ${APPLY ? 'changing' : 'would change'}, from ${bare(now.description).length} to ${bare(html).length} characters`);
  if (APPLY) {
    await ask(client, 'update_project_description', { description: wanted, format: 'markdown' });
  }
}

/** The film in a YouTube address, whatever the address looks like. */
const filmIn = (address) => (address ?? '').match(/(?:[?&]v=|youtu\.be\/|\/embed\/)([\w-]{6,})/)?.[1];

/** The one in the gallery that stands for a line of the plan. A film is known by its address, a picture by its title: until we give it one, that is its file name. */
function mine(shown, wanted) {
  if (wanted.youtube) {
    return shown.find((item) => filmIn(item.url) === filmIn(wanted.youtube));
  }
  const pictures = shown.filter((item) => !filmIn(item.url));
  const file = basename(wanted.file);
  return pictures.find((item) => item.title === wanted.title)
    ?? pictures.find((item) => item.title === file || item.title === basename(file, extname(file)));
}

/** The ones somebody added by hand stay, after ours. */
async function gallery(client) {
  const plan = JSON.parse(await text('gallery.json'));
  let shown = await ask(client, 'list_project_media');
  console.log(`gallery: ${shown.length} there now, ${plan.length} wanted`);
  const right = (item, wanted) => item && item.title === wanted.title && (item.description ?? '') === (wanted.description ?? '');
  for (const wanted of plan) {
    let there = mine(shown, wanted);
    if (right(there, wanted)) {
      continue;
    }
    console.log(`  ${APPLY ? '' : 'would '}${there ? 'correct the words of' : 'add'} «${wanted.title}»`);
    if (!APPLY) {
      continue;
    }
    if (!there) {
      if (wanted.youtube) {
        await ask(client, 'add_project_youtube_video', { youtubeUrl: wanted.youtube, title: wanted.title });
      } else {
        const outcome = await ask(client, 'add_project_images', { imagePaths: [join(ROOT, wanted.file)] });
        const refused = [outcome].flat().find((item) => item?.success === false);
        if (refused) {
          throw new Error(`${wanted.file}: ${refused.error ?? 'refused'}`);
        }
      }
      for (let look = 0; look < LOOKS && !there; look += 1) {
        if (look) {
          await wait(PAUSE);
        }
        shown = await ask(client, 'list_project_media');
        there = mine(shown, wanted);
      }
      if (!there) {
        throw new Error(`«${wanted.title}» was sent, but it does not show up in the gallery`);
      }
    }
    if (!right(there, wanted)) {
      await ask(client, 'update_project_media', { mediaId: there.id, title: wanted.title, description: wanted.description ?? '' });
      there.title = wanted.title;
      there.description = wanted.description ?? '';
    }
  }
  if (!APPLY) {
    return;
  }
  for (let look = 0; look < LOOKS; look += 1) {
    shown = await ask(client, 'list_project_media');
    if (plan.every((wanted) => right(mine(shown, wanted), wanted))) {
      break;
    }
    await wait(PAUSE);
  }
  const order = plan.map((wanted) => mine(shown, wanted)).filter(Boolean).map((item) => item.id);
  const now = shown.map((item) => item.id).filter((id) => order.includes(id));
  if (order.length && String(order) !== String(now)) {
    await ask(client, 'reorder_project_media', { mediaIds: order });
    console.log('gallery: in order');
  }
}

async function main() {
  if (!TOKEN || !Number.isInteger(PROJECT) || PROJECT <= 0) {
    stop('CURSEFORGE_TOKEN and CURSEFORGE_PROJECT_ID are needed: Settings, Secrets and variables, Actions');
  }
  const client = await connect();
  try {
    const project = await ask(client, 'get_project');
    if (project.slug !== SLUG) {
      stop(`Project ${PROJECT} is ${project.slug}, not ${SLUG}`);
    }
    console.log(`${project.name}, ${project.status}. ${APPLY ? 'Changing the page' : 'Only looking'}`);
    if (process.argv.includes('--fields')) {
      console.log(`fields: ${Object.keys(project).sort().join(', ')}`);
    }
    await description(client);
    await gallery(client);
    await summary(client, project);
  } finally {
    await client.close();
  }
  console.log(APPLY ? '::notice::The CurseForge page is up to date' : '::notice::Nothing was changed');
}

main().catch((error) => stop(error?.message ?? error));
