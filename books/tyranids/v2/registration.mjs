/** One Tyranids configuration shared by the main and isolated V2 hosts. */
export const registration=Object.freeze({
  id:'tyranids',title:'Tyranids',assetBaseURL:new URL('./',import.meta.url).href,
  home:Object.freeze({shelf:Object.freeze({id:'xenos',title:'Xenos',subtitle:'Alien armies',order:40}),
    cover:new URL('../../../assets/tyranids-cover-480.webp?wh-pwa=265e9f9d08f16e29',import.meta.url).href,coverAlt:'Tyranids cover',coverFit:'cover',
    accent:'#c9a4e8',label:'Interactive army book',order:10}),
  styles:[new URL('./theme.css?wh-pwa=265e9f9d08f16e29',import.meta.url).href],
  routeAliases:[],
  async loadPayload(){
    const response=await fetch(new URL('./generated/app-presentation.json?wh-pwa=265e9f9d08f16e29',import.meta.url));
    if(!response.ok)throw new Error('Tyranids V2 presentation unavailable');
    return response.json();
  },
  async createRoster(options){return (await import('./roster-boot.mjs?wh-pwa=265e9f9d08f16e29')).createBrowserRoster(options);}
});
