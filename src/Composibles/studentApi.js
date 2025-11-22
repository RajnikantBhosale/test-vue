import { ref } from "vue";
import axios from "axios";

export default function useStudentApi() {
  const url = "http://localhost:3333/students";
  const students = ref([]);
  const Error = ref(null);
  const getStudents = async () => {
    try {
      const response = await axios.get(url);
      console.log(response.data);
      students.value = response.data;
      return response.data;
    } catch (err) {
      console.error("Error fetching students:", err);
      Error.value = err;
    }
  };

  const getStudentById = async (id) => {
    // const students = ref([]);
    // const Error = ref(null);
    try {
      const response = await axios.get(url +'/'+id);
      students.value = response.data;
    } catch (err) {
      console.error("Error fetching student by ID:", err);
      Error.value = err;
    }
  };
  return {
    getStudentById,
    students,
    Error,
    getStudents,
  };
}
