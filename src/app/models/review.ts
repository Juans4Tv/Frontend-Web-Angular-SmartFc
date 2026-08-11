export class Review {
    contenido: number;
    calidad: number;
    diseño: number;
    motivacion: number;
    sonido: number;

    get rating(): number {
        const notas = [this.contenido, this.calidad, this.diseño, this.motivacion, this.sonido];
        if (!notas.some(nota => typeof nota === 'number')) {
            return 0;
        }
        return parseFloat((notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2));
    }
}