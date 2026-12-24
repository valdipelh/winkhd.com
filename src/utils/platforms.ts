export interface Platform {
 name: string;
 logo: string;
 urlTemplate: string;
 color: string;
}

export const platforms: Platform[] = [
 {
 name: 'Wink',
 logo: '/logos/Wink.png',
 urlTemplate: 'https://wink.ru/movies/{kpId}',
 color: '#e50914',
 },
 {
 name: 'Кинопоиск HD',
 logo: '/logos/Кинопоиск HD.png',
 urlTemplate: 'https://kinopoisk.ru/film/{kpId}/',
 color: '#f60',
 },
 {
 name: 'Okko',
 logo: '/logos/Okko.jpg',
 urlTemplate: 'https://okko.tv/film/{kpId}/',
 color: '#ff3d00',
 },
 {
 name: 'IVI',
 logo: '/logos/IVI.png',
 urlTemplate: 'https://www.ivi.ru/watch/{kpId}',
 color: '#e82c0d',
 },
 {
 name: 'Netflix',
 logo: '/logos/Netflix.png',
 urlTemplate: 'https://www.netflix.com/title/{imdbId}',
 color: '#e50914',
 },
 {
 name: 'Apple TV+',
 logo: '/logos/Apple TV+.png',
 urlTemplate: 'https://tv.apple.com/show/{imdbId}',
 color: '#000',
 },
 {
 name: 'Amazon Prime',
 logo: '/logos/Amazon Prime Video.jpg',
 urlTemplate: 'https://www.amazon.com/dp/{imdbId}',
 color: '#00a8e1',
 },
 {
 name: 'START',
 logo: '/logos/START.jpg',
 urlTemplate: 'https://start.ru/watch/{kpId}',
 color: '#ffcc00',
 },
 {
 name: 'Premier',
 logo: '/logos/Premier.png',
 urlTemplate: 'https://premier.one/show/{kpId}',
 color: '#7b1fa2',
 },
 {
 name: 'Амедиатека',
 logo: '/logos/Амедиатека.png',
 urlTemplate: 'https://amediateka.ru/film/{kpId}',
 color: '#1a237e',
 },
];

export function getPlatformUrl(platform: Platform, kpId: string, imdbId: string): string {
 return platform.urlTemplate
 .replace('{kpId}', kpId)
 .replace('{imdbId}', imdbId.replace('tt', ''));
}