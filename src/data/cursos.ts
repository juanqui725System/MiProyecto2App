import { ref } from 'vue';

export interface Curso {
  id: number;
  nombre: string;
  paralelo: string;
  nivel: number;
}

export const cursos = ref<Curso[]>([]);
export const nombresCursos = ['Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto', 'Sexto'];
export const paralelos = ['A', 'B', 'C', 'D', 'E', 'F'];
