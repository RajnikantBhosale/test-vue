<script setup>
import useStudent from '../../Composibles/studentApi.js';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';


const route = useRoute();

const {getStudentById,students,Error } = useStudent();
onMounted(() => {
    getStudentById(route.params.id);
    console.log(route.params.id);
});
</script>

<template>
 <div class="bg-yellow-400 p-4 grid grid-cols-9">
    <div class="col-span-6 md:col-span-8">
        <h1 class="text-3xl font-bold text-center underline">
            Student Details
        </h1>
    </div>
    <div class="text-right">
        <router-link :to="{ name: 'StudentList' }">
            <button class="bg-blue-600 text-white px-2 py-3 rounded inline-flex items-center">
                Back to List
            </button>
        </router-link>
    </div>
</div>
    <div class="p-4">
        <h2 class="text-2xl font-semibold mb-4">Student Information</h2>
        <div class="bg-white shadow-md rounded p-6">
            <p><strong>ID:</strong> {{ students.id }}</p>
            <p><strong>Name:</strong> {{ students.name }}</p>
            <p><strong>Age:</strong> {{ students.age }}</p>
            <p><strong>Email:</strong> {{ students.email }} </p>
          </div>
          
        </div>  
        
            
  
</template>

<style scoped>

</style>
