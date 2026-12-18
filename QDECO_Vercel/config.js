// Dados do cliente. Para outro cliente ou para mudar preços, edita só este ficheiro.
// u:'kg' = vende-se ao kg (passo de 0,5 kg) · u:'saco' = pacote de 5 kg (passo de 5 kg)
// cut:1 = foto recortada sobre fundo de brasa · pos = enquadramento da foto
window.CONFIG={
  whatsapp:'258845727239',            // número dos pedidos, só dígitos, com 258 (CONFIRMAR com o cliente)
  telefone:'+258 84 572 7239',        // como aparece escrito na página
  mapa:'Condomínio ZPT Maputo',       // pesquisa do Google Maps (trocar pelo pin exacto quando houver)
  produtos:[
 {id:'alcatra',n:'Alcatra com picanha',p:950,u:'kg',img:'images/alcatra.webp?v=181226'},
 {id:'alcatraf',n:'Alcatra fatiada',p:1150,u:'kg',img:'images/alcatraf.webp?v=181226'},
 {id:'picanha',n:'Picanha pura',p:1650,u:'kg',img:'images/picanha.webp?v=181226'},
 {id:'tbone',n:"T'bone",p:900,u:'kg',img:'images/tbone.webp?v=181226'},
 {id:'chuck',n:'Chuck',p:750,u:'kg',img:'images/chuck.webp?v=181226'},
 {id:'chp',n:'Chouriço de porco fumado',p:1150,u:'kg',img:'images/chp.webp?v=181226'},
 {id:'chv',n:'Chouriço de vaca fumado',p:1250,u:'kg',img:'images/chv.webp?v=181226',pos:'50% 58%'},
 {id:'barriga',n:'Barriga de porco',p:750,u:'kg',img:'images/barriga.webp?v=181226',pos:'50% 50%'},
 {id:'bcurta',n:'Babalaza curta',p:650,u:'kg',img:'images/bcurta.webp?v=181226'},
 {id:'bcomp',n:'Babalaza comprida',p:750,u:'kg',img:'images/bcomp.webp?v=181226'},
 {id:'coxas',n:'Coxas de frango',p:2200,u:'saco',img:'images/coxas.webp?v=181226'},
 {id:'asas',n:'Asinhas',p:2200,u:'saco',img:'images/asas.webp?v=181226'},
 {id:'bife',n:'Bife prego',p:900,u:'kg',img:'images/bife.webp?v=181226'}
  ]
};
