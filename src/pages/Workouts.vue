<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>My Workouts</h2>
      <button id="addWorkout" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#workoutModal" @click="clearForm">
        Add Workout
      </button>
    </div>

    <div class="row">
      <div class="col-md-4 mb-3" v-for="workout in workouts" :key="workout._id">
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title">{{ workout.name }}</h5>
            <p class="card-text">
              <strong>Duration:</strong> {{ workout.duration }}<br>
              <strong>Status:</strong> 
              <span :class="workout.status === 'Completed' ? 'text-success' : 'text-warning'">
                {{ workout.status }}
              </span><br>
              <small class="text-muted">Added: {{ new Date(workout.dateAdded).toLocaleDateString() }}</small>
            </p>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-success" @click="completeWorkout(workout._id)" v-if="workout.status !== 'Completed'">Complete</button>
              <button class="btn btn-sm btn-outline-info" data-bs-toggle="modal" data-bs-target="#workoutModal" @click="editWorkout(workout)">Edit</button>
              <button class="btn btn-sm btn-outline-danger" @click="deleteWorkout(workout._id)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="modal fade" id="workoutModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Edit Workout' : 'Add New Workout' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Workout Name</label>
              <input v-model="workoutForm.name" type="text" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label">Duration</label>
              <input v-model="workoutForm.duration" type="text" class="form-control">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" @click="saveWorkout" data-bs-dismiss="modal">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useAuth } from '../stores/auth';

const { token } = useAuth();
const workouts = ref([]);
const isEditing = ref(false);
const currentId = ref(null);
const workoutForm = ref({ name: '', duration: '' });
const axiosConfig = { headers: { Authorization: `Bearer ${token.value}` } };



const fetchWorkouts = async () => {
  try {
    const res = await axios.get('https://fitnessapi-jbr6.onrender.com/workouts/getMyWorkouts', axiosConfig);
    
    workouts.value = res.data.workouts || [];
    
  } catch (err) {
    if (err.response && (err.response.status === 404 || err.response.status === 400)) {
      console.warn("No workouts found for this user. Starting with an empty list.");
      workouts.value = []; 
    } else {
      console.error("Error fetching workouts:", err);
      alert("Could not load workouts. Please try again later.");
    }
  }
};

const clearForm = () => {
  isEditing.value = false;
  workoutForm.value = { name: '', duration: '' };
};

const editWorkout = (workout) => {
  isEditing.value = true;
  currentId.value = workout._id;
  workoutForm.value = { name: workout.name, duration: workout.duration };
};

const saveWorkout = async () => {
  if (isEditing.value) {
    await axios.patch(`https://fitnessapi-jbr6.onrender.com/workouts/updateWorkout/${currentId.value}`, workoutForm.value, axiosConfig);
  } else {
    await axios.post('https://fitnessapi-jbr6.onrender.com/workouts/addWorkout', workoutForm.value, axiosConfig);
  }
  fetchWorkouts();
};

const completeWorkout = async (id) => {
  await axios.patch(`https://fitnessapi-jbr6.onrender.com/workouts/completeWorkoutStatus/${id}`, {}, axiosConfig);
  fetchWorkouts();
};

const deleteWorkout = async (id) => {
  if (confirm("Delete this workout?")) {
    await axios.delete(`https://fitnessapi-jbr6.onrender.com/workouts/deleteWorkout/${id}`, axiosConfig);
    fetchWorkouts();
  }
};

onMounted(fetchWorkouts);
</script>