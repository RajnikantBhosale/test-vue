<script setup>
const formData = {
  name: '',
  email: '',
  age: null
};

const handleSubmit = async () => {
  // Logic to handle form submission
  console.log('Form submitted:', formData);
};
</script>

<template>
  <div class="bg-yellow-400 p-4 grid grid-cols-9">
    <div class="col-span-6 md:col-span-8">
      <h1 class="text-3xl font-bold text-center underline">
        Add Student
      </h1>
    </div>
    <div class="text-right">
      <RouterLink :to="{ name: 'StudentList' }">
        <button class="bg-red-600 text-white px-2 py-3 rounded inline-flex items-center">
          <span>Back to List</span>
        </button>
      </RouterLink>
    </div>
    <form class="col-span-9 mt-6" @submit.prevent="handleSubmit" id="addStudentForm">
      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2" for="name">
          Name
        </label>
        <input
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="name"
          type="text"
          required
          v-model.trim="formData.name"
          placeholder="Enter student name"
        />
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2" for="name">
          Email
        </label>
        <input
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="email"
          type="email"
          required
          v-model.trim="formData.email"
          placeholder="Enter student Email"
        />
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2" for="age">
          Age
        </label>
        <input
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="age"
          type="number"
          required
          v-model.trim="formData.age"
          placeholder="Enter student age"
        />
      </div>
      <div class="flex items-center justify-between">
        <button
          class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="button"
        >
          Add Student
        </button>
      </div>
    </form>
  </div>
  
</template>

<style scoped>

</style>
