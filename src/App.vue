<template>
  <div ref="scrollContainer" @scroll="handleScroll" class="scroll-container">
    <div>
      <img class="w-full h-[300px]" src="@/assets/wallpaper-5.jpeg" alt="">
    </div>
    <div class="row m-4">
      <div class="col-3">
        <q-input color="dark" dense outlined v-model="searchQuery" label="Pesquisar">
          <template v-slot:append>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
      <div class="col-9 flex align-bottom">
        <q-btn-dropdown
          v-model="locationMenu"
          class="ml-4 col-3"
          color="dark" 
          label="Localização"
        >
          <q-list>
            <q-item clickable @click="onLocationClick(item)" v-for="item in listLocation" :key="item.id" :class="{'locationActive': item.active}">
              <q-item-section>
                <q-item-label><strong>{{ item.name }}</strong> - {{ item.type }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>
    </div>
    <div class="row" >
      <div class="col-3" v-for="item in filteredCharacters" :key="item.id">
        <q-card class="m-4 my-card bg-[#212121] text-white rounded-[15px]">
          <q-card-section class="relative p-0">
            <img class="w-full rounded-t-[12px]" :src="item.image" />
            <q-chip class="chip-position" :color="getStatusColor(item)">
              {{ item.status }}
            </q-chip>
          </q-card-section>
          <q-card-section class="h-[180px]">
            <div class="py-1 text-3xl">{{ item.name }}</div>
            <div class="py-1 text-lg">Live: {{ item.location.name }}</div>
            <div class="py-1 text-lg">Born: {{ item.origin.name }}</div>
          </q-card-section>
          <q-separator dark />
          <q-card-actions>
            <q-space />
            <q-btn class="full-width" flat rounded="">Mais informações</q-btn>
            <q-space />
          </q-card-actions>
        </q-card>
      </div>
    </div>
    <div v-if="loading" class="text-center py-4">
      <q-spinner-dots color="primary" size="md" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { getLocations } from '@/service/locations';
import { getCharacters } from '@/service/characters';

const locationMenu = ref(false);
const listLocation = ref([]);
const listCharacters = ref([]);
const page = ref(1);
const loading = ref(false);
const searchQuery = ref('');
const scrollContainer = ref(null);
let isLoading = false;

// Função para buscar localidades
const getLocationsAPI = async () => {
  const response = await getLocations();
  listLocation.value = response.data.results;
};

// Função para buscar personagens
const getCharactersAPI = async () => {
  if (isLoading) return;
  isLoading = true;
  const response = await getCharacters(page.value);
  if (response.data.results.length) {
    listCharacters.value = [...listCharacters.value, ...response.data.results];
    page.value++;
  }
  isLoading = false;
  loading.value = false;
};

// Função para determinar a cor do status
const getStatusColor = (item) => {
  if (item.status === 'Alive') return 'green-6';
  if (item.status === 'Dead') return 'red-7';
  return 'grey-5';
};

// Função para lidar com a rolagem
const handleScroll = () => {
  if (isLoading) return;
  if (scrollContainer.value) {
    const { scrollTop, scrollHeight, clientHeight } = scrollContainer.value;
    if (scrollTop + clientHeight >= scrollHeight) {
      // Chame a função para carregar mais conteúdo aqui
      loading.value = true;
      getCharactersAPI();
    }
  }
};

// Computed property para filtrar os personagens
const filteredCharacters = computed(() => {
  if (!searchQuery.value) return listCharacters.value;
  const query = searchQuery.value.toLowerCase();
  return listCharacters.value.filter(item => item.name.toLowerCase().includes(query));
});

// Método para lidar com o clique na localização
const onLocationClick = (item) => {
  if (item.active === undefined) item.active = true
  else item.active = !item.active
};

onMounted(() => {
  getLocationsAPI();
  getCharactersAPI();
});
</script>

<style scoped>
.relative {
  position: relative;
}

.chip-position {
  position: absolute;
  top: 10px;
  right: 10px;
  margin: 15px;
}
.scroll-container {
  height: 100vh; /* Ajuste conforme necessário */
  overflow-y: auto;
  border: 1px solid black; /* Apenas para visualização */
}
.locationActive {
  background-color: #212121;
  color: #f1f1f1;
}
</style>
