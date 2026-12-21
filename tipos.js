'use strict';
// What kind of site a shortcut opens. Works with what is already saved: no request leaves the browser.
const tipoDoSite=(()=>{
const nomes={curso:'Cursos e estudo',codigo:'Programação',ia:'Inteligência artificial',social:'Redes sociais',mensagem:'Mensagens e e-mail',video:'Vídeo e cinema',musica:'Música',compras:'Compras',jogos:'Jogos',noticias:'Notícias',arquivos:'Arquivos e downloads'};
const sites={
 curso:'fgv.br unicesumar.edu.br unicesumar.com.br cervejaemalte.com.br coursera.org udemy.com edx.org khanacademy.org alura.com.br dio.me rocketseat.com.br estacio.br anhanguera.com unopar.com.br uninter.com descomplica.com.br hotmart.com brightspace.com instructure.com moodle.org classroom.google.com duolingo.com senai.br sebrae.com.br ev.org.br cursoemvideo.com usp.br unicamp.br ufba.br uneb.br skillshare.com domestika.org brasilescola.uol.com.br todamateria.com.br quizlet.com ted.com scholar.google.com wikipedia.org',
 codigo:'github.com gitlab.com bitbucket.org stackoverflow.com developer.mozilla.org addons.mozilla.org npmjs.com pypi.org python.org codepen.io codesandbox.io stackblitz.com replit.com vercel.com netlify.com docker.com kaggle.com leetcode.com hackerrank.com w3schools.com dev.to arduino.cc espressif.com platformio.org wokwi.com kernel.org fedoraproject.org ubuntu.com archlinux.org cloudflare.com firebase.google.com console.cloud.google.com aws.amazon.com azure.com visualstudio.com jetbrains.com localhost',
 ia:'chatgpt.com openai.com claude.ai anthropic.com gemini.google.com aistudio.google.com notebooklm.google.com copilot.microsoft.com perplexity.ai deepseek.com grok.com x.ai mistral.ai huggingface.co midjourney.com poe.com elevenlabs.io cursor.com runwayml.com leonardo.ai meta.ai manus.im ollama.com lmstudio.ai',
 social:'facebook.com instagram.com x.com twitter.com tiktok.com linkedin.com threads.net threads.com reddit.com pinterest.com snapchat.com bsky.app mastodon.social tumblr.com quora.com',
 mensagem:'whatsapp.com telegram.org t.me discord.com slack.com teams.microsoft.com messenger.com mail.google.com gmail.com outlook.com outlook.live.com outlook.office.com mail.yahoo.com proton.me signal.org zoom.us meet.google.com chat.google.com',
 video:'youtube.com youtu.be netflix.com primevideo.com disneyplus.com max.com hbomax.com globoplay.globo.com globo.com twitch.tv kick.com vimeo.com crunchyroll.com paramountplus.com tv.apple.com pluto.tv mubi.com letterboxd.com imdb.com justwatch.com adorocinema.com dailymotion.com jellyfin.org stremio.com',
 musica:'spotify.com music.youtube.com deezer.com soundcloud.com music.apple.com tidal.com letras.mus.br cifraclub.com.br last.fm bandcamp.com shazam.com palcomp3.com.br',
 compras:'mercadolivre.com.br mercadolibre.com amazon.com amazon.com.br shopee.com.br olx.com.br magazineluiza.com.br magalu.com.br americanas.com.br aliexpress.com shein.com casasbahia.com.br kabum.com.br pichau.com.br terabyteshop.com.br netshoes.com.br centauro.com.br temu.com ebay.com enjoei.com.br ifood.com.br pelando.com.br buscape.com.br zoom.com.br dafiti.com.br leroymerlin.com.br',
 jogos:'lichess.org chess.com steampowered.com steamcommunity.com epicgames.com xbox.com playstation.com nintendo.com roblox.com minecraft.net ea.com riotgames.com leagueoflegends.com gog.com itch.io nuuvem.com poki.com clickjogos.com.br ign.com',
 noticias:'g1.globo.com oglobo.globo.com noticias.uol.com.br folha.uol.com.br estadao.com.br cnnbrasil.com.br metropoles.com bahianoticias.com.br correio24horas.com.br atarde.com.br',
 arquivos:'thepiratebay.org archive.org sourceforge.net drive.google.com dropbox.com mega.nz mega.io onedrive.live.com 1drv.ms wetransfer.com mediafire.com flathub.org icloud.com softonic.com'
};
const exact=new Map(Object.entries(sites).flatMap(([k,l])=>l.split(' ').map(h=>[h,k])));
// Whole words of the address and of the name, for sites outside the list.
const words=Object.entries({curso:'curso cursos escola faculdade universidade aula aulas ead estudo estudos campus learn course courses college university',mensagem:'mail email webmail correio chat mensagens',codigo:'git dev code codigo programacao developer developers api docs esp32 arduino linux',ia:'ai ia gpt llm chatbot',musica:'musica musicas music radio podcast',video:'tv video videos filme filmes cine cinema series anime stream',compras:'loja lojas shop store compras compre oferta ofertas outlet',jogos:'game games jogo jogos xadrez chess play',arquivos:'download downloads torrent nuvem cloud arquivos files nas',social:'social forum rede',noticias:'noticias noticia jornal news'}).map(([k,l])=>[k,new Set(l.split(' '))]);
const split=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/);
const casa=url=>{try{return new URL(url).hostname.toLowerCase().replace(/\.$/,'')}catch{return ''}},dentro=(host,de)=>host===de||host.endsWith('.'+de);
function doEndereco(url,name=''){
 const host=casa(url);if(!host)return '';
 // Only these two sections of the BBC are news.
 if(dentro(host,'bbc.com')&&/^\/(?:news|portuguese)(?:\/|$)/.test(new URL(url).pathname))return 'noticias';
 for(let h=host;h;h=h.includes('.')?h.slice(h.indexOf('.')+1):'')if(exact.has(h))return exact.get(h);
 if(/\.edu(\.[a-z]{2})?$/.test(host))return 'curso';
 const bag=new Set([...split(host),...split(name)]);return words.find(([,set])=>[...set].some(w=>bag.has(w)))?.[0]||'';
}
// The choice made in the editor wins. A folder takes the kind of most of what it holds.
function de(t,items=[]){
 if(!t)return '';if(t.tipo)return t.tipo in nomes?t.tipo:'';if(t.url)return doEndereco(t.url,t.name);
 const n={};for(const x of items)if(x.parent===t.id){const k=de(x);if(k)n[k]=(n[k]||0)+1}return Object.entries(n).sort((a,b)=>b[1]-a[1])[0]?.[0]||'';
}
// Which set of scenes a shortcut calls: its kind, except for TikTok, which is a social network with dances of its own.
// Every trigger asks here, so a choice made by hand, "Nenhum" included, is always respected.
function repertorio(t,items){const k=de(t,items);return k==='social'&&t.url&&dentro(casa(t.url),'tiktok.com')?'tiktok':k}
return {nomes,de,doEndereco,repertorio};
})();
