import {test, expect} from '@playwright/test'

test('A página de envio abre', async({page}) =>{
 await page.goto('http://localhost:8765');
 await expect(page.getByRole('heading', {name: 'Seu pedido'})).toBeVisible();
});

// Os seletores deste arquivo se apoiam no que o cliente vê na tela: o papel do
// elemento, o rótulo do campo e o texto. Nunca em classe, id ou posição no HTML.
// Classe e id são organização interna do desenvolvedor — mudam numa arrumação de
// código sem o cliente perceber nada, e quebrariam o teste à toa. Já o texto de um
// botão é promessa feita ao usuário: se mudar, o teste tem que falhar mesmo.

test('A tela mostra os campos do pedido', async({page}) =>{
    await page.goto('http://localhost:8765');
    await expect(page.getByRole('button', {name: 'Escolher fotos'})).toBeVisible();
    await expect(page.getByLabel('ID do pedido')).toBeVisible();
    await expect(page.getByText('Escolha e enquadre as fotos')).toBeVisible();
});

test('A tela mostra modelo e tamanho do kit', async({page}) =>{
    await page.goto('http://localhost:8765/');
    await expect(page.getByText ('Modelo', {exact: true})).toBeVisible();
    await expect(page.getByText('Tamanho do kit')).toBeVisible();
});
