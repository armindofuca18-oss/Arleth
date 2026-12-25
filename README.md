# O Universo Criado Para Ti

Um presente para o telemóvel: uma caixa de presente que se abre para um universo com 5 planetas (fotos, carta, música, surpresas e sonhos) e um presente final.

**Não precisas de mexer em código.** Tudo o que é pessoal (fotos, carta, música, mensagens, datas) faz-se dentro da própria app, no telemóvel.

## 1. Pôr no ar (só tu fazes isto, uma vez)

1. Cria uma conta em github.com e um repositório novo (pode ser público: **não há nada pessoal no código**).
2. Carrega para lá todos os ficheiros desta pasta (menos `node_modules`). No site do GitHub: «Add file» → «Upload files».
3. Em vercel.com entra com a conta do GitHub, escolhe «Add New… → Project» e importa o repositório.
   - Framework: **Vite**. Build command: `npm run build`. Output: `dist`. (A Vercel já preenche isto.)
4. Carrega em «Deploy». No fim recebes um link, por exemplo `https://o-teu-universo.vercel.app`.

## 2. Criar o presente (no teu telemóvel, no Chrome)

1. Abre o link. Toca em **«Criar o meu presente»** (ou no lápis ✏️ no canto de cima).
2. Preenche, secção a secção: nomes e data, fotos (da galeria), carta, música (do telemóvel), surpresas, sonhos, mensagem do dia e presente final.
   Tudo fica guardado sozinho neste telemóvel.
3. Abre a secção **«Enviar este presente»**. Escreve uma **palavra-passe** (3 ou 4 palavras só vossas) e uma **dica**, e toca em «Enviar presente». Escolhe o WhatsApp e envia o ficheiro a ela.

## 3. Ela abre o presente

1. Abre o mesmo link no telemóvel dela (Chrome) e toca em **«Recebi um presente»**.
2. Escolhe o ficheiro `Presente-Universo.json` que lhe enviaste. Escreve a palavra-passe.
3. No Chrome do Android: menu ⋮ → **«Instalar app»**. Fica no ecrã inicial e abre também sem internet.

Depois disso **ela também pode** tocar no lápis ✏️ e acrescentar as suas fotos, cartas e músicas quando quiser. Fica guardado no telemóvel dela.

## 4. Mudar alguma coisa depois

Abre o lápis ✏️, muda, e toca em «Enviar presente» outra vez. Ela abre o novo ficheiro em «Abrir um presente recebido» (dentro do lápis) e escolhe:

- **Juntar com o que já tenho:** ficam as fotos, surpresas, sonhos e mensagens do dia dos dois lados, sem repetir. Os textos do ficheiro novo (carta, nomes, mensagem final) atualizam os dela. É o que deves usar.
- **Substituir tudo:** apaga o que ela tinha e fica só o teu ficheiro.

Não precisas de publicar nada de novo.

No primeiro uso, quem já abriu a caixa de presente pode tocar em «Ir direto ao universo».

## Bom saber

- **Onde fica guardado:** só no telemóvel (não há servidor nem conta). Se ela limpar os dados do Chrome ou desinstalar a app, perde o que acrescentou. Guarda o ficheiro do presente como cópia de segurança.
- **Palavra-passe:** protege o ficheiro com cifra forte (AES-256). Usa 3 ou 4 palavras. Datas e nomes curtos adivinham-se. A **dica é pública**. Envia a palavra-passe por outro canal, não junto com o ficheiro.
- **Música de fundo:** a música que puseres em ✏️ → Música (a «Wildflower», já dentro da app em `src/assets/fundo-do-universo.mp3`) é o único som da app e toca em ciclo, bem presente, desde a caixa de presente e por todo o universo. O planeta da Música tem uma lista própria (`music.tracks`, ficheiros em `src/assets/musicas/`): ela escolhe uma música e o vinil toca-a; enquanto toca, o fundo do universo faz pausa, e ao sair do planeta a lista pára e o fundo volta. Ao acabar uma música, passa à seguinte. As músicas da lista guardam-se no telemóvel à medida que ela as ouve (para ouvir sem internet, basta tê-las ouvido uma vez). A app não gera nenhum som próprio (sem melodia, toques ou efeitos): ela pode trocar o fundo em ✏️ → Música de fundo do universo e acrescentar músicas à lista em ✏️ → Músicas do planeta. **Atenção:** como a música vai dentro do projeto, cria o repositório do GitHub como **privado** (a Vercel funciona na mesma com repositórios privados). Num repositório público a música seria pública. O botão de som liga e desliga tudo.
  - Para repetir sem se notar a emenda, usa um trecho de 1 a 1,5 minutos que acabe como começa. Não ponhas músicas comerciais no repositório do GitHub, que é público: carrega-as só pela app, no telemóvel.
- **Sem limites da app:** podes pôr as fotos, cartas, surpresas e músicas que quiseres, e ela também. Só depende do espaço livre do telemóvel. As fotos são reduzidas sozinhas para ocupar menos. Se um presente ficar tão grande que o telemóvel não consiga preparar o ficheiro para enviar, a app avisa em português.
- **Cópia de segurança:** quando alguém acrescenta coisas, aparece um aviso «Guarda uma cópia do presente» com o botão «Guardar cópia».
- **Atualizações:** se publicares uma versão nova, aparece «Há uma versão nova do Universo» com o botão «Atualizar». Depois de instalada, a app também abre sem internet.
- **Segurança:** o site só carrega ficheiros dele próprio (política de segurança no `vercel.json`) e um ficheiro de presente nunca pode fazer o telemóvel contactar outros servidores.
- **Palavra-passe:** não há como recuperá-la. Se ela a esquecer, só tu podes enviar o presente outra vez.
- **Letras:** estão dentro do projeto, por isso aparecem iguais sem internet.
- **Mensagem do dia:** muda todos os dias. O botão «Lembrar-me todos os dias» cria um evento de calendário diário (o aviso vem do calendário, não há notificações push).
- **Sem 3D:** em telemóveis muito fracos abre uma versão simples. O botão ✨ no canto alterna.
- **Acessibilidade:** respeita «reduzir movimento» do telemóvel e o botão «voltar» do Android e a tecla Escape fecham os painéis e o editor.

## Para quem programa (opcional)

- Corre localmente com `npm install` e `npm run dev`. Build: `npm run build`.
- Os textos de exemplo estão em `src/config/content.ts`.
- Não há servidor nem contas: tudo o que a pessoa personaliza fica no telemóvel dela.

### Testes e verificação automática

- `npm run typecheck`: confirma os tipos.
- `npm test`: testes rápidos da cifra, da palavra-passe, da validação de ficheiros recebidos e da junção de dados.
- `npm run test:e2e`: abre a app num Android simulado e testa: criar um presente, guardar dezenas de fotos e uma música de 14 MB, enviar com palavra-passe e abrir noutro telemóvel, juntar e substituir presentes, saltar a caixa, «Voltar» e Escape, abrir sem internet, recuperar de uma falha da placa gráfica, e tudo isto com a política de segurança do site ligada. Precisa de `npx playwright install chromium` na primeira vez.
- No GitHub, o ficheiro `.github/workflows/ci.yml` corre tudo isto sozinho a cada alteração.
- O 3D ajusta a resolução sozinho se o telemóvel começar a perder fluidez.

O que os testes automáticos não conseguem ver (placa gráfica real, som, WhatsApp) está em `TESTE-NO-TELEMOVEL.md`: uma lista de 15 minutos para fazeres no telemóvel dela antes de enviares o link.
