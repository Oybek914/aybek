// Saytlar ikki joydan olinadi:
//  1) src/sites.json — admin paneldan "sites.json ni yuklab olish" bilan olingan fayl (hamma ko'radi)
//  2) quyidagi BASE — qo'lda yozmoqchi bo'lsangiz: {id:'pizza',u:'https://...',t:'Nomi',d:'Tavsif',g:'React, Tailwind',img:'/sites/pizza.jpg'}
import extra from './sites.json';
const BASE=[];
export const SITES=[...BASE,...extra];
