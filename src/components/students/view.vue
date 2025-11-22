<script setup>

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
            <p><strong>ID:</strong> 1</p>
            <p><strong>Name:</strong> John Doe</p>
            <p><strong>Age:</strong> 20</p>
            <p><strong>Email:</strong> John@gmail.com </p>
          </div>
          
        </div>  
        
            
  
</template>

<style scoped>

</style>
