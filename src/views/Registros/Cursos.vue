<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Cursos</ion-title>
        <ion-buttons slot="end">
          <ion-button class="home-button" @click="volverAlInicio">
            <ion-icon :icon="homeOutline" slot="start" />
            Inicio
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="courses-content">
      <main class="page-container">
        <section class="page-heading">
          <div>
            <p class="eyebrow">GESTIÓN ACADÉMICA</p>
            <h1>Reporte de cursos</h1>
            <p class="subtitle">Consulta los cursos registrados y sus paralelos.</p>
          </div>
          <ion-button class="add-button" @click="modalAbierto = true">
            <ion-icon :icon="addOutline" slot="start" />
            Adicionar curso
          </ion-button>
        </section>

        <section class="summary-card" aria-label="Resumen de cursos">
          <div class="summary-icon"><ion-icon :icon="schoolOutline" /></div>
          <div>
            <span class="summary-label">Cursos registrados</span>
            <strong class="summary-count">{{ cursos.length }}</strong>
          </div>
        </section>

        <section v-if="cursos.length" class="course-list" aria-label="Reporte de cursos">
          <article
            v-for="curso in cursos"
            :key="curso.id"
            class="course-card"
            :class="`course-color-${curso.nivel}`"
          >
            <div class="course-icon"><ion-icon :icon="schoolOutline" /></div>
            <div class="course-info">
              <span class="course-label">Curso</span>
              <h2>{{ curso.nombre }}</h2>
            </div>
            <div class="section-badge" :class="`parallel-color-${curso.paralelo.toLowerCase()}`">
              Paralelo {{ curso.paralelo }}
            </div>
          </article>
        </section>

        <section v-else class="empty-state">
          <div class="empty-icon"><ion-icon :icon="schoolOutline" /></div>
          <h2>Aún no hay cursos</h2>
          <p>Adiciona el primer curso para que aparezca en este reporte.</p>
          <ion-button fill="outline" @click="modalAbierto = true">
            <ion-icon :icon="addOutline" slot="start" />Adicionar curso
          </ion-button>
        </section>
      </main>

      <ion-modal :is-open="modalAbierto" @didDismiss="limpiarFormulario">
        <ion-header>
          <ion-toolbar>
            <ion-title>Adicionar curso</ion-title>
            <ion-buttons slot="end">
              <ion-button aria-label="Cerrar" @click="modalAbierto = false">
                <ion-icon :icon="closeOutline" />
              </ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="modal-content">
          <form class="course-form" @submit.prevent="agregarCurso">
            <div class="form-intro">
              <div class="form-icon"><ion-icon :icon="schoolOutline" /></div>
              <p>Selecciona el curso y su paralelo.</p>
            </div>
            <ion-item class="form-field">
              <ion-label position="stacked">Curso</ion-label>
              <ion-select v-model="formulario.nombre" placeholder="Selecciona un curso" interface="popover" required>
                <ion-select-option v-for="nombre in nombresCursos" :key="nombre" :value="nombre">
                  {{ nombre }}
                </ion-select-option>
              </ion-select>
            </ion-item>
            <ion-item class="form-field">
              <ion-label position="stacked">Paralelo</ion-label>
              <ion-select v-model="formulario.paralelo" placeholder="Selecciona una letra" interface="popover" required>
                <ion-select-option v-for="letra in paralelos" :key="letra" :value="letra">
                  {{ letra }}
                </ion-select-option>
              </ion-select>
            </ion-item>
            <div class="form-actions">
              <ion-button fill="clear" color="medium" type="button" @click="modalAbierto = false">Cancelar</ion-button>
              <ion-button class="save-button" type="submit">
                <ion-icon :icon="addOutline" slot="start" />Guardar curso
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
import { useRouter } from 'vue-router';
import { cursos, nombresCursos, paralelos } from '@/data/cursos';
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
  IonSelect,
  IonSelectOption,
} from '@ionic/vue';
import { addOutline, closeOutline, homeOutline, schoolOutline } from 'ionicons/icons';

const modalAbierto = ref(false);
const formulario = reactive({ nombre: '', paralelo: '' });
const router = useRouter();

const volverAlInicio = () => router.push('/home');

const limpiarFormulario = () => {
  formulario.nombre = '';
  formulario.paralelo = '';
  modalAbierto.value = false;
};

const agregarCurso = () => {
  cursos.value.unshift({
    id: Date.now(),
    nombre: formulario.nombre,
    paralelo: formulario.paralelo,
    nivel: nombresCursos.indexOf(formulario.nombre) + 1,
  });
  limpiarFormulario();
};
</script>

<style scoped>
.courses-content {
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

.home-button {
  --color: var(--ion-color-primary);
  --background: rgba(var(--ion-color-primary-rgb), 0.1);
  --border-radius: 20px;
  margin-inline-end: 8px;
  font-weight: 600;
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
.form-icon,
.course-icon {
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

.course-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 310px), 1fr));
  gap: 16px;
  margin-top: 24px;
}

.course-card {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  padding: 18px;
  background: #fff;
  border: 1px solid #e9edf4;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(30, 50, 80, 0.045);
  border-inline-start: 5px solid var(--course-color, #dce5f3);
  background: linear-gradient(110deg, var(--course-tint, #fff), #fff 62%);
}

.course-color-1 { --course-color: #4387e8; --course-tint: #f0f6ff; }
.course-color-2 { --course-color: #31a879; --course-tint: #effaf5; }
.course-color-3 { --course-color: #8a63d2; --course-tint: #f6f2fd; }
.course-color-4 { --course-color: #e28b32; --course-tint: #fff7ed; }
.course-color-5 { --course-color: #df6476; --course-tint: #fff2f4; }
.course-color-6 { --course-color: #239caa; --course-tint: #effafb; }

.course-icon {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  font-size: 23px;
}

.course-info {
  min-width: 0;
  flex: 1;
}

.course-label {
  color: #738097;
  font-size: 0.78rem;
}

.course-info h2 {
  margin: 3px 0 0;
  overflow: hidden;
  color: #1c2b42;
  font-size: 1.05rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.section-badge {
  flex: 0 0 auto;
  padding: 8px 10px;
  color: var(--parallel-color, #315cb5);
  background: var(--parallel-tint, #edf3ff);
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 650;
}

.parallel-color-a { --parallel-color: #315cb5; --parallel-tint: #edf3ff; }
.parallel-color-b { --parallel-color: #18794e; --parallel-tint: #eaf7ef; }
.parallel-color-c { --parallel-color: #7952ad; --parallel-tint: #f3edfc; }
.parallel-color-d { --parallel-color: #aa5a13; --parallel-tint: #fff2e3; }
.parallel-color-e { --parallel-color: #b33d55; --parallel-tint: #ffedf1; }
.parallel-color-f { --parallel-color: #147681; --parallel-tint: #e8f7f8; }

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

.course-form {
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

.form-field ion-select {
  width: 100%;
  color: #1c2b42;
  font-size: 0.93rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 24px;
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
