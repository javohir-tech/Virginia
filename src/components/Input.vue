<template>
    <div>
        <input type="text" :placeholder="props.placeholder" class="form-control" v-model="nestedValue">
    </div>
</template>

<script setup>
import { toRaw, watch } from 'vue';
import { ref } from 'vue';

const props = defineProps({
    placeholder: String,
    modelValue: String,
    type: { type: String, default: 'text' }
})

const emit = defineEmits(['update:modelValue'])

const nestedValue = ref(props.modelValue || '');


watch(nestedValue, (val) => {
    emit('update:modelValue', val)
    // console.log(toRaw(nestedValue.value))
})

watch(() => props.modelValue, (val) => {
    nestedValue.value = val
})
</script>