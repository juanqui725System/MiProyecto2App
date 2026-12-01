<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Sistema</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="dashboard">
        <MenuCard 
          v-for="value in menuItems" 
          :key="value.nombre"
          :item="value"
          @click="abrirPagina(value.ruta)"
          />
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonHeader, IonInput, IonItem, IonPage, IonTitle, IonToolbar, IonLabel,IonButton } from '@ionic/vue';
import MenuCard from '@/components/MenuCard.vue';
import {menuItems} from '@/data/menu';
import { useRouter } from 'vue-router';
const router = useRouter();
const abrirPagina = (valor: string) => {
  console.log('abrirPagina', valor);
  router.push(valor);
};

</script>

<style scoped>
.dashboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
</style>
