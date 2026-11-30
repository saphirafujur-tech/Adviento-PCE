// Aperturas de diciembre de 2026 según el horario facilitado por la profesora.
// Los números de ventana conservan su correspondencia con las tarjetas impresas.
const OPENINGS = {
  1: {date:'2026-12-03'}, 2: {date:'2026-12-02'},
  3: {date:'2026-12-02'}, 4: {date:'2026-12-01'},
  5: {date:'2026-12-01'}, 6: {date:'2026-12-02'},
  7: {date:'2026-12-02'}, 8: {date:'2026-12-01'},
  9: {date:'2026-12-03'}, 10: {date:'2026-12-03'},
 11: {date:'2026-12-10'}, 12: {date:'2026-12-09'},
 13: {date:'2026-12-09'}, 14: {date:'2026-12-09'},
 15: {date:'2026-12-09'}, 16: {date:'2026-12-09'},
 17: {date:'2026-12-09'}, 18: {date:'2026-12-10'},
 19: {date:'2026-12-10'}, 20: {date:'2026-12-10'},
 21: {date:'2026-12-15',host:'Biología · Y12'},
 22: {date:'2026-12-16',host:'Matemáticas CCSS · Y12'},
 23: {date:'2026-12-17',host:'Física · Y13'},
 24: {date:'2026-12-18',host:'Biología · Y13'}
};
const CLASS_DAYS = {
 'Matemáticas II · Y12':[4,5], 'Matemáticas CCSS · Y12':[3,4],
 'Física · Y12':[3,5], 'Química · Y12':[1,2,3], 'Biología · Y12':[2,3],
 'Matemáticas II · Y13':[1,3], 'Matemáticas CCSS · Y13':[1,3],
 'Física · Y13':[2,4], 'Química · Y13':[4,5], 'Biología · Y13':[4,5]
};
function openingLabel(date,short=false){
 return new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',weekday:short?'short':'long',day:'numeric',month:short?'short':'long'}).format(new Date(date+'T12:00:00Z'));
}

// Orden de las clases dentro de cada jornada (la imagen no incluye horas).
[[4,8,5],[2,6,3,7],[1,10,9],[12,14,16,13,17,15],[11,18,20,19],[21],[22],[23],[24]].forEach(ids=>ids.forEach((id,position)=>{OPENINGS[id].order=position;}));
