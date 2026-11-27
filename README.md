# Vini Goiano

Portfólio musical estático, independente do projeto VINIX, preparado para publicação pelo GitHub Pages.

## Publicação

- Repositório: `vinigoiano/vinigoiano.github.io`
- Tipo: GitHub Pages de organização
- URL: <https://vinigoiano.github.io/>
- Caminhos de imagens, scripts, press kit e contato são relativos à raiz do domínio (`./`).

### Ativar o Pages

No repositório da organização, abra **Settings → Pages → Build and deployment** e selecione **GitHub Actions** como fonte. O workflow em `.github/workflows/pages.yml` publica a branch `main`.

Depois de ativar, acione o workflow em **Actions → Deploy portfolio to GitHub Pages → Run workflow** ou faça um novo push. O primeiro deploy no repositório anterior ocorreu antes da transferência; habilite o Pages neste repositório da organização.

### Publicar alterações futuras

Na pasta local do projeto, salve suas alterações e execute:

```sh
git add -A
git commit -m "Atualiza portfólio"
git push
```

O commit cria uma versão local; o `git push` envia essa versão ao GitHub e inicia a publicação automática.

## Atualizar conteúdo

Edite [`data.js`](./data.js):

- `contact`: WhatsApp, e-mail, Instagram e link da VINIX.
- `videos`: adicione objetos `{ title, url, category, description, thumbnail }`. `url` aceita links YouTube (`watch`, `youtu.be`, `shorts`, `embed`), arquivos `.mp4`, `.webm`, `.ogg` ou outro link que será aberto em nova aba. `thumbnail` é opcional; coloque uma imagem do projeto em `assets/images/` e use, por exemplo, `./assets/images/video-capa.jpg`.
- `repertoire`: edite os gêneros e descrições; a lista não contém nomes de músicas inventados.

Para materiais promocionais, coloque o PDF em `assets/press-kit/press-kit-vini-goiano.pdf` ou ajuste os dois links correspondentes em `index.html`. Fotos adicionais podem ser adicionadas em `assets/images/`. O retrato usado no site veio da fotografia oficial presente no press kit enviado; o logo VG também veio dos materiais enviados.

O cartão para celular está em `assets/contact/vini-goiano.vcf`. Atualize seus campos se mudar o telefone, e-mail ou Instagram e mantenha-os sincronizados com `data.js`.

## Desenvolvimento local

Abra `index.html` diretamente ou inicie um servidor estático na pasta do projeto, por exemplo:

```sh
python3 -m http.server 8000
```

Então acesse <http://localhost:8000/>.
