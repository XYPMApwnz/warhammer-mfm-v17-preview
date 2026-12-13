/** Isolated registration only; the main application registry is unchanged. */
export const registration=Object.freeze({
  id:'tau-empire',title:'T’au Empire',assetBaseURL:new URL('./',import.meta.url).href,
  home:Object.freeze({shelf:Object.freeze({id:'xenos',title:'Xenos',subtitle:'Alien armies',order:40}),
    cover:new URL('../assets/tau-empire-cover-800.webp?wh-pwa=21ae2ae66d408265',import.meta.url).href,coverAlt:'T’au Empire cover',coverFit:'cover',
    accent:'#77cbd0',label:'Interactive army book',order:20}),
  styles:[new URL('./theme.css?wh-pwa=21ae2ae66d408265',import.meta.url).href],routeAliases:[],
  async loadPayload(){const response=await fetch(new URL('./generated/app-presentation.json?wh-pwa=21ae2ae66d408265',import.meta.url));
    if(!response.ok)throw new Error('T’au V2 presentation unavailable');return response.json();},
  async createRoster(options){return (await import('./roster-boot.mjs?wh-pwa=21ae2ae66d408265')).createBrowserRoster(options);}
});
