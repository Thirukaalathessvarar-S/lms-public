// a category is free text from the staff , a word inside it picks the icon
const iconWords = [
    {words:['crypto' , 'bitcoin' , 'blockchain'] , icon:'fa-solid fa-coins'},
    {words:['forex' , 'currency'] , icon:'fa-solid fa-money-bill-transfer'},
    {words:['option' , 'future' , 'derivative'] , icon:'fa-solid fa-code-branch'},
    {words:['stock' , 'equity' , 'share'] , icon:'fa-solid fa-arrow-trend-up'},
    {words:['technical' , 'chart'] , icon:'fa-solid fa-chart-column'},
    {words:['fundamental' , 'analysis'] , icon:'fa-solid fa-magnifying-glass-chart'},
    {words:['risk' , 'psychology'] , icon:'fa-solid fa-scale-balanced'},
    {words:['program' , 'code' , 'python' , 'data' , 'algo' , 'web'] , icon:'fa-solid fa-laptop-code'},
    {words:['business' , 'finance' , 'invest' , 'money'] , icon:'fa-solid fa-briefcase'},
    {words:['design' , 'art'] , icon:'fa-solid fa-palette'},
    {words:['language' , 'english'] , icon:'fa-solid fa-language'}
];

export function categoryIcon(category:string){
    const text = category.toLowerCase();
    return iconWords.find((item)=>item.words.some((word)=>text.includes(word)))?.icon ?? 'fa-solid fa-chart-line';
}
