<script setup>

const formData = {
  name: '',
  email: '',
  age: null
};

function handleUpdateStudent() {
    // Logic to update student details goes here
    alert('Student details updated successfully!',formData);
}
</script>

<template>
<div >
    <div class="bg-yellow-400 p-4 grid grid-cols-9">
        <div class="col-span-6 md:col-span-8">
            <h1 class="text-3xl font-bold text-center underline">
                Edit Student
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
        <h2 class="text-2xl font-semibold mb-4">Edit Student Information</h2>
        <div class="bg-white shadow-md rounded p-6">
            <form @submit.prevent="handleUpdateStudent">
               <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="name">
                        ID     
                    </label>
                    <input
                        class="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="id"
                        type="text"
                        placeholder="Stuydent ID"  
                        value="1"
                        disabled
                    />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="name">
                        Name      
                    </label>
                    <input
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="name"
                        type="text"
                        placeholder="Enter name"  
                    />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="age">
                        Age </label>
                    <input
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="age"
                        type="number"
                        placeholder="Enter age" 
                    />  
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700 text-sm font-bold mb-2" for="email">
                        Email </label>
                    <input
                        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="email"
                        type="email"  
                        placeholder="Enter email" 
                    />
                    
                </div>
                <div class="flex items-center justify-between">
                    <button
                        class="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        type="submit"
                    >
                        Save Changes
                    </button>   
                </div>  
            </form>
        </div>
    </div>                      


</div>
</template>

<style scoped>

</style>
