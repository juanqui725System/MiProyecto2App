<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Estudiantes</ion-title>
        <ion-buttons slot="end">
          <ion-button class="home-button" @click="volverAlInicio">
            <ion-icon :icon="homeOutline" slot="start" />
            Inicio
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="students-content">
      <main class="page-container">
        <section class="page-heading">
          <div>
            <p class="eyebrow">GESTIÓN ACADÉMICA</p>
            <h1>Directorio de estudiantes</h1>
            <p class="subtitle">Administra y consulta la información de tus estudiantes.</p>
          </div>
          <ion-button class="add-button" @click="modalAbierto = true">
            <ion-icon :icon="personAddOutline" slot="start" />
            Nuevo estudiante
          </ion-button>
        </section>

        <section class="summary-card" aria-label="Resumen de estudiantes">
          <div class="summary-icon"><ion-icon :icon="peopleOutline" /></div>
          <div>
            <span class="summary-label">Estudiantes registrados</span>
            <strong class="summary-count">{{ estudiantes.length }}</strong>
          </div>
        </section>

        <section v-if="estudiantes.length" class="student-grid" aria-label="Lista de estudiantes">
          <article v-for="estudiante in estudiantes" :key="estudiante.id" class="student-card">
            <div class="card-topline">
              <div class="avatar">{{ iniciales(estudiante.nombre) }}</div>
              <span class="status"><span class="status-dot"></span>Activo</span>
            </div>
            <h2>{{ estudiante.nombre }}</h2>
            <p class="student-detail"><ion-icon :icon="mailOutline" />{{ estudiante.correo }}</p>
            <div class="course-chip"><ion-icon :icon="schoolOutline" />{{ estudiante.curso }}</div>
          </article>
        </section>

        <section v-else class="empty-state">
          <div class="empty-icon"><ion-icon :icon="peopleOutline" /></div>
          <h2>Aún no hay estudiantes</h2>
          <p>Agrega el primer estudiante para comenzar a crear tu directorio.</p>
          <ion-button fill="outline" @click="modalAbierto = true">
            <ion-icon :icon="personAddOutline" slot="start" />Agregar estudiante
          </ion-button>
        </section>
      </main>

      <ion-modal :is-open="modalAbierto" @didDismiss="limpiarFormulario">
        <ion-header>
          <ion-toolbar>
            <ion-title>Nuevo estudiante</ion-title>
            <ion-buttons slot="end">
              <ion-button aria-label="Cerrar" @click="modalAbierto = false">
                <ion-icon :icon="closeOutline" />
              </ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="modal-content">
          <form class="student-form" @submit.prevent="agregarEstudiante">
            <div class="form-intro">
              <div class="form-icon"><ion-icon :icon="personAddOutline" /></div>
              <p>Completa los datos para registrar al estudiante.</p>
            </div>
            <ion-item class="form-field">
              <ion-label position="stacked">Nombre completo</ion-label>
              <ion-input v-model="formulario.nombre" placeholder="Ej. Ana Pérez" required />
            </ion-item>
            <ion-item class="form-field">
              <ion-label position="stacked">Correo electrónico</ion-label>
              <ion-input v-model="formulario.correo" type="email" placeholder="ana@correo.com" required />
            </ion-item>
            <ion-item class="form-field">
              <ion-label position="stacked">Curso y paralelo</ion-label>
              <ion-select
                v-model="formulario.cursoId"
                placeholder="Selecciona un curso"
                interface="popover"
                :disabled="!cursos.length"
                required
              >
                <ion-select-option v-for="curso in cursos" :key="curso.id" :value="curso.id">
                  {{ curso.nombre }} - Paralelo {{ curso.paralelo }}
                </ion-select-option>
              </ion-select>
            </ion-item>
            <p v-if="!cursos.length" class="no-courses-hint">Primero registra cursos para poder asignarlos.</p>
            <div class="form-actions">
              <ion-button fill="clear" color="medium" type="button" @click="modalAbierto = false">Cancelar</ion-button>
              <ion-button class="save-button" type="submit">
                <ion-icon :icon="personAddOutline" slot="start" />Guardar estudiante
              </ion-button>
            </div>
          </form>
        </ion-content>
      </ion-modal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonModal,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
} from '@ionic/vue';
import {
  closeOutline,
  homeOutline,
  mailOutline,
  peopleOutline,
  personAddOutline,
  schoolOutline,
} from 'ionicons/icons';
import { useRouter } from 'vue-router';
import { cursos } from '@/data/cursos';

interface Estudiante {
  id: number;
  nombre: string;
  correo: string;
  curso: string;
}

const router = useRouter();
const estudiantes = ref<Estudiante[]>([]);
const modalAbierto = ref(false);
const formulario = reactive({ nombre: '', correo: '', cursoId: 0 });

const volverAlInicio = () => router.push('/home');

const iniciales = (nombre: string) =>
  nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toLocaleUpperCase())
    .join('');

const limpiarFormulario = () => {
  formulario.nombre = '';
  formulario.correo = '';
  formulario.cursoId = 0;
  modalAbierto.value = false;
};

const agregarEstudiante = () => {
  estudiantes.value.unshift({
    id: Date.now(),
    nombre: formulario.nombre.trim(),
    correo: formulario.correo.trim(),
    curso: etiquetaCurso(formulario.cursoId),
  });
  limpiarFormulario();
};

const etiquetaCurso = (cursoId: number) => {
  const curso = cursos.value.find((item) => item.id === cursoId);
  return curso ? `${curso.nombre} - Paralelo ${curso.paralelo}` : '';
};
</script>

<style scoped>
.students-content {
  --background: #f5f7fb;
}

.page-container {
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 36px 24px 48px;
}

.page-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 28px;
}

.eyebrow {
  margin: 0 0 8px;
  color: var(--ion-color-primary);
  font-size: 0.72rem;
  font-weight: 750;
  letter-spacing: 0.12em;
}

h1 {
  margin: 0;
  color: #17243a;
  font-size: clamp(1.6rem, 3vw, 2.15rem);
  font-weight: 750;
  letter-spacing: -0.035em;
}

.subtitle {
  margin: 9px 0 0;
  color: #69778c;
  font-size: 0.98rem;
}

.add-button,
.save-button {
  --border-radius: 12px;
  --box-shadow: 0 5px 14px rgba(var(--ion-color-primary-rgb), 0.2);
  min-height: 46px;
  font-weight: 650;
  text-transform: none;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 15px;
  width: fit-content;
  min-width: 230px;
  padding: 18px 22px;
  background: #fff;
  border: 1px solid #e9edf4;
  border-radius: 16px;
  box-shadow: 0 5px 18px rgba(30, 50, 80, 0.04);
}

.summary-icon,
.empty-icon,
.form-icon {
  display: grid;
  place-items: center;
  color: var(--ion-color-primary);
  background: #edf3ff;
  border-radius: 14px;
}

.summary-icon {
  width: 48px;
  height: 48px;
  font-size: 24px;
}

.summary-label,
.summary-count {
  display: block;
}

.summary-label {
  color: #738097;
  font-size: 0.8rem;
}

.summary-count {
  margin-top: 3px;
  color: #17243a;
  font-size: 1.45rem;
  line-height: 1.2;
}

.student-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 255px), 1fr));
  gap: 18px;
  margin-top: 24px;
}

.student-card {
  padding: 22px;
  background: #fff;
  border: 1px solid #e9edf4;
  border-radius: 18px;
  box-shadow: 0 6px 20px rgba(30, 50, 80, 0.045);
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.student-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(30, 50, 80, 0.09);
}

.card-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.avatar {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  color: #315cb5;
  background: linear-gradient(145deg, #eaf0ff, #dce7ff);
  border-radius: 16px;
  font-size: 1rem;
  font-weight: 750;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  color: #24784e;
  background: #eaf7ef;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 650;
}

.status-dot {
  width: 7px;
  height: 7px;
  background: #36a269;
  border-radius: 50%;
}

.student-card h2 {
  overflow: hidden;
  margin: 19px 0 12px;
  color: #1c2b42;
  font-size: 1.08rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.student-detail,
.course-chip {
  display: flex;
  align-items: center;
  gap: 8px;
}

.student-detail {
  overflow: hidden;
  margin: 0;
  color: #738097;
  font-size: 0.85rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.student-detail ion-icon,
.course-chip ion-icon {
  flex: 0 0 auto;
  font-size: 17px;
}

.course-chip {
  width: fit-content;
  max-width: 100%;
  margin-top: 17px;
  padding: 8px 10px;
  overflow: hidden;
  color: #495b78;
  background: #f3f6fa;
  border-radius: 9px;
  font-size: 0.8rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 26px;
  padding: 52px 24px;
  text-align: center;
  background: #fff;
  border: 1px dashed #d8e0ec;
  border-radius: 18px;
}

.empty-icon {
  width: 64px;
  height: 64px;
  font-size: 30px;
}

.empty-state h2 {
  margin: 18px 0 7px;
  color: #1c2b42;
  font-size: 1.15rem;
}

.empty-state p {
  max-width: 370px;
  margin: 0 0 18px;
  color: #738097;
  line-height: 1.5;
}

.modal-content {
  --background: #f8f9fc;
}

.student-form {
  width: min(520px, 100%);
  margin: 0 auto;
  padding: 28px 24px 32px;
}

.form-intro {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
}

.form-icon {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  font-size: 23px;
}

.form-intro p {
  margin: 0;
  color: #69778c;
  font-size: 0.92rem;
  line-height: 1.45;
}

.form-field {
  margin-bottom: 14px;
  --background: #fff;
  --border-color: #e4e9f1;
  --border-radius: 12px;
  --inner-border-width: 0;
  --padding-start: 14px;
  --padding-end: 14px;
  --min-height: 72px;
  border: 1px solid #e4e9f1;
  border-radius: 12px;
}

.form-field ion-label {
  margin-bottom: 5px;
  color: #4d5c73;
  font-size: 0.82rem;
  font-weight: 650;
}

.form-field ion-input {
  --color: #1c2b42;
  --placeholder-color: #a0aabc;
  font-size: 0.93rem;
}

.form-field ion-select {
  width: 100%;
  color: #1c2b42;
  font-size: 0.93rem;
}

.no-courses-hint {
  margin: -5px 2px 14px;
  color: #a65e16;
  font-size: 0.82rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 24px;
}

.home-button {
  --color: var(--ion-color-primary);
  --background: rgba(var(--ion-color-primary-rgb), 0.1);
  --border-radius: 20px;
  margin-inline-end: 8px;
  font-weight: 600;
}

@media (max-width: 600px) {
  .page-container {
    padding: 26px 16px 36px;
  }

  .page-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
  }

  .add-button {
    width: 100%;
    margin: 0;
  }

  .summary-card {
    width: 100%;
  }
}
</style>
