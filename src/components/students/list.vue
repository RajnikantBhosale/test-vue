<script setup>
import { BeakerIcon, PencilIcon, TrashIcon, EyeIcon, UserPlusIcon } from '@heroicons/vue/24/solid'
import { RouterLink } from 'vue-router';
import useStudent from '../../Composibles/studentApi.js';
import { onMounted } from 'vue';

const {students,Error, getStudentById, getStudents } = useStudent();

onMounted(getStudents);

const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
        return;

    } else {
        alert(`Student with ID ${id} deleted successfully!`);
    }
}
</script>

<template>
    <div class="bg-yellow-400 p-4 grid grid-cols-9">
        <div class="col-span-6 md:col-span-8">
            <h1 class="text-3xl font-bold text-center underline">
                Student List
            </h1>
        </div>
        <div class="text-right">
            <RouterLink :to="{ name: 'AddStudent' }">
                <button class="bg-green-600 text-white px-2 py-3 rounded inline-flex items-center">
                    <UserPlusIcon class="size-6 mr-2" />
                    <span>Add Student</span>
                </button>
            </RouterLink>


        </div>
    </div>
    <table class="table-auto w-full">
        <thead>
            <tr>
                <th class="border px-4 py-2">ID</th>
                <th class="border px-4 py-2">Name</th>

                <th class="border px-4 py-2">Age</th>
                <th class="border px-4 py-2">Email</th>
                <th class="border px-4 py-2">Actions</th>
            </tr>
        </thead>
        <tbody class="text-center" >
            <!-- Sample Data Row -->
            <tr v-for="value in students" :key="value.id">
                <td class="border px-4 py-2">{{ value.id }}</td>
                <td class="border px-4 py-2">{{ value.name }}</td>
                <td class="border px-4 py-2">{{ value.age }}</td>
                <td class="border px-4 py-2">{{ value.email }}</td>
                <td class="border px-4 py-2">
                    <RouterLink :to="{ name: 'ViewStudent', params: { id: value.id } }">
                        <eye-icon class="size-6 text-green-600 inline" />
                    </RouterLink>
                    <RouterLink :to="{ name: 'EditStudent', params: { id: value.id } }">
                        <pencil-icon class="size-6 text-blue-600 inline mx-5" />
                    </RouterLink>
                    <trash-icon class="size-6 text-red-600 inline cursor-pointer" @click="deleteStudent(value.id)" />
                </td>
            </tr>
        </tbody>
    </table>
</template>

<style scoped></style>
