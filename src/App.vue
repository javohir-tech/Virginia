<script setup>
import { onMounted } from 'vue';
import { uploadDocs } from './Hooks/UploadDocs';

const { loading, err, data, upload } = uploadDocs('medicines')

onMounted(() => {
  // upload()
})
</script>
<template>
  salom

</template>

<style scoped></style>
