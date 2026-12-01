'use strict';
// O menu não pode aparecer antes de o sistema confirmar que a pessoa está logada.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const ler=f=>fs.readFileSync(path.join(__dirname,'../public',f),'utf8');

test('login: a página já abre com o menu escondido (sem piscar antes da tela de login)',()=>{
 assert.match(ler('index.html'),/<body class="auth">/);
 assert.match(ler('style.css'),/body\.auth>aside,body\.auth>\.shell\{display:none\}/);
 // O menu só é mostrado depois que a sessão foi confirmada e os dados carregados.
 const js=ler('auth.js'),i=js.indexOf("window.atsInitial=await api('/api/state')");
 assert.ok(i>0&&js.indexOf("document.body.classList.remove('auth')")>i);
});
