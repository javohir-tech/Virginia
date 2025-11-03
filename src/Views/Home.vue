<template>
    <Input placeholder="Ismni kiriting..." v-model="searchQuery"/>
    <MyButton>
        Qo'shish
    </MyButton>
    <MyButton>
        Olish
    </MyButton>
</template>


<script setup>
import { uploadDocs } from '@/Hooks/UploadDocs';
import { onMounted, ref, watch } from 'vue';

const searchQuery = ref('');

watch(searchQuery, (val)=>{
    console.log(val)
})
const { upload } = uploadDocs('medicines')

onMounted(() => {
    // upload()
})
</script>